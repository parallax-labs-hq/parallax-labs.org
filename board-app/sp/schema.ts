import { f, table } from "spacepress";

// One row per card. lane: todo | doing | review | done.
// priority: low (default) | medium (slowing work, other work goes on) |
// high (Claude is blocked until parallax acts). pinned: 1 keeps it on top.
// The Space is private (team only), so the Space gate is the lock; the
// rules below still keep writes to the named actions in actions.ts.
export const cards = table(
  {
    title: f.text().max(300),
    lane: f.text().max(16),
    area: f.text().max(64),
    who: f.text().max(32),
    note: f.text(),
    link: f.text().max(500),
    feedback: f.text(),
    mark: f.text().max(16),
    sort: f.integer().default(0),
    priority: f.text().max(8).default("low"),
    pinned: f.integer().default(0),
    updated: f.text().max(32),
  },
  { access: { read: "anyone", create: "admin", update: "admin", delete: "admin" } },
);
