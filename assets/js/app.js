/* PyPath learn app: sidebar + lesson view + interactive exercises.
   State lives in localStorage so progress survives a refresh. */

const STORE_KEY = "pypath.progress.v1";

const Store = {
  data: { watched: {}, solved: {}, code: {} },
  load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) Object.assign(this.data, JSON.parse(raw));
    } catch (_) {
      /* corrupt or unavailable storage: fall back to an empty session */
    }
    return this.data;
  },
  save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(this.data));
    } catch (_) {}
  },
  toggleWatched(id) {
    if (this.data.watched[id]) delete this.data.watched[id];
    else this.data.watched[id] = Date.now();
    this.save();
  },
  markSolved(id) {
    this.data.solved[id] = Date.now();
    this.save();
  },
  saveCode(id, code) {
    this.data.code[id] = code;
    this.save();
  },
  reset() {
    this.data = { watched: {}, solved: {}, code: {} };
    this.save();
  }
};

const el = (tag, attrs = {}, children = []) => {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (key === "class") node.className = value;
    else if (key === "html") node.innerHTML = value;
    else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else if (value !== null && value !== undefined) node.setAttribute(key, value);
  });
  (Array.isArray(children) ? children : [children]).forEach((child) => {
    if (child === null || child === undefined) return;
    node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
  });
  return node;
};

function lessonById(id) {
  return LESSON_INDEX.find((l) => l.id === id);
}

