/* Editor + Python runner. One worker is shared by every exercise on the page;
   it is terminated and respawned on Stop or on a hung run. */

const PyRunner = (() => {
  let worker = null;
  let pending = null;
  let runCounter = 0;
  let booted = false;
  const listeners = new Set();

  function emit(event) {
    listeners.forEach((fn) => fn(event));
  }

  function spawn() {
    worker = new Worker("assets/js/pyworker.js");
    worker.onmessage = (event) => {
      const msg = event.data;
      if (msg.type === "ready") {
        booted = true;
        emit({ type: "ready" });
        return;
      }
      if (msg.type === "status") {
        emit({ type: "status", text: msg.text });
        return;
      }
      if (msg.type === "result" && pending && msg.runId === pending.runId) {
        const resolve = pending.resolve;
        pending = null;
        resolve(msg);
      }
    };
    worker.onerror = (err) => {
      if (pending) {
        const resolve = pending.resolve;
        pending = null;
        resolve({ type: "result", ok: false, stdout: "", error: "Worker crashed: " + err.message });
      }
    };
  }

  function ensure() {
    if (!worker) spawn();
    return worker;
  }

  return {
    onEvent(fn) {
      listeners.add(fn);
      if (booted) fn({ type: "ready" });
      return () => listeners.delete(fn);
    },
    warmUp() {
      ensure().postMessage({ type: "boot" });
    },
    isBooted() {
      return booted;
    },
    /* Resolves with { ok, stdout, error, phase, passed }. */
    run({ code, stdin, tests }) {
      ensure();
      if (pending) this.stop();
      ensure();
      const runId = ++runCounter;
      return new Promise((resolve) => {
        pending = { runId, resolve };
        worker.postMessage({ type: "run", code, stdin, tests, runId });
      });
    },
    /* Hard kill: the only reliable way to break an infinite loop. */
    stop() {
      if (!worker) return;
      worker.terminate();
      worker = null;
      booted = false;
      if (pending) {
        const resolve = pending.resolve;
        pending = null;
        resolve({ type: "result", ok: false, stdout: "", error: "Execution stopped." });
      }
      emit({ type: "stopped" });
    }
  };
})();

/* CodeMirror wrapper with sane Python defaults. */
function mountEditor(textarea, value) {
  const editor = CodeMirror.fromTextArea(textarea, {
    value: value || "",
    mode: { name: "python", version: 3, singleLineStringErrors: false },
    theme: "material-darker",
    lineNumbers: true,
    indentUnit: 4,
    tabSize: 4,
    indentWithTabs: false,
    autoCloseBrackets: true,
    matchBrackets: true,
    lineWrapping: true,
    extraKeys: {
      Tab: (cm) => cm.execCommand("indentMore"),
      "Shift-Tab": (cm) => cm.execCommand("indentLess")
    }
  });
  editor.setValue(value || "");
  setTimeout(() => editor.refresh(), 0);
  return editor;
}
