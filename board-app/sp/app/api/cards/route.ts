import type { RouteCtx, RouteRequest, RouteResponse } from "spacepress/server";

// The Space is private (team sign-in), so the gate in front of it is the lock.
export const access = "anyone";

const LANES = ["todo", "doing", "review", "done"];
const MARKS = ["", "good", "change"];
const PRIORITIES = ["low", "medium", "high"];

function json(status: number, data: unknown): RouteResponse {
  return { status: status, headers: { "content-type": "application/json", "cache-control": "no-store" }, body: JSON.stringify(data) };
}

function stamp(): string {
  return new Date().toISOString().slice(0, 16).replace("T", " ");
}

export async function GET(_request: RouteRequest, { db }: RouteCtx): Promise<RouteResponse> {
  const items = await db.system.cards.list({ orderBy: { sort: "asc" }, limit: 500 });
  return json(200, { items: items });
}

// POST /api/cards?op=move&id=3&lane=done (all input in the query string)
export async function POST(request: RouteRequest, { db }: RouteCtx): Promise<RouteResponse> {
  const op = request.query.get("op") || "";
  const id = Number(request.query.get("id") || "0");
  if (op === "add") {
    const title = (request.query.get("title") || "").trim();
    const lane = request.query.get("lane") || "todo";
    const area = (request.query.get("area") || "").trim();
    const priority = request.query.get("priority") || "low";
    if (PRIORITIES.indexOf(priority) < 0) return json(422, { error: "Unknown priority." });
    if (!title) return json(422, { error: "Give the card a title." });
    if (LANES.indexOf(lane) < 0) return json(422, { error: "Pick a column." });
    const card = await db.system.cards.create({
      title: title, lane: lane, area: area || "General", who: "parallax",
      note: "", link: "", feedback: "", mark: "", sort: 0, priority: priority, pinned: 0, updated: stamp(),
    });
    return json(200, { id: card.id });
  }
  if (!id) return json(422, { error: "Missing card id." });
  const card = await db.system.cards.get(id);
  if (!card) return json(404, { error: "That card is gone." });
  if (op === "move") {
    const lane = request.query.get("lane") || "";
    if (LANES.indexOf(lane) < 0) return json(422, { error: "Pick a column." });
    await db.system.cards.update(id, { lane: lane, updated: stamp() });
    return json(200, { id: id });
  }
  if (op === "mark") {
    const mark = request.query.get("mark") || "";
    if (MARKS.indexOf(mark) < 0) return json(422, { error: "Unknown mark." });
    await db.system.cards.update(id, { mark: mark, updated: stamp() });
    return json(200, { id: id });
  }
  if (op === "priority") {
    const priority = request.query.get("priority") || "";
    if (PRIORITIES.indexOf(priority) < 0) return json(422, { error: "Unknown priority." });
    await db.system.cards.update(id, { priority: priority, updated: stamp() });
    return json(200, { id: id });
  }
  if (op === "pin") {
    const pinned = request.query.get("pinned") === "1" ? 1 : 0;
    await db.system.cards.update(id, { pinned: pinned, updated: stamp() });
    return json(200, { id: id });
  }
  if (op === "feedback") {
    const text = (request.query.get("text") || "").trim();
    await db.system.cards.update(id, { feedback: text, updated: stamp() });
    return json(200, { id: id });
  }
  if (op === "delete") {
    await db.system.cards.delete(id);
    return json(200, { id: id });
  }
  return json(400, { error: "Unknown action." });
}