function currentLessonId() {
  const hash = location.hash.replace(/^#\/?/, "");
  const [, id] = hash.split("/");
  return (id && lessonById(id)) ? id : LESSON_INDEX[0].id;
}

/* ---------- progress ---------- */

function progressStats() {
  const totalLessons = LESSON_INDEX.length;
  const watched = LESSON_INDEX.filter((l) => Store.data.watched[l.id]).length;
  const solved = Object.keys(Store.data.solved).length;
  return { totalLessons, watched, solved, totalExercises: TOTAL_EXERCISES };
}

function renderProgressBar() {
  const bar = document.getElementById("progress-fill");
  const label = document.getElementById("progress-label");
  if (!bar) return;
  const s = progressStats();
  const pct = s.totalLessons ? Math.round((s.watched / s.totalLessons) * 100) : 0;
  bar.style.width = pct + "%";
  label.textContent = `${s.watched}/${s.totalLessons} lessons · ${s.solved}/${s.totalExercises} exercises`;
}

/* ---------- sidebar ---------- */

function renderSidebar(activeId, filter = "") {
  const nav = document.getElementById("track-nav");
  nav.innerHTML = "";
  const needle = filter.trim().toLowerCase();

  CURRICULUM.tracks.forEach((track) => {
    const lessons = track.lessons.filter((lesson) => {
      if (!needle) return true;
      return (
        lesson.title.toLowerCase().includes(needle) ||
        track.title.toLowerCase().includes(needle) ||
        (lesson.summary || "").toLowerCase().includes(needle)
      );
    });
    if (!lessons.length) return;

    const done = track.lessons.filter((l) => Store.data.watched[l.id]).length;
    const open = needle ? true : lessons.some((l) => l.id === activeId);

    const list = el("ul", { class: "lesson-list" },
      lessons.map((lesson) => {
        const isDone = Boolean(Store.data.watched[lesson.id]);
        return el("li", {}, [
          el("a", {
            href: `#/lesson/${lesson.id}`,
            class: "lesson-link" + (lesson.id === activeId ? " active" : "") + (isDone ? " done" : "")
          }, [
            el("span", { class: "tick" }, isDone ? "✓" : "○"),
            el("span", { class: "lesson-title" }, lesson.title),
            lesson.exercises.length
              ? el("span", { class: "ex-badge", title: `${lesson.exercises.length} exercises` }, String(lesson.exercises.length))
              : null
          ])
        ]);
      })
    );

    const details = el("details", open ? { open: "" } : {}, [
      el("summary", {}, [
        el("span", { class: "track-name" }, track.title),
        el("span", { class: "track-meta" }, `${done}/${track.lessons.length}`)
      ]),
      list
    ]);
    nav.appendChild(details);
  });
}

/* ---------- exercise card ---------- */

function buildExerciseCard(exercise, index) {
  const savedCode = Store.data.code[exercise.id];
  const solved = Boolean(Store.data.solved[exercise.id]);

  const outputPane = el("pre", { class: "output empty" }, "Output appears here.");
  const statusChip = el("span", { class: "chip" + (solved ? " chip-ok" : "") }, solved ? "Solved" : "Not solved");

  const textarea = el("textarea", { class: "cm-host" });
  const stdinBox = el("textarea", {
    class: "stdin-box",
    rows: "2",
    placeholder: "Optional input() lines — one per line"
  });

  const runBtn = el("button", { class: "btn btn-run" }, "Run ▶");
  const testBtn = el("button", { class: "btn btn-test" }, exercise.tests ? "Check answer" : "Check");
  const stopBtn = el("button", { class: "btn btn-ghost" }, "Stop");
  const resetBtn = el("button", { class: "btn btn-ghost" }, "Reset");
  const solutionBtn = el("button", { class: "btn btn-ghost" }, "Solution");

  const solutionPane = el("pre", { class: "solution hidden" }, exercise.solution || "");

  const card = el("section", { class: "exercise", id: exercise.id }, [
    el("header", { class: "exercise-head" }, [
      el("h3", {}, `Exercise ${index + 1}: ${exercise.title}`),
      statusChip
    ]),
    el("p", { class: "exercise-prompt", html: inlineCode(exercise.prompt) }),
    el("div", { class: "editor-shell" }, textarea),
    el("details", { class: "stdin-wrap" }, [
      el("summary", {}, "Standard input"),
      stdinBox
    ]),
    el("div", { class: "btn-row" }, [runBtn, testBtn, stopBtn, resetBtn, exercise.solution ? solutionBtn : null]),
    outputPane,
    solutionPane
  ]);

  /* CodeMirror must be attached after the node is in the document. */
  requestAnimationFrame(() => {
    const editor = mountEditor(textarea, savedCode !== undefined ? savedCode : exercise.starter);
    editor.on("change", () => Store.saveCode(exercise.id, editor.getValue()));

    const setOutput = (text, kind) => {
      outputPane.className = "output" + (kind ? " " + kind : "");
      outputPane.textContent = text;
    };

    const execute = async (withTests) => {
      const code = editor.getValue();
      setOutput("Running…", "busy");
      runBtn.disabled = testBtn.disabled = true;
      const res = await PyRunner.run({
        code,
        stdin: stdinBox.value,
        tests: withTests ? exercise.tests : null
      });
      runBtn.disabled = testBtn.disabled = false;

      const stdout = (res.stdout || "").trim();

      if (!res.ok) {
        setOutput((stdout ? stdout + "\n\n" : "") + (res.error || "Error"), "err");
        return;
      }
      if (!withTests || !exercise.tests) {
        setOutput(stdout || "(no output)", "ok");
        return;
      }
      if (res.passed) {
        Store.markSolved(exercise.id);
        statusChip.textContent = "Solved";
        statusChip.className = "chip chip-ok";
        renderProgressBar();
        renderSidebar(currentLessonId(), document.getElementById("search").value);
        setOutput((stdout ? stdout + "\n\n" : "") + "✓ All checks passed.", "pass");
        return;
      }
      setOutput((stdout ? stdout + "\n\n" : "") + "✗ " + (res.error || "A check failed."), "fail");
    };

    runBtn.addEventListener("click", () => execute(false));
    testBtn.addEventListener("click", () => execute(true));
    stopBtn.addEventListener("click", () => {
      PyRunner.stop();
      runBtn.disabled = testBtn.disabled = false;
      setOutput("Stopped.", "err");
    });
    resetBtn.addEventListener("click", () => {
      editor.setValue(exercise.starter || "");
      setOutput("Output appears here.", "empty");
    });
    solutionBtn.addEventListener("click", () => {
      solutionPane.classList.toggle("hidden");
      solutionBtn.textContent = solutionPane.classList.contains("hidden") ? "Solution" : "Hide solution";
    });
    editor.setOption("extraKeys", Object.assign({}, editor.getOption("extraKeys"), {
      "Ctrl-Enter": () => execute(true),
      "Cmd-Enter": () => execute(true)
    }));
  });

  return card;
}

/* Turn `backticked` spans in prompts into <code>, escaping everything else. */
function inlineCode(text) {
  const escaped = String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return escaped.replace(/`([^`]+)`/g, "<code>$1</code>");
}

/* ---------- lesson view ---------- */

function renderLesson(id) {
  const lesson = lessonById(id);
  const main = document.getElementById("lesson");
  main.innerHTML = "";
  if (!lesson) return;

  const position = LESSON_INDEX.findIndex((l) => l.id === id);
  const prev = LESSON_INDEX[position - 1];
  const next = LESSON_INDEX[position + 1];
  const watched = Boolean(Store.data.watched[lesson.id]);

  const watchBtn = el("button", { class: "btn" + (watched ? " btn-ghost" : "") },
    watched ? "✓ Marked complete" : "Mark complete");
  watchBtn.addEventListener("click", () => {
    Store.toggleWatched(lesson.id);
    renderLesson(lesson.id);
    renderSidebar(lesson.id, document.getElementById("search").value);
    renderProgressBar();
  });

  main.appendChild(el("div", { class: "crumbs" }, [
    el("span", { class: "pill pill-" + lesson.level.toLowerCase() }, lesson.level),
    el("span", {}, lesson.trackTitle)
  ]));
  main.appendChild(el("h1", {}, lesson.title));
  main.appendChild(el("p", { class: "byline" }, `Video by ${lesson.author}`));

  main.appendChild(el("div", { class: "video-frame" }, [
    el("iframe", {
      src: `https://www.youtube-nocookie.com/embed/${lesson.videoId}?rel=0`,
      title: lesson.title,
      loading: "lazy",
      allow: "accelerometer; clipboard-write; encrypted-media; picture-in-picture",
      allowfullscreen: ""
    })
  ]));

  main.appendChild(el("div", { class: "lesson-actions" }, [
    watchBtn,
    el("a", {
      class: "btn btn-ghost",
      href: `https://www.youtube.com/watch?v=${lesson.videoId}`,
      target: "_blank",
      rel: "noopener"
    }, "Open on YouTube")
  ]));

  if (lesson.summary) {
    main.appendChild(el("p", { class: "summary" }, lesson.summary));
  }

  if (lesson.notes && lesson.notes.length) {
    main.appendChild(el("div", { class: "notes" }, [
      el("h2", {}, "Key points"),
      el("ul", {}, lesson.notes.map((n) => el("li", { html: inlineCode(n) })))
    ]));
  }

  if (lesson.exercises.length) {
    main.appendChild(el("h2", { class: "practice-head" }, "Practice"));
    main.appendChild(el("p", { class: "practice-hint" },
      "Code runs in your browser — nothing is uploaded. Ctrl+Enter checks your answer."));
    lesson.exercises.forEach((ex, i) => main.appendChild(buildExerciseCard(ex, i)));
  } else {
    main.appendChild(el("div", { class: "no-practice" },
      "No exercises for this lesson — it is a watch-and-build lesson. Follow along in your own editor."));
  }

  main.appendChild(el("nav", { class: "pager" }, [
    prev ? el("a", { class: "btn btn-ghost", href: `#/lesson/${prev.id}` }, "← " + prev.title) : el("span", {}),
    next ? el("a", { class: "btn", href: `#/lesson/${next.id}` }, next.title + " →") : el("span", {})
  ]));

  document.title = `${lesson.title} · PyPath`;
  main.scrollTop = 0;
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

/* ---------- boot ---------- */

function route() {
  const id = currentLessonId();
  renderSidebar(id, document.getElementById("search").value);
  renderLesson(id);
  renderProgressBar();
}

function initRuntimeBanner() {
  const banner = document.getElementById("runtime-status");
  PyRunner.onEvent((event) => {
    if (event.type === "status") {
      banner.textContent = event.text;
      banner.className = "runtime-status busy";
    } else if (event.type === "ready") {
      banner.textContent = "Python ready";
      banner.className = "runtime-status ok";
    } else if (event.type === "stopped") {
      banner.textContent = "Runtime stopped";
      banner.className = "runtime-status";
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  Store.load();
  initRuntimeBanner();
  PyRunner.warmUp();

  document.getElementById("search").addEventListener("input", (e) => {
    renderSidebar(currentLessonId(), e.target.value);
  });

  document.getElementById("reset-progress").addEventListener("click", () => {
    if (confirm("Clear all progress and saved code on this device?")) {
      Store.reset();
      route();
    }
  });

  document.getElementById("sidebar-toggle").addEventListener("click", () => {
    document.body.classList.toggle("sidebar-open");
  });

  window.addEventListener("hashchange", route);
  route();
});
