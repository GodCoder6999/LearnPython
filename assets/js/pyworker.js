/* Pyodide runs in this worker so a runaway loop never freezes the page.
   The page can terminate and respawn the worker at any time. */

const PYODIDE_VERSION = "0.26.4";
const CDN = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

importScripts(CDN + "pyodide.js");

let py = null;
let booting = null;

function post(msg) {
  self.postMessage(msg);
}

async function ensureRuntime() {
  if (py) return py;
  if (!booting) {
    post({ type: "status", text: "Downloading Python runtime (first run only)…" });
    booting = loadPyodide({ indexURL: CDN }).then((instance) => {
      py = instance;
      post({ type: "ready" });
      return py;
    });
  }
  return booting;
}

/* Format a Python traceback down to something a learner can act on. */
function cleanError(err) {
  const raw = String(err && err.message ? err.message : err);
  const lines = raw.split("\n").filter((line) => !line.includes("/lib/python3") && !line.includes("pyodide.asm"));
  return lines.join("\n").trim();
}

self.onmessage = async (event) => {
  const { type, code, stdin, tests, runId } = event.data || {};
  if (type === "boot") {
    await ensureRuntime();
    return;
  }
  if (type !== "run") return;

  let runtime;
  try {
    runtime = await ensureRuntime();
  } catch (err) {
    post({ type: "result", runId, ok: false, stdout: "", error: "Could not load Python runtime: " + cleanError(err) });
    return;
  }

  const out = [];
  const inputLines = (stdin || "").length ? stdin.split("\n") : [];
  let inputAt = 0;

  runtime.setStdout({ batched: (text) => out.push(text) });
  runtime.setStderr({ batched: (text) => out.push(text) });
  runtime.setStdin({
    stdin: () => (inputAt < inputLines.length ? inputLines[inputAt++] : null)
  });

  const ns = runtime.globals.get("dict")();

  try {
    await runtime.loadPackagesFromImports(code);
  } catch (_) {
    /* Unknown third-party import: let the import error surface normally below. */
  }

  let stdout = "";
  try {
    await runtime.runPythonAsync(code, { globals: ns });
    stdout = out.join("\n");
  } catch (err) {
    stdout = out.join("\n");
    post({ type: "result", runId, ok: false, stdout, error: cleanError(err), phase: "code" });
    ns.destroy();
    return;
  }

  if (!tests) {
    post({ type: "result", runId, ok: true, stdout, phase: "code" });
    ns.destroy();
    return;
  }

  /* Tests see everything the learner defined, plus their captured stdout. */
  ns.set("_stdout", stdout);
  try {
    await runtime.runPythonAsync(tests, { globals: ns });
    post({ type: "result", runId, ok: true, stdout, phase: "tests", passed: true });
  } catch (err) {
    post({
      type: "result",
      runId,
      ok: true,
      stdout,
      phase: "tests",
      passed: false,
      error: cleanError(err)
    });
  } finally {
    ns.destroy();
  }
};
