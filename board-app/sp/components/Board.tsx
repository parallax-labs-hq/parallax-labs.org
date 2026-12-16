"use client";

import { useState } from "react";
import { useLive, useMutation } from "spacepress/react";
import { api } from "../_generated/api";

export function Board() {
  const LANES = [
    { key: "todo", label: "To do" },
    { key: "doing", label: "Doing" },
    { key: "review", label: "Review" },
    { key: "done", label: "Done" },
  ];
  const [area, setArea] = useState("All");
  const [openId, setOpenId] = useState(0);
  const [draft, setDraft] = useState("");
  const [title, setTitle] = useState("");
  const [lane, setLane] = useState("todo");
  const [newArea, setNewArea] = useState("");
  const [dragId, setDragId] = useState(0);
  const live = useLive(api.cards.list({ orderBy: { sort: "asc" }, limit: 500 }));
  const move = useMutation(api.moveCard);
  const mark = useMutation(api.markCard);
  const feedback = useMutation(api.saveFeedback);
  const add = useMutation(api.addCard);
  const remove = useMutation(api.deleteCard);

  const all = live.data || [];
  const areas = ["All"].concat(all.map((c) => c.area).filter((a, i, arr) => arr.indexOf(a) === i));
  const shown = all.filter((c) => area === "All" || c.area === area);
  const todoItems = shown.filter((c) => c.lane === "todo");
  const doingItems = shown.filter((c) => c.lane === "doing");
  const reviewItems = shown.filter((c) => c.lane === "review");
  const doneItems = shown.filter((c) => c.lane === "done");

  const addCard = async () => {
    if (!title.trim()) return;
    try {
      await add.mutate({ title: title, lane: lane, area: newArea, note: "", link: "" });
      setTitle("");
    } catch {
      // add.error shows the message.
    }
  };
  const openCard = (id: number, text: string) => {
    setOpenId(openId === id ? 0 : id);
    setDraft(text || "");
  };
  const saveNote = async (id: number) => {
    try {
      await feedback.mutate({ id: id, feedback: draft });
      setOpenId(0);
    } catch {
      // feedback.error shows the message.
    }
  };
  const toggleMark = async (id: number, current: string, value: string) => {
    await mark.mutate({ id: id, mark: current === value ? "" : value });
  };
  const dropOn = async (key: string) => {
    if (dragId) await move.mutate({ id: dragId, lane: key });
    setDragId(0);
  };

  return (
    <div class="board-app">
      <div class="board-bar">
        <div class="board-filter" role="group" aria-label="Filter by area">
          {areas.map((a) => (
            <button key={a} type="button" class={a === area ? "chip is-on" : "chip"} onClick={() => setArea(a)}>{a}</button>
          ))}
        </div>
        <div class="board-add">
          <input value={title} placeholder="New card title" aria-label="New card title"
            onInput={(e) => setTitle((e.target as HTMLInputElement).value)} />
          <input value={newArea} placeholder="Area (Vela, Labs...)" aria-label="Area"
            onInput={(e) => setNewArea((e.target as HTMLInputElement).value)} />
          <select aria-label="Column" onChange={(e) => setLane((e.target as HTMLSelectElement).value)}>
            {LANES.map((l) => (<option key={l.key} value={l.key}>{l.label}</option>))}
          </select>
          <button type="button" class="btn" disabled={add.pending || !title.trim()} onClick={addCard}>Add card</button>
        </div>
      </div>
      <p class="board-error" role="alert">{add.error?.message || move.error?.message || feedback.error?.message || mark.error?.message || remove.error?.message}</p>
      <div class="board">
        <section class="lane lane-todo" aria-label="To do"
          onDragOver={(e) => e.preventDefault()} onDrop={() => dropOn("todo")}>
          <h2>To do <span class="count">{todoItems.length}</span></h2>
          <ul class="cards">
            {todoItems.map((c) => (
                <li key={c.id} class={"card mark-" + (c.mark || "none")} draggable={true} onDragStart={() => setDragId(c.id)}>
                  <p class="meta">
                    <span class="tag">{c.area}</span>
                    <span class={"tag who-" + c.who}>{c.who}</span>
                  </p>
                  <h3><a class={c.link ? "go" : "nolink"} href={c.link || "#"} target="_blank" rel="noopener">{c.title}</a></h3>
                  <p class="note">{c.note}</p>
                  <p class="fb">{c.feedback ? "Your note: " + c.feedback : ""}</p>
                  <div class="actions">
                    <select aria-label="Move to" onChange={(e) => move.mutate({ id: c.id, lane: (e.target as HTMLSelectElement).value })}>
                      <option value="todo" selected={c.lane === "todo"}>To do</option>
                      <option value="doing" selected={c.lane === "doing"}>Doing</option>
                      <option value="review" selected={c.lane === "review"}>Review</option>
                      <option value="done" selected={c.lane === "done"}>Done</option>
                    </select>
                    <button type="button" class={c.mark === "good" ? "mini good is-on" : "mini good"} onClick={() => toggleMark(c.id, c.mark, "good")}>Looks good</button>
                    <button type="button" class={c.mark === "change" ? "mini change is-on" : "mini change"} onClick={() => toggleMark(c.id, c.mark, "change")}>Needs changes</button>
                    <button type="button" class="mini" onClick={() => openCard(c.id, c.feedback)}>Note</button>
                  </div>
                  <div class={openId === c.id ? "editor is-open" : "editor"}>
                    <textarea rows={3} value={draft} placeholder="What should change? Claude reads this."
                      onInput={(e) => setDraft((e.target as HTMLTextAreaElement).value)}></textarea>
                    <div class="actions">
                      <button type="button" class="btn" onClick={() => saveNote(c.id)}>Save note</button>
                      <button type="button" class="mini danger" onClick={() => remove.mutate({ id: c.id })}>Delete card</button>
                    </div>
                  </div>
                </li>
            ))}
          </ul>
        </section>
        <section class="lane lane-doing" aria-label="Doing"
          onDragOver={(e) => e.preventDefault()} onDrop={() => dropOn("doing")}>
          <h2>Doing <span class="count">{doingItems.length}</span></h2>
          <ul class="cards">
            {doingItems.map((c) => (
                <li key={c.id} class={"card mark-" + (c.mark || "none")} draggable={true} onDragStart={() => setDragId(c.id)}>
                  <p class="meta">
                    <span class="tag">{c.area}</span>
                    <span class={"tag who-" + c.who}>{c.who}</span>
                  </p>
                  <h3><a class={c.link ? "go" : "nolink"} href={c.link || "#"} target="_blank" rel="noopener">{c.title}</a></h3>
                  <p class="note">{c.note}</p>
                  <p class="fb">{c.feedback ? "Your note: " + c.feedback : ""}</p>
                  <div class="actions">
                    <select aria-label="Move to" onChange={(e) => move.mutate({ id: c.id, lane: (e.target as HTMLSelectElement).value })}>
                      <option value="todo" selected={c.lane === "todo"}>To do</option>
                      <option value="doing" selected={c.lane === "doing"}>Doing</option>
                      <option value="review" selected={c.lane === "review"}>Review</option>
                      <option value="done" selected={c.lane === "done"}>Done</option>
                    </select>
                    <button type="button" class={c.mark === "good" ? "mini good is-on" : "mini good"} onClick={() => toggleMark(c.id, c.mark, "good")}>Looks good</button>
                    <button type="button" class={c.mark === "change" ? "mini change is-on" : "mini change"} onClick={() => toggleMark(c.id, c.mark, "change")}>Needs changes</button>
                    <button type="button" class="mini" onClick={() => openCard(c.id, c.feedback)}>Note</button>
                  </div>
                  <div class={openId === c.id ? "editor is-open" : "editor"}>
                    <textarea rows={3} value={draft} placeholder="What should change? Claude reads this."
                      onInput={(e) => setDraft((e.target as HTMLTextAreaElement).value)}></textarea>
                    <div class="actions">
                      <button type="button" class="btn" onClick={() => saveNote(c.id)}>Save note</button>
                      <button type="button" class="mini danger" onClick={() => remove.mutate({ id: c.id })}>Delete card</button>
                    </div>
                  </div>
                </li>
            ))}
          </ul>
        </section>
        <section class="lane lane-review" aria-label="Review"
          onDragOver={(e) => e.preventDefault()} onDrop={() => dropOn("review")}>
          <h2>Review <span class="count">{reviewItems.length}</span></h2>
          <ul class="cards">
            {reviewItems.map((c) => (
                <li key={c.id} class={"card mark-" + (c.mark || "none")} draggable={true} onDragStart={() => setDragId(c.id)}>
                  <p class="meta">
                    <span class="tag">{c.area}</span>
                    <span class={"tag who-" + c.who}>{c.who}</span>
                  </p>
                  <h3><a class={c.link ? "go" : "nolink"} href={c.link || "#"} target="_blank" rel="noopener">{c.title}</a></h3>
                  <p class="note">{c.note}</p>
                  <p class="fb">{c.feedback ? "Your note: " + c.feedback : ""}</p>
                  <div class="actions">
                    <select aria-label="Move to" onChange={(e) => move.mutate({ id: c.id, lane: (e.target as HTMLSelectElement).value })}>
                      <option value="todo" selected={c.lane === "todo"}>To do</option>
                      <option value="doing" selected={c.lane === "doing"}>Doing</option>
                      <option value="review" selected={c.lane === "review"}>Review</option>
                      <option value="done" selected={c.lane === "done"}>Done</option>
                    </select>
                    <button type="button" class={c.mark === "good" ? "mini good is-on" : "mini good"} onClick={() => toggleMark(c.id, c.mark, "good")}>Looks good</button>
                    <button type="button" class={c.mark === "change" ? "mini change is-on" : "mini change"} onClick={() => toggleMark(c.id, c.mark, "change")}>Needs changes</button>
                    <button type="button" class="mini" onClick={() => openCard(c.id, c.feedback)}>Note</button>
                  </div>
                  <div class={openId === c.id ? "editor is-open" : "editor"}>
                    <textarea rows={3} value={draft} placeholder="What should change? Claude reads this."
                      onInput={(e) => setDraft((e.target as HTMLTextAreaElement).value)}></textarea>
                    <div class="actions">
                      <button type="button" class="btn" onClick={() => saveNote(c.id)}>Save note</button>
                      <button type="button" class="mini danger" onClick={() => remove.mutate({ id: c.id })}>Delete card</button>
                    </div>
                  </div>
                </li>
            ))}
          </ul>
        </section>
        <section class="lane lane-done" aria-label="Done"
          onDragOver={(e) => e.preventDefault()} onDrop={() => dropOn("done")}>
          <h2>Done <span class="count">{doneItems.length}</span></h2>
          <ul class="cards">
            {doneItems.map((c) => (
                <li key={c.id} class={"card mark-" + (c.mark || "none")} draggable={true} onDragStart={() => setDragId(c.id)}>
                  <p class="meta">
                    <span class="tag">{c.area}</span>
                    <span class={"tag who-" + c.who}>{c.who}</span>
                  </p>
                  <h3><a class={c.link ? "go" : "nolink"} href={c.link || "#"} target="_blank" rel="noopener">{c.title}</a></h3>
                  <p class="note">{c.note}</p>
                  <p class="fb">{c.feedback ? "Your note: " + c.feedback : ""}</p>
                  <div class="actions">
                    <select aria-label="Move to" onChange={(e) => move.mutate({ id: c.id, lane: (e.target as HTMLSelectElement).value })}>
                      <option value="todo" selected={c.lane === "todo"}>To do</option>
                      <option value="doing" selected={c.lane === "doing"}>Doing</option>
                      <option value="review" selected={c.lane === "review"}>Review</option>
                      <option value="done" selected={c.lane === "done"}>Done</option>
                    </select>
                    <button type="button" class={c.mark === "good" ? "mini good is-on" : "mini good"} onClick={() => toggleMark(c.id, c.mark, "good")}>Looks good</button>
                    <button type="button" class={c.mark === "change" ? "mini change is-on" : "mini change"} onClick={() => toggleMark(c.id, c.mark, "change")}>Needs changes</button>
                    <button type="button" class="mini" onClick={() => openCard(c.id, c.feedback)}>Note</button>
                  </div>
                  <div class={openId === c.id ? "editor is-open" : "editor"}>
                    <textarea rows={3} value={draft} placeholder="What should change? Claude reads this."
                      onInput={(e) => setDraft((e.target as HTMLTextAreaElement).value)}></textarea>
                    <div class="actions">
                      <button type="button" class="btn" onClick={() => saveNote(c.id)}>Save note</button>
                      <button type="button" class="mini danger" onClick={() => remove.mutate({ id: c.id })}>Delete card</button>
                    </div>
                  </div>
                </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
