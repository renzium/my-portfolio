// Single source of truth for the Works carousel and the case-study pages.
//
// Rules for this file (it is published):
// - Only claims you can back up in an interview. No invented metrics.
// - Client work: no client source code, no client data, no partner names.
//   Code snippets for client projects are illustrative patterns written for
//   this page, and are labelled as such.

export const works = [
  {
    id: "voiceflow",
    title: "VoiceFlow: AI Voice Assistant",
    tag: "Open Source · React Native · AI",
    year: "2026",
    desc: "A voice-first list assistant. On-device speech recognition, Claude for understanding, and a unit-tested state machine that keeps the conversation dependable.",
    subtitle:
      "Press-to-talk assistant built with React Native and Expo. Speech stays on the device, and a small Node service talks to Claude using structured outputs.",
    role: "Sole engineer: design, mobile, backend",
    duration: "Personal project",
    tags: ["React Native", "Expo", "TypeScript", "Node.js", "Express", "Claude API", "GitHub Actions"],
    links: [{ label: "Source on GitHub", href: "https://github.com/renzium/voiceflow" }],
    facts: [
      { label: "Platforms", value: "iOS · Android", desc: "One Expo codebase; runs in Expo Go with typed input" },
      { label: "Quality", value: "Tested + CI", desc: "State machine, API validation, rate limiting, Claude client" },
      { label: "AI output", value: "Structured", desc: "Claude returns typed list operations, not free text" },
    ],
    challenge:
      "Voice apps usually break in the gaps: the recognizer errors out, the request is ambiguous (\"remove it\"), the user interrupts mid-reply, or the network is slow. I wanted a small assistant that handles every one of those cases predictably, without putting an API key in the app.",
    topology: [
      "Speech layer: on-device recognition with live partial transcripts, and text-to-speech for replies. Users can tap to interrupt (barge-in).",
      "State machine: a pure reducer (Idle → Listening → Thinking → Speaking, plus Error) that ignores events that don't fit the current phase, so late native callbacks can't corrupt state.",
      "Backend: an Express 5 service with zod validation, per-client rate limiting and typed error mapping. The Anthropic key never leaves the server.",
      "Reasoning: Claude returns either an answer or a clarification question, plus a list of add/remove/clear operations that the app applies deterministically.",
    ],
    tradeoffs: [
      {
        decision: "On-device speech recognition vs cloud transcription",
        reason:
          "On-device recognition is faster, free per request and keeps audio on the phone. The trade-off is accuracy that varies by device and needing a development build. In Expo Go the app falls back to a text box.",
      },
      {
        decision: "Model returns operations vs model rewrites the whole list",
        reason:
          "Asking Claude for small add/remove operations means the list logic stays in tested code. The model can't silently drop items, and duplicates are handled case-insensitively in one place.",
      },
    ],
    snippetNote: "From the public repository (src/core/voiceMachine.ts).",
    codeSnippet: `/** Apply assistant list operations. Case-insensitive, no duplicates, order preserved. */
export function applyOperations(list: string[], ops: ListOperation[]): string[] {
  let next = [...list];
  for (const op of ops) {
    const item = op.item.trim();
    if (op.action === "clear") next = [];
    else if (op.action === "add" && item && !next.some((i) => norm(i) === norm(item))) next.push(item);
    else if (op.action === "remove") next = next.filter((i) => norm(i) !== norm(item));
  }
  return next;
}`,
  },
  {
    id: "sqe",
    title: "SQE Mobile App",
    tag: "Case Study · React Native · Real-time",
    year: "2023 – now",
    desc: "A multi-module mobile app with a wallet, real-time messaging, organization management, digital assets and QR scanning, built in React Native and TypeScript.",
    subtitle:
      "One cross-platform app bringing many product modules together, with real-time data and native performance work.",
    role: "Full Stack / Mobile Engineer",
    duration: "January 2023 – present · in final testing",
    tags: ["React Native", "TypeScript", "WebSockets", "Native Modules", "REST / GraphQL"],
    confidential:
      "Client work under NDA. The source code and production screens aren't public. I'm happy to walk through the architecture on a call.",
    facts: [
      { label: "Platforms", value: "iOS · Android", desc: "Single React Native codebase" },
      { label: "Modules", value: "6+", desc: "Wallet, messaging, organizations, contacts, assets, QR" },
      { label: "Status", value: "Final testing", desc: "Store release pending" },
    ],
    challenge:
      "The app brings several products into one place: a wallet, chat, organization and contact management, digital assets and QR flows. Every module has to feel like part of the same app and stay responsive while real-time data streams in.",
    topology: [
      "UI layer: shared components and screen patterns with consistent loading, empty and error states across modules.",
      "Data layer: REST and GraphQL for app data, and a WebSocket connection for real-time messaging.",
      "Native layer: native modules for performance-critical work that JavaScript alone handled poorly.",
      "Quality: tests on critical user flows, and design reviews from Figma before implementation.",
    ],
    tradeoffs: [
      {
        decision: "Shared component patterns vs per-module UI",
        reason:
          "Many modules built in parallel drift apart quickly. Shared building blocks for lists, forms and status states kept them consistent and made new screens faster to build.",
      },
      {
        decision: "WebSockets for messaging vs polling",
        reason:
          "Chat needs updates within seconds. A persistent socket with reconnect handling avoids the battery and server cost of frequent polling.",
      },
    ],
    snippetNote: "Illustrative pattern written for this page, not client code.",
    codeSnippet: `// Reconnecting WebSocket with capped exponential backoff
export function connect(url: string, onMessage: (data: unknown) => void) {
  let socket: WebSocket | null = null;
  let attempt = 0;
  let closed = false;

  const open = () => {
    socket = new WebSocket(url);
    socket.onopen = () => { attempt = 0; };
    socket.onmessage = (e) => onMessage(JSON.parse(e.data));
    socket.onclose = () => {
      if (closed) return;
      const delay = Math.min(30_000, 1_000 * 2 ** attempt++);
      setTimeout(open, delay);
    };
  };

  open();
  return () => { closed = true; socket?.close(); };
}`,
  },
  {
    id: "nyxidiom",
    title: "Delivery App & Invoice Validator",
    tag: "Case Study · Contract · Mobile + Python",
    year: "2025",
    desc: "Shipped features for the Paka delivery app (Expo, Supabase, Stripe, Maps) and built a Python service that checks carrier invoices against agreed rates.",
    subtitle:
      "Two contract projects for a logistics company: a consumer delivery app and an internal invoice-checking tool.",
    role: "Full Stack Engineer (contract)",
    duration: "May – December 2025",
    tags: ["React Native", "Expo", "Supabase", "Stripe", "Google Maps", "Python", "AWS Lambda"],
    confidential:
      "Client work. No client source code or data is shown here. I'm happy to talk through the approach in an interview.",
    facts: [
      { label: "Mobile", value: "Expo + TS", desc: "Auth, payments, push notifications, maps" },
      { label: "iOS fixes", value: "Memory · keyboard", desc: "Issues degrading sign-up and checkout" },
      { label: "Validator", value: "Serverless", desc: "Python on AWS Lambda; PDF and Excel input" },
    ],
    challenge:
      "The delivery app needed authentication, payments, maps and push notifications working reliably on both platforms, and iOS-specific memory and keyboard problems were hurting sign-up and checkout. Separately, the finance team was checking carrier invoices against rate cards by hand.",
    topology: [
      "Mobile app: Expo and TypeScript, with Supabase authentication, Stripe payments, push notifications and Google Maps.",
      "Invoice parsing: per-format readers turn carrier PDFs and spreadsheets into normalized line items.",
      "Rate check: each line is compared against the agreed rate card, and discrepancies are flagged with the expected and charged amounts.",
      "Deployment: Python functions on AWS Lambda (SAM), run in batches when invoices arrive.",
    ],
    tradeoffs: [
      {
        decision: "Per-carrier parsers vs one generic parser",
        reason:
          "Every carrier formats invoices differently. Small dedicated parsers feeding one normalized model kept the comparison logic simple and easy to test.",
      },
      {
        decision: "Serverless functions vs an always-on server",
        reason:
          "Invoices arrive in bursts. Lambda costs nothing when idle and scales for month-end batches without anyone managing servers.",
      },
    ],
    snippetNote: "Illustrative pattern written for this page, not client code.",
    codeSnippet: `# Compare normalized invoice lines against an agreed rate card
def find_discrepancies(lines, rate_card, tolerance=0.01):
    issues = []
    for line in lines:
        expected = rate_card.price_for(line.service, line.weight_kg, line.zone)
        if expected is None:
            issues.append({"line": line.id, "reason": "no agreed rate"})
        elif line.amount - expected > tolerance:
            issues.append({
                "line": line.id,
                "expected": round(expected, 2),
                "charged": line.amount,
            })
    return issues`,
  },
  {
    id: "kingsword",
    title: "Kingsword Church Manager",
    tag: "Live Product · Next.js",
    year: "2025",
    desc: "A mobile-first web app that church ushers and leaders use for Sunday attendance, member records, birthdays and PDF reports.",
    subtitle:
      "A real tool used by real volunteers. Google Sheets stays the source of truth, so staff keep the workflow they already know.",
    role: "Designer & sole engineer",
    duration: "2025 · 118 commits",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Google Sheets API"],
    links: [
      { label: "Live app", href: "https://kingsword-church-manager.vercel.app" },
      { label: "Source on GitHub", href: "https://github.com/renzium/kingsword-church-manager" },
    ],
    facts: [
      { label: "Users", value: "Ushers & leaders", desc: "Used every Sunday on small phones" },
      { label: "Backend", value: "Google Sheets", desc: "No new system for staff to learn" },
      { label: "Safety", value: "Backups first", desc: "Attendance writes are validated and backed up" },
    ],
    challenge:
      "Volunteers recorded attendance in a shared spreadsheet that was awkward to use on a phone and easy to damage. Moving them to a new database would have meant retraining everyone, so the app had to work on top of the sheet they already used.",
    topology: [
      "App: Next.js App Router with mobile-first screens for logging attendance, adding members, birthdays and reports.",
      "API routes: server-side access to the Google Sheets API, so credentials never reach the browser.",
      "Caching & limits: short-lived server caches and request throttling to stay within Sheets API quotas and keep screens fast.",
      "Safeguards: attendance updates are validated (dates, protected columns) and backed up before writing.",
    ],
    tradeoffs: [
      {
        decision: "Google Sheets vs a real database",
        reason:
          "A database would be faster, but it would force staff to change their workflow and lose the sheet they trust. Keeping Sheets and adding caching on top won adoption.",
      },
      {
        decision: "Guard every write vs trust the client",
        reason:
          "One bad write could wipe a Sunday's records. Validating and backing up before each update costs a little latency and protects the data that matters most.",
      },
    ],
    snippetNote: "From the public repository (utils/cache.ts), simplified.",
    codeSnippet: `// Short-lived in-memory cache in front of the Google Sheets API
let membersCache: { data: Member[]; timestamp: number } | null = null;
const MEMBERS_CACHE_DURATION = 15 * 60 * 1000;

export const getMembersCache = () =>
  membersCache && Date.now() - membersCache.timestamp < MEMBERS_CACHE_DURATION
    ? membersCache.data
    : null;

export const setMembersCache = (data: Member[]) => {
  membersCache = { data, timestamp: Date.now() };
};

export const clearMembersCache = () => {
  membersCache = null; // called after any member write
};`,
  },
  {
    id: "aquasense",
    title: "AquaSense IoT Node",
    tag: "Academic · Embedded + Web",
    year: "2024",
    desc: "An ESP32-based node that monitors water conditions for fish farming, acts on its own readings, and syncs to a web dashboard through Firebase.",
    subtitle: "Low-cost environmental monitoring and control for aquaculture, built as a final-year engineering project.",
    role: "Firmware & dashboard engineer",
    duration: "Final-year project, B.Sc. Electrical & Electronic Engineering",
    tags: ["C++", "ESP32", "Firebase Realtime Database", "React", "Embedded Systems"],
    facts: [
      { label: "Hardware", value: "ESP32", desc: "Low-cost microcontroller with Wi-Fi" },
      { label: "Sync", value: "Firebase RTDB", desc: "Live readings on a web dashboard" },
      { label: "Safety", value: "Edge-first", desc: "Relays act locally, even offline" },
    ],
    challenge:
      "Fish ponds need water conditions kept within safe limits, but industrial controllers are expensive. The goal was a cheap node that monitors conditions, reacts on its own and reports to a dashboard without depending on a constant connection.",
    topology: [
      "Edge: an ESP32 reads the sensors on a non-blocking loop, with a rolling-average filter to smooth noisy readings.",
      "Control: safety thresholds trigger relays locally first, and the cloud is only informed afterwards.",
      "Sync: changes stream to Firebase Realtime Database.",
      "Dashboard: a React web view of live readings, with manual overrides.",
    ],
    tradeoffs: [
      {
        decision: "Cooperative loop vs RTOS tasks",
        reason:
          "With only a few sensors, a simple non-blocking loop was easier to reason about than separate RTOS tasks and the locking they need.",
      },
      {
        decision: "Firebase vs an MQTT broker",
        reason:
          "MQTT is the IoT standard, but Firebase gave the dashboard live sync and offline caching with no broker to run.",
      },
    ],
    snippetNote: "Simplified from the project firmware.",
    codeSnippet: `// Non-blocking sensor polling with a local safety cut-off
void loop() {
  unsigned long now = millis();

  if (now - lastSensorRead >= SENSOR_INTERVAL) {
    lastSensorRead = now;
    float ph = readFilteredPH();

    // Act locally first; cloud sync is secondary
    if (ph < CRITICAL_LOW_PH || ph > CRITICAL_HIGH_PH) {
      triggerEmergencyRelay();
    }
  }

  handleDatabaseStreaming();
}`,
  },
];

export const worksById = Object.fromEntries(works.map((w) => [w.id, w]));
