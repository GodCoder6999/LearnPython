# PyPath

An interactive Python course site: curated YouTube video lessons ordered from absolute
basics to backend engineering, with a real in-browser Python IDE and self-checking
exercises after most lessons.

Static files only — no build step, no backend, no accounts.

## Run it

Workers and `fetch` do not work over `file://`, so serve the folder:

```bash
python -m http.server 8765
# then open http://localhost:8765/
```

## Deploy

Upload the folder as-is to any static host: GitHub Pages, Netlify, Vercel, Cloudflare
Pages, S3. Nothing needs to be compiled.

## What's inside

| Path | Purpose |
| --- | --- |
| `index.html` | Landing page; stats and module cards render from the curriculum data |
| `learn.html` | The course app (sidebar, video, exercises) |
| `assets/js/curriculum.js` | All course content: 14 modules, 86 lessons, 63 exercises |
| `assets/js/app.js` | Routing, sidebar, lesson rendering, progress tracking |
| `assets/js/ide.js` | CodeMirror setup + the worker-backed Python runner |
| `assets/js/pyworker.js` | Pyodide (CPython on WebAssembly) inside a Web Worker |
| `assets/css/style.css` | All styling |

## How the IDE works

Pyodide runs CPython 3.12 compiled to WebAssembly, inside a Web Worker so a runaway
loop never freezes the page (**Stop** terminates and respawns the worker). Each run gets
a fresh namespace.

- **Run** executes the code and shows stdout/stderr.
- **Check answer** runs the code, then runs the exercise's assertions in the same
  namespace. The captured stdout is available to the tests as `_stdout`.
- `input()` reads from the collapsible **Standard input** box, one line per call.
- Third-party imports are auto-loaded when Pyodide ships a build of them (numpy, pandas…).

Progress, solved exercises and your edited code are saved to `localStorage` under
`pypath.progress.v1`. **Reset** in the header clears it.

## Curriculum

| # | Module | Level | Lessons |
| --- | --- | --- | --- |
| 1 | Getting Started | Beginner | 3 |
| 2 | Core Data Types | Beginner | 4 |
| 3 | Control Flow | Beginner | 2 |
| 4 | Functions and Modules | Beginner | 5 |
| 5 | Data Structures | Intermediate | 6 |
| 6 | Files, Errors and the Stdlib | Intermediate | 7 |
| 7 | Object-Oriented Python | Intermediate | 7 |
| 8 | Advanced Python | Advanced | 10 |
| 9 | Testing, Tooling and Git | Advanced | 6 |
| 10 | Databases and SQL | Advanced | 3 |
| 11 | Backend with Flask | Backend | 14 |
| 12 | Backend with Django | Backend | 15 |
| 13 | APIs with FastAPI | Backend | 2 |
| 14 | Build and Ship | Capstone | 2 |

Videos come from Corey Schafer, freeCodeCamp.org, Programming with Mosh, Tech With Tim,
ArjanCodes, NeuralNine, Pretty Printed and Matt Palmer. Every video ID was verified
against the YouTube oEmbed API when the curriculum was built.

## Adding or editing content

Everything lives in `assets/js/curriculum.js`. A lesson:

```js
{
  id: "l0201",                 // unique; used in the URL hash
  title: "Strings",
  videoId: "k9TUPpGqYTo",      // YouTube video id
  author: "Corey Schafer",
  summary: "One-line description.",
  notes: ["Bullet points shown under the video. `backticks` become code."],
  exercises: [ /* see below */ ]
}
```

An exercise:

```js
{
  id: "e020101",               // unique; used as the progress key
  title: "Normalise a name",
  prompt: "Instructions. `backticks` become code.",
  starter: "def normalise(raw):\n    ...\n",
  tests: "assert normalise('  ada ') == 'Ada'",   // runs after the learner's code
  solution: "def normalise(raw):\n    return raw.strip().title()"
}
```

Rules that keep the checker honest:

- `tests` must fail against `starter` and pass against `solution`.
- `solution` must be standalone — it replaces the whole editor buffer, so include any
  helper functions the tests need.
- The page already runs inside an event loop: use top-level `await` in tests instead of
  `asyncio.run()`.
- Bump the `?v=` query on the `<script>`/`<link>` tags in `index.html` and `learn.html`
  after editing, so browsers pick up the change.

## Content ownership

PyPath embeds publicly available YouTube videos through the standard nocookie embed
player; all video content belongs to its creators. The exercises, notes, curriculum
ordering and site code are original.
