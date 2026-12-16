import { mutation, query } from "spacepress";
import { HttpError } from "spacepress/server";

const LANES = ["todo", "doing", "review", "done"];

function stamp(): string {
  return new Date().toISOString().slice(0, 16).replace("T", " ");
}

export const listCards = query({ access: "anyone" }, async ({ db }) => {
  const items = await db.cards.list({ orderBy: { sort: "asc" }, limit: 500 });
  return { items };
});

export const addCard = mutation(
  { access: "anyone" },
  async ({ db }, { title, lane, area, note, link }: { title: string; lane: string; area: string; note: string; link: string }) => {
    const t = title.trim();
    if (!t) throw new HttpError(422, "invalid_input", "Give the card a title.", "/title");
    if (LANES.indexOf(lane) < 0) throw new HttpError(422, "invalid_input", "Pick a column.", "/lane");
    const card = await db.system.cards.create({
      title: t, lane: lane, area: area.trim() || "General", who: "parallax",
      note: note.trim(), link: link.trim(), feedback: "", mark: "", sort: 0, priority: "low", pinned: 0, updated: stamp(),
    });
    return { id: card.id };
  },
);

export const moveCard = mutation(
  { access: "anyone" },
  async ({ db }, { id, lane }: { id: number; lane: string }) => {
    if (LANES.indexOf(lane) < 0) throw new HttpError(422, "invalid_input", "Pick a column.", "/lane");
    const card = await db.system.cards.get(id);
    if (!card) throw new HttpError(404, "not_found", "That card is gone.");
    await db.system.cards.update(id, { lane: lane, updated: stamp() });
    return { id: id };
  },
);

export const markCard = mutation(
  { access: "anyone" },
  async ({ db }, { id, mark }: { id: number; mark: string }) => {
    if (mark !== "" && mark !== "good" && mark !== "change") throw new HttpError(422, "invalid_input", "Unknown mark.", "/mark");
    const card = await db.system.cards.get(id);
    if (!card) throw new HttpError(404, "not_found", "That card is gone.");
    await db.system.cards.update(id, { mark: mark, updated: stamp() });
    return { id: id };
  },
);

export const saveFeedback = mutation(
  { access: "anyone" },
  async ({ db }, { id, feedback }: { id: number; feedback: string }) => {
    const card = await db.system.cards.get(id);
    if (!card) throw new HttpError(404, "not_found", "That card is gone.");
    await db.system.cards.update(id, { feedback: feedback.trim(), updated: stamp() });
    return { id: id };
  },
);

export const deleteCard = mutation(
  { access: "anyone" },
  async ({ db }, { id }: { id: number }) => {
    const card = await db.system.cards.get(id);
    if (!card) throw new HttpError(404, "not_found", "That card is gone.");
    await db.system.cards.delete(id);
    return { id: id };
  },
);
