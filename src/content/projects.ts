import type { Project, ProjectCategory } from "@/types/content";

// Every project on the site. Sourced from each repo's README on github.com/22f1001418
// (and, for the two analytics roles, from experience.ts). Don't add numbers a README doesn't state.

export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: "ml", label: "Machine learning" },
  { id: "ai", label: "AI agents" },
  { id: "teaching", label: "Teaching tools" },
  { id: "product", label: "Products" },
  { id: "analytics", label: "Analytics" },
];

const GH = "https://github.com/22f1001418";

export const projects: Project[] = [
  // ─────────────────────────────────────────────── Machine learning
  {
    slug: "hif-fault-detection",
    title: "Fault Detection in Transmission Lines",
    tagline:
      "Catching high-impedance faults in power lines with wavelet features and a 1D CNN.",
    category: "ml",
    kind: "Academic",
    year: "2025",
    icon: "chart-line",
    repo: `${GH}/Integrating-WPA-and-CNN-for-HIF-detection`,
    overview: [
      "High-impedance faults are the quiet kind of failure on a transmission line: the current barely changes, so ordinary protection relays often miss them, and a downed line can stay live.",
      "I built an end-to-end diagnostic pipeline that takes raw current signals and decides whether the line is healthy or faulty, by finding the one statistical signature that separates the two and handing it to a small convolutional network.",
    ],
    flow: [
      { label: "Simulate", detail: "Simulink model generates normal and fault current signals" },
      { label: "Chunk", detail: "Signals cut into 2,000-sample windows, 10 ms each" },
      { label: "Decompose", detail: "3-level wavelet packet decomposition per window" },
      { label: "Select", detail: "ANOVA, Bhattacharyya distance and t-test pick the feature" },
      { label: "Classify", detail: "1D CNN labels each window normal or faulty" },
    ],
    built: [
      "A Simulink model of the transmission line and HIF unit to generate labelled current signals for both conditions.",
      "Wavelet packet decomposition to 3 levels, with spectral analysis pointing to the ‘aad’ node as the informative band.",
      "16 statistical features per node per window: mean, standard deviation, skewness, kurtosis and more.",
      "Three independent feature-selection tests, which agreed on the kurtosis of the ‘aad’ node as the key signal.",
      "A custom 1D CNN in Keras with batch normalisation, dropout and early stopping, evaluated on accuracy, precision, recall, F1 and a confusion matrix.",
    ],
    decisions: [
      {
        title: "Features first, network second",
        body: "Rather than feeding raw waveforms to a deep model, the pipeline narrows thousands of samples down to one well-tested feature. The CNN stays small, and the result is explainable.",
      },
      {
        title: "Three tests, not one",
        body: "ANOVA, Bhattacharyya distance and a t-test each measure separability differently. Using all three guards against picking a feature that only looks good under one lens.",
      },
    ],
    stack: ["MATLAB / Simulink", "python", "numpy", "pandas", "scipy", "tensorflow", "keras", "jupyter"],
    stats: [
      { value: "2,000", label: "samples per window" },
      { value: "16", label: "features per node" },
    ],
  },
  {
    slug: "system-threat-forecast",
    title: "System Threat Forecast",
    tagline: "Predicting which computers are most likely to be compromised, on a Kaggle leaderboard.",
    category: "ml",
    kind: "Coursework",
    year: "2025",
    icon: "search",
    repo: `${GH}/Machine-Learning-Project---System-Threat-Forecast`,
    overview: [
      "A classification problem from a Kaggle competition: given a machine's hardware, software and configuration profile, predict whether it is at high risk of a security compromise.",
      "The dataset was wide and noisy, with 76 features over 100,000 rows. Most of the work went into preparing it properly and comparing model families honestly against each other.",
    ],
    flow: [
      { label: "Explore", detail: "Profile 76 features across 100,000 systems" },
      { label: "Prepare", detail: "Clean, encode and scale the mixed-type columns" },
      { label: "Experiment", detail: "SGD, Naive Bayes, Random Forest, HistGradientBoosting" },
      { label: "Tune", detail: "Compare on held-out data, keep the strongest" },
      { label: "Submit", detail: "Score on the competition leaderboard" },
    ],
    built: [
      "Exploratory analysis of a 76-feature dataset to find leakage, missing patterns and high-cardinality columns.",
      "Preprocessing pipelines for categorical and numeric features, so every model saw identically prepared data.",
      "A side-by-side comparison of linear, probabilistic and tree-based classifiers.",
      "Histogram-based gradient boosting as the final model, reaching 67% test accuracy.",
    ],
    decisions: [
      {
        title: "Breadth before depth",
        body: "Trying four very different model families first showed where the signal was before spending time tuning any single one.",
      },
    ],
    stack: ["python", "scikitlearn", "pandas", "numpy", "jupyter", "kaggle"],
    stats: [
      { value: "49th", label: "of 1,500+ on the leaderboard" },
      { value: "67%", label: "best test accuracy" },
      { value: "100k", label: "rows, 76 features" },
    ],
  },

  // ─────────────────────────────────────────────── AI agents
  {
    slug: "visualization-orchestrator",
    title: "Visualization Orchestrator",
    tagline:
      "Two AI agents read a lecture script and turn it into ready-to-embed interactive visualizations.",
    category: "ai",
    kind: "Personal",
    year: "2026",
    icon: "sparkles",
    repo: `${GH}/Universal-visualizer`,
    overview: [
      "Writing a lecture is one job; building an interactive visualization for every tricky idea in it is another, and it rarely gets done. This tool does the second job from the first.",
      "Upload a HackMD lecture script and one agent finds the spots where a beginner would benefit from seeing something move. A second agent proposes five ways to show each one. Pick one and the system builds it, publishes it, and tells you exactly which sentence to embed it after.",
    ],
    flow: [
      { label: "Upload", detail: "A HackMD .md lecture script and its track" },
      { label: "Agent A", detail: "Extracts 3–7 topics where a visual helps" },
      { label: "Agent B", detail: "Suggests 5 distinct visualization approaches each" },
      { label: "Build", detail: "Subprocess generates a self-contained index.html" },
      { label: "Publish", detail: "Pushed to GitHub, embed manifest returned" },
    ],
    built: [
      "A FastAPI backend that runs the job: upload, topic extraction, suggestions, builds and publishing.",
      "Agent A (topic extraction) and Agent B (visualization suggestions with beginner and intermediate benefit lines) on the OpenAI API.",
      "A build runner that spawns the generator as a subprocess and streams phases (draft, validate, polish, publish) back to the UI.",
      "A React front end that polls job state every two seconds and shows the tail of the build log.",
      "An embed manifest per visualization: section, the sentence to embed after, the URL and a screenshot.",
      "Docker and Render configs, tests, and import-linter rules to keep the layers apart.",
    ],
    decisions: [
      {
        title: "Humans pick, agents propose",
        body: "Agent B never builds on its own. Five options and a free-text note keep the teacher in control of what gets made, which is what makes the output usable in a real lecture.",
      },
      {
        title: "No build step for the output",
        body: "Each visualization is one self-contained HTML file plus a screenshot, so it can be hosted anywhere and dropped into any script without a toolchain.",
      },
    ],
    stack: ["python", "fastapi", "react", "OpenAI API", "docker"],
  },
  {
    slug: "vyaparai",
    title: "VyaparAI",
    tagline:
      "An AI-assisted operations platform for small retail stores: billing, stock, credit and reports in one place.",
    category: "ai",
    kind: "Personal",
    year: "2026",
    icon: "rocket",
    repo: `${GH}/Claude-Wrappers`,
    overview: [
      "Small stores still run on notebooks, memory and a handful of disconnected apps. VyaparAI pulls billing, inventory, customer credit, reminders and reporting into a single system an owner and their cashiers can share.",
      "The headline feature is camera billing: point a webcam at the counter, a YOLO model recognises products, and the bill builds itself with live bounding boxes on screen.",
    ],
    flow: [
      { label: "Next.js app", detail: "REST and Socket.IO requests from the store UI" },
      { label: "Flask API", detail: "Auth, billing, inventory, credit, chatbot" },
      { label: "YOLO", detail: "Recognises products from the camera feed" },
      { label: "Celery + Redis", detail: "Emails, exports, reminders, daily reports" },
      { label: "SQLite", detail: "Stores the shop's data" },
    ],
    built: [
      "Scan-to-bill with live camera detection, streaming bounding boxes to the browser over Socket.IO.",
      "Inventory intelligence: low-stock thresholds, owner alerts and stale-stock visibility.",
      "Customer credit tracking with due dates, partial payments and scheduled reminders.",
      "Role-based access for admin, owner and cashier with JWT access and refresh tokens and Google sign-in.",
      "Background exports (1 month to all time) and an automated daily business report on Celery beat.",
      "A RAG-backed chatbot that answers questions about the store's own data.",
    ],
    decisions: [
      {
        title: "Slow work off the request path",
        body: "Exports, emails and reports run in Celery workers, so the billing counter never waits on a report someone else asked for.",
      },
    ],
    stack: ["nextdotjs", "react", "flask", "socketdotio", "celery", "redis", "sqlite", "ultralytics", "langchain"],
  },
  {
    slug: "interviewiq",
    title: "InterviewIQ",
    tagline: "A mock-interview coach agent that scores answers with tools and remembers the whole session.",
    category: "ai",
    kind: "Teaching",
    year: "2026",
    icon: "message",
    repo: `${GH}/InterviewIQ`,
    overview: [
      "A capstone I designed for AI engineering learners, with a full reference solution. The agent reads a candidate's answer to an interview question, decides which evaluation tools apply, and turns their results into short, encouraging feedback.",
      "The hard part is memory: it has to answer “how am I doing?” or “what's my weakest area?” at any point, using real aggregation across every answer, not just the last one.",
    ],
    flow: [
      { label: "Answer", detail: "Candidate responds to a question from the bank" },
      { label: "Pick tools", detail: "Agent decides which evaluators are relevant" },
      { label: "Evaluate", detail: "Filler words, STAR structure, relevance score" },
      { label: "Remember", detail: "Every evaluation stored for the session" },
      { label: "Report", detail: "Average score and the named weakest area" },
    ],
    built: [
      "Three rule-based tools returning structured results: filler-word detection, STAR-structure check and a 0–100 relevance score.",
      "Session memory with real aggregation: average relevance and the weakest question by score.",
      "A memory check script that feeds one strong and one deliberately weak answer and verifies the agent names the right weak spot.",
      "A Gradio interface wrapping the agent, plus a multi-agent variant with a separate interviewer.",
      "A problem statement, milestones, a starter kit and an instructor class script.",
    ],
    decisions: [
      {
        title: "A test that catches lazy memory",
        body: "Asking the meta-question right after a strong answer exposes agents that only look at the latest turn. The check is built so the shortcut fails.",
      },
    ],
    stack: ["python", "gradio", "LLM tool calling"],
  },
  {
    slug: "shipment-exception-desk",
    title: "Shipment Exception Desk",
    tagline:
      "Automated triage for delayed, damaged and lost shipments, built with LangChain chains and plain business rules.",
    category: "ai",
    kind: "Teaching",
    year: "2026",
    icon: "compass",
    repo: `${GH}/Shipment-Desk`,
    overview: [
      "A hands-on LangChain project I designed for learners. A fictional logistics company has analysts reading every exception report by hand, and applying the compensation rules inconsistently.",
      "The system classifies each report, calculates compensation per policy, and either resolves it automatically with a drafted customer email or escalates it to a manager with an internal note.",
    ],
    flow: [
      { label: "Report", detail: "Customer files a shipment exception" },
      { label: "Classify", detail: "LLM chain labels delayed, damaged, lost or unknown" },
      { label: "Compensate", detail: "Rule-based calculator returns a structured amount" },
      { label: "Decide", detail: "Escalate above threshold or when unknown" },
      { label: "Draft", detail: "Customer email or manager note" },
    ],
    built: [
      "Three LangChain chains using the prompt | model | parser pattern: classify, escalate and draft email.",
      "Compensation calculators that return structured data, because the amount drives the next decision.",
      "Escalation logic with a lower threshold for premium customers, and automatic escalation for unknowns.",
      "A daily triage summary that aggregates every exception processed in the session.",
      "A working analyst interface, a triage check script and an instructor class script.",
    ],
    decisions: [
      {
        title: "LLM for language, code for rules",
        body: "Classification and drafting go to the model. Money and escalation stay in plain if/elif, so the same report always gets the same compensation.",
      },
    ],
    stack: ["python", "langchain", "gradio"],
  },
  {
    slug: "shopbuddy-agent",
    title: "ShopBuddy",
    tagline: "Build a real customer-support AI agent in 30 minutes, in plain Python, without a framework.",
    category: "ai",
    kind: "Teaching",
    year: "2026",
    icon: "bot",
    repo: `${GH}/Ease-it-with-AI-agents`,
    overview: [
      "A live-class build for a made-up Indian store called Kart, inspired by how real companies run AI support. Four scripts take the class from a chatbot that bluffs to an agent that actually issues refunds, remembers customers and follows guardrails.",
      "Everything is plain Python: one JSON file as the database, one as memory, free API keys, no LangChain or LangGraph, so every moving part is visible.",
    ],
    flow: [
      { label: "Chatbot", detail: "Talks, but can't check or do anything" },
      { label: "Tools", detail: "Think, act, observe loop with real functions" },
      { label: "Memory", detail: "Facts saved to JSON, recalled next session" },
      { label: "Guardrails", detail: "Human approval, audit log, model fallback" },
    ],
    built: [
      "A small LLM client that tries Groq first and falls back to Gemini automatically over plain HTTP.",
      "Tools for orders, refund policy, refunds and support tickets, with schemas the model chooses from.",
      "Long-term memory through a remember_fact tool backed by a JSON file.",
      "Code-level guardrails: refunds above ₹2,000 need a supervisor, and every action is written to an audit log.",
      "A minute-by-minute teaching script with demo data designed so each step's lesson shows up on cue.",
    ],
    decisions: [
      {
        title: "Guardrails in code, not prompts",
        body: "A refund limit written as an if-statement can't be talked around. The class sees why that matters by trying.",
      },
    ],
    stack: ["python", "googlegemini", "Groq"],
  },

  // ─────────────────────────────────────────────── Teaching tools
  {
    slug: "pylens",
    preview: { src: "/work/pylens.png", width: 1440, height: 900 },
    title: "PyLens",
    tagline:
      "A teaching-first Python IDE that runs in the browser and lets you scrub back and forth through execution.",
    category: "teaching",
    kind: "Personal",
    year: "2026",
    icon: "terminal",
    repo: `${GH}/Python-Visualizer---Scaler`,
    live: "https://scaler-pylens.vercel.app",
    overview: [
      "Beginners don't struggle with syntax so much as with not seeing what their code is doing. PyLens runs real Python in the browser, records the whole run, and lets you drag through it like a video while a concept lens draws the part you are teaching.",
      "Its default Explain mode is deliberately not a diagram: it shows each line with the values filled in, one sentence about what happens, and what just changed. The faithful memory diagrams are there in Inspect mode for later.",
    ],
    flow: [
      { label: "Write", detail: "Code in a CodeMirror editor" },
      { label: "Run", detail: "Real CPython via Pyodide in a Web Worker" },
      { label: "Trace", detail: "sys.settrace records every step once" },
      { label: "Scrub", detail: "Drag through the timeline, forwards or back" },
      { label: "Lens", detail: "Explain or Inspect views of the same step" },
    ],
    built: [
      "Client-side Python on WebAssembly: no execution server to secure and no per-student cost.",
      "A trace engine and timeline store, so stepping backwards is free and lectures can use a slider.",
      "Explain mode: values substituted in place, a plain-English sentence per step, and what changed since the last one.",
      "Six Inspect lenses: memory and references, the call stack, loop tables, collections, objects and generators.",
      "Presenter tools: a lesson deck, notes pinned to steps, predict-the-output, presenter mode and shareable lesson links.",
    ],
    decisions: [
      {
        title: "Record, then scrub",
        body: "Tracing a run once and replaying it means every lens renders from the same timeline. Two views can never disagree, and nothing re-runs.",
      },
      {
        title: "Built on research, not instinct",
        body: "The first version looked like Python Tutor. Research on novices showed precise memory traces alone don't help them abstract, so Explain mode was added as the higher-level view.",
      },
    ],
    stack: ["typescript", "react", "vite", "webassembly", "Pyodide", "codemirror", "vercel"],
    stats: [
      { value: "6", label: "inspect lenses" },
      { value: "0", label: "servers to run code" },
    ],
  },
  {
    slug: "pandas-visualizer",
    preview: { src: "/work/pandas-visualizer.png", width: 1440, height: 900 },
    title: "Pandas Visualizer",
    tagline: "25 animated lessons that show pandas operations happening on a real DataFrame.",
    category: "teaching",
    kind: "Personal",
    year: "2026",
    icon: "layout-dashboard",
    repo: `${GH}/pandas-visualizer`,
    live: "https://pandas-vision.vercel.app",
    overview: [
      "Press play and watch rows get filtered, split into groups, joined, reshaped and aggregated, with the matching line of code lit up as it runs.",
      "It covers general pandas from creating a DataFrame through to stack, unstack and MultiIndex. Each lesson has a What, Why and How framing, the classic mistake for that topic, takeaways and two self-check questions.",
    ],
    flow: [
      { label: "Lesson", detail: "Hand-authored array of animation steps" },
      { label: "Engine", detail: "Mini DataFrame engine computes real results" },
      { label: "Animate", detail: "FLIP layout moves rows to their new place" },
      { label: "Highlight", detail: "The executing code fragment lights up" },
      { label: "Check", detail: "Pitfall, takeaways and a quick quiz" },
    ],
    built: [
      "25 lessons across foundations, selecting, cleaning, transforming, aggregating and reshaping, plus a cheat sheet and a pitfalls page.",
      "A small DataFrame engine, so means, joins, sorts and rolling windows on screen are computed, not typed in.",
      "Row animations keyed by index label: when a sort moves a row, you can follow that one row to its new place.",
      "Content-addressed code highlighting, so editing a listing can't silently desync it.",
      "Command palette search, keyboard controls, light and dark themes, and a URL per lesson for linking from slides.",
    ],
    decisions: [
      {
        title: "Simulated, not executed",
        body: "No Python in the browser here. A purpose-built engine keeps the bundle around 112 kB gzipped and the animations exactly as tight as each lesson needs.",
      },
    ],
    stack: ["typescript", "react", "vite", "tailwindcss", "Framer Motion", "vercel"],
    stats: [
      { value: "25", label: "lessons" },
      { value: "112 kB", label: "initial load, gzipped" },
    ],
  },
  {
    slug: "querycanvas",
    title: "QueryCanvas",
    tagline: "An interactive SQL visualizer: step through queries and watch the rows react.",
    category: "teaching",
    kind: "Personal",
    year: "2026",
    icon: "layers",
    repo: `${GH}/QueryCanvas`,
    preview: { src: "/lab/querycanvas.png", width: 1440, height: 900 },
    overview: [
      "SQL is easy to write and hard to picture. QueryCanvas animates what each clause does to a table: rows highlight, filter, sort, collapse into groups and join, one step at a time.",
      "It walks through 11 core topics, from SELECT and WHERE to window functions and recursive CTEs, each on its own page with syntax-highlighted queries and colour-coded tables.",
    ],
    flow: [
      { label: "Sample data", detail: "Small tables designed for interesting results" },
      { label: "Steps", detail: "Each frame names the SQL and rows to highlight" },
      { label: "Play", detail: "Step, play, pause or reset the animation" },
      { label: "Result", detail: "The output table builds as you watch" },
    ],
    built: [
      "11 topic pages: SELECT, WHERE, ORDER BY, aggregations, GROUP BY, JOINs, set operations, subqueries, CTEs, window functions and CASE WHEN.",
      "Filtered rows fade with a strikethrough, sorted rows animate into place, and groups collapse into their aggregates.",
      "Dual-table JOIN views with matched and unmatched rows, and visible NULL fills.",
      "A shared animation hook with auto-play, and a macOS-style window shell.",
    ],
    stack: ["react", "typescript", "vite", "tailwindcss", "Framer Motion"],
    stats: [{ value: "11", label: "SQL topics" }],
  },
  {
    slug: "numpy-visualizer",
    title: "NumPy Visualizer",
    tagline: "A cinematic, animation-first tool for seeing how NumPy operations work.",
    category: "teaching",
    kind: "Personal",
    year: "2026",
    icon: "chart-column",
    repo: `${GH}/Numpy-Visualizer`,
    preview: { src: "/lab/numpy-visualizer.png", width: 1440, height: 900 },
    overview: [
      "Broadcasting, reshaping and axis-wise aggregation are where NumPy stops being intuitive. This tool animates each one cell by cell, with a plain-language explainer for the current step.",
      "You can paste your own arrays in JSON, space-separated or CSV form, or double-click any cell to edit it, then watch the operation run on your data.",
    ],
    flow: [
      { label: "Input", detail: "Paste an array or edit cells inline" },
      { label: "Compute", detail: "Custom ndarray engine works out each step" },
      { label: "Animate", detail: "Cells move, light up and combine" },
      { label: "Explain", detail: "A sentence describing the current step" },
    ],
    built: [
      "9 operation pages: element-wise maths, matrix multiply, reshape and transpose, broadcasting, slicing, aggregations, stacking, sorting and cumulative ops.",
      "A custom ndarray engine with a parser that accepts JSON, whitespace or CSV input.",
      "Heatmap cell backgrounds that make patterns in matrices visible at a glance.",
      "Speed control, keyboard shortcuts, a scrubbable progress bar and hover tooltips on every cell.",
      "A proper light theme with its own darker accent for every colour, not just inverted.",
    ],
    stack: ["react", "typescript", "vite", "tailwindcss", "Framer Motion"],
    stats: [{ value: "9", label: "operations" }],
  },

  // ─────────────────────────────────────────────── Products
  {
    slug: "jee-cbt-platform",
    preview: { src: "/work/jee-cbt-platform.png", width: 1440, height: 900 },
    title: "JEE CBT Practice Platform",
    tagline:
      "An exam-faithful practice platform for JEE Main with 62 past papers, analytics and spaced revision.",
    category: "product",
    kind: "Personal",
    year: "2026",
    icon: "graduation-cap",
    repo: `${GH}/jee-prep-platform`,
    live: "https://jee-prep-platform-plum.vercel.app",
    overview: [
      "A computer-based-test platform that recreates the real JEE Main exam interface, with 5,310 questions from 62 past shifts, NTA marking, and analysis that tells a student where their marks actually went.",
      "Everything runs in the browser and is saved on the device. Once installed, it works offline.",
    ],
    flow: [
      { label: "Take a test", detail: "NTA-style interface, +4 / −1 marking" },
      { label: "Analyse", detail: "Time per question, chapters, causes of error" },
      { label: "Mistake Book", detail: "Every wrong answer tagged with why" },
      { label: "Revise", detail: "Spaced ladder of 1, 3, 7, 14, 30, 60 days" },
      { label: "Estimate", detail: "Percentile from that shift's own table" },
    ],
    built: [
      "A question bank of 5,310 questions with answer keys and about 1,000 figures, loaded lazily.",
      "IndexedDB storage behind a simple synchronous API, so history, notes and stars survive offline.",
      "A Mistake Book with cause tags (concept gap, formula, calculation slip, misread, time pressure and more) and spaced revision graded against the key.",
      "A Strategy Lab: marks lost by cause, a “move on after N minutes” what-if, and the percentile those changes would be worth.",
      "Per-shift percentile estimates fetched by a serverless function from several public sources, with the median shown and cached offline.",
      "In-exam tools: a rough-work canvas for pen, finger or mouse, and a pace chip that warns when you linger.",
    ],
    decisions: [
      {
        title: "Local-first by design",
        body: "No accounts and no server for a student's data. That makes it fast, private and usable on a patchy connection the night before an exam.",
      },
      {
        title: "Honest about estimates",
        body: "NTA publishes no marks-to-percentile table, so the app shows what each source says and uses the middle value, rather than presenting one number as fact.",
      },
    ],
    stack: ["javascript", "react", "vite", "Serverless functions", "IndexedDB", "vercel"],
    stats: [
      { value: "5,310", label: "questions" },
      { value: "62", label: "past shifts" },
    ],
  },
  {
    slug: "absurd-party-game",
    preview: { src: "/work/absurd-party-game.png", width: 1440, height: 900 },
    title: "ABSURD!!!",
    tagline: "A ridiculous party game for friends in one room, each playing on their own phone.",
    category: "product",
    kind: "Personal",
    year: "2026",
    icon: "users",
    repo: `${GH}/Ridiculuous-the-game`,
    live: "https://ridiculuous-game.vercel.app",
    overview: [
      "One person starts a game and reads out a four-letter code, everyone joins from their phone, and about twenty seconds later somebody is standing up for no reason. Mobile-first, no accounts, no analytics.",
      "The mechanics are inspired by a physical card game; every card, word, colour and line of code is original. Groups can also write their own decks.",
    ],
    flow: [
      { label: "Host", detail: "Create a room and share the 4-letter code" },
      { label: "Intent", detail: "A phone POSTs what the player did" },
      { label: "Reducer", detail: "Server runs a pure rules function" },
      { label: "Broadcast", detail: "New versioned state over server-sent events" },
      { label: "Every phone", detail: "Shows the same game, always" },
    ],
    built: [
      "A pure, heavily tested game engine with no React and no I/O.",
      "Real-time multiplayer over server-sent events with a long-poll fallback.",
      "A pluggable room store: in memory for development, Upstash Redis in production.",
      "Custom decks stored on the phone that wrote them and uploaded only when that person hosts.",
      "Hand-rolled CSS motion and Web Audio sound, with no animation or audio libraries.",
    ],
    decisions: [
      {
        title: "The server is the only authority",
        body: "Clients never compute a rule. Every state carries a version number and anything not strictly newer is discarded, which makes duplicate messages and reconnect storms harmless.",
      },
    ],
    stack: ["nextdotjs", "react", "typescript", "tailwindcss", "upstash", "redis", "vercel"],
  },
  {
    slug: "quizmaster",
    title: "QuizMaster",
    tagline: "A quiz practice platform, built twice: a Flask app, then a Vue SPA with background jobs.",
    category: "product",
    kind: "Coursework",
    year: "2025",
    icon: "trophy",
    repo: `${GH}/mad-2-quiz-master-v2`,
    overview: [
      "Built for the Modern Application Development courses at IIT Madras. Admins manage subjects, chapters, quizzes and questions. Students attempt timed quizzes and track their scores.",
      "Version 1 was a server-rendered Flask app. Version 2 rebuilt it as a REST API and a Vue single-page app, adding Celery jobs, Redis caching and rate limiting.",
    ],
    flow: [
      { label: "Vue SPA", detail: "Dashboards for admins and students" },
      { label: "Flask REST", detail: "Token auth with role-based access" },
      { label: "Redis", detail: "Caches read-heavy endpoints" },
      { label: "Celery", detail: "Daily reminders, monthly reports, CSV exports" },
      { label: "SQLite", detail: "Users, subjects, chapters, quizzes, scores" },
    ],
    built: [
      "A relational schema covering users, subjects, chapters, quizzes, questions, scores and summaries.",
      "Full CRUD for admins, plus a user list with charts of each person's attempts.",
      "A timed quiz engine with instant feedback that blocks re-attempts.",
      "Celery tasks for daily reminder emails, monthly performance reports and asynchronous CSV exports.",
      "Redis caching on read-heavy endpoints and a rate-limited login.",
    ],
    stack: ["python", "flask", "vuedotjs", "celery", "redis", "sqlite", "chartdotjs"],
  },
  {
    slug: "scalerbank",
    title: "ScalerBank",
    tagline: "A full-stack digital banking app, built as a realistic practice project for DevOps learners.",
    category: "product",
    kind: "Teaching",
    year: "2026",
    icon: "hammer",
    repo: `${GH}/DevOps_ScalerBank`,
    overview: [
      "DevOps is easier to learn on something that behaves like a real product. ScalerBank is a banking app with enough moving parts to deploy, monitor and break on purpose.",
      "It has accounts, transfers, bill payments, multi-currency balances, KYC and spending analytics, on a React front end and an Express API.",
    ],
    flow: [
      { label: "React app", detail: "Dashboards, transfers and insights" },
      { label: "Express API", detail: "JWT auth, roles, audit logging" },
      { label: "Ledger", detail: "Double-entry debit and credit per transfer" },
      { label: "SQLite", detail: "Accounts, transactions and goals" },
    ],
    built: [
      "A double-entry ledger, so every transfer creates balanced debit and credit entries.",
      "Peer-to-peer transfers using a saga pattern that rolls back on failure, with idempotency keys against duplicates.",
      "Multi-currency accounts (INR, USD, EUR, GBP) with FX conversion.",
      "KYC verification, an MFA toggle, and customer, support and admin roles.",
      "Spending analytics, savings vaults, event-driven notifications and an audit trail.",
    ],
    stack: ["react", "vite", "nodedotjs", "express", "sqlite", "jsonwebtokens"],
  },
  {
    slug: "kaziranga-matchmaker",
    preview: { src: "/work/kaziranga-matchmaker.png", width: 1440, height: 900 },
    title: "The Matchmakers' Hub",
    tagline: "Helping students in Kaziranga House find their people, not just their timetable.",
    category: "product",
    kind: "Personal",
    year: "2026",
    icon: "heart",
    repo: `${GH}/Kazi-Matchmaker`,
    live: "https://rhino-matchmaker.vercel.app",
    overview: [
      "An online degree makes it hard to meet people who share your interests. This is a small, playful web app for one student house to find study partners and friends by what they actually care about.",
      "It is a single page with no backend: profiles, matches and photos live in the browser.",
    ],
    flow: [
      { label: "Profile", detail: "Interests, a photo and a short intro" },
      { label: "Discover", detail: "Browse the herd and charge at people" },
      { label: "Match", detail: "Compatibility from shared interests" },
      { label: "Radar", detail: "A daily pick from your top matches" },
      { label: "Herd", detail: "Your matches, with icebreakers" },
    ],
    built: [
      "A compatibility score based on Jaccard similarity of interests, stretched into a friendlier 35–99 band.",
      "A Rhino Radar daily pick that rotates among your top three matches by date.",
      "Photo upload with a centre crop to 4:5, shrunk to fit comfortably in localStorage.",
      "Hash-based routing, light and dark themes, and a fictional seed herd so the demo has matches.",
    ],
    stack: ["javascript", "html5", "css", "vercel"],
  },

  // ─────────────────────────────────────────────── Analytics (client work)
  {
    slug: "school-erp-dashboard",
    title: "School ERP Analytics",
    tagline: "Making a school's ERP data usable for the people running the school.",
    category: "analytics",
    kind: "Client",
    year: "2024",
    icon: "chart-column",
    overview: [
      "A school's ERP system was full of data that nobody could easily use. As a data analyst intern, I worked on the data directly and turned it into something the school could act on.",
      "The outcome was insight into improving educational management, packaged as an interactive dashboard rather than a report that gets filed away.",
    ],
    flow: [
      { label: "ERP data", detail: "Records from across the school's system" },
      { label: "PostgreSQL", detail: "Managed and queried with advanced SQL" },
      { label: "Analysis", detail: "Insights on educational management" },
      { label: "Power BI", detail: "An interactive dashboard for staff" },
    ],
    built: [
      "Analysis across the School ERP system to find where educational management could run more efficiently.",
      "Hands-on management of the underlying PostgreSQL database using advanced queries.",
      "An interactive Power BI dashboard to convey the insights to the school.",
    ],
    stack: ["postgresql", "Power BI", "SQL"],
  },
  {
    slug: "credence-operations",
    title: "Credence Hardware Analytics",
    tagline: "Six months turning a business's operational data into decisions.",
    category: "analytics",
    kind: "Client",
    year: "2023",
    icon: "trending-up",
    overview: [
      "Credence Hardware Exports already knew where it was hurting. My job as business data manager and analyst was to collect the data behind those problems and work out what to do about them.",
      "The work covered human resources, product-market alignment and day-to-day operational management, and ended in concrete recommendations and KPIs.",
    ],
    flow: [
      { label: "Problems", detail: "Known issues in HR, product and operations" },
      { label: "Collect", detail: "Gather the operational data behind them" },
      { label: "Analyse", detail: "Find what drives each issue" },
      { label: "Recommend", detail: "Insights and KPIs to track" },
    ],
    built: [
      "Data collection and analysis aimed at operational issues the business had already identified.",
      "Insights on optimising human resources and product-market alignment.",
      "KPIs for operational management, so progress could be measured after the engagement.",
    ],
    stack: ["Data analysis", "Business analytics", "KPIs"],
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

/** The home page's carousel, in order: alternates live products with the ML work. */
const FEATURED = [
  "pylens",
  "hif-fault-detection",
  "jee-cbt-platform",
  "system-threat-forecast",
  "pandas-visualizer",
  "visualization-orchestrator",
  "vyaparai",
  "school-erp-dashboard",
];
export const featuredProjects = FEATURED.map((slug) => projectBySlug(slug)!);
