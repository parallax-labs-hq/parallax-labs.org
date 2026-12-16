import { Board } from "../components/Board";
import "../board.css";

export const metadata = { title: "Review board · Parallax Labs" };

export default function Home() {
  return (
    <main class="wrap">
      <header class="top">
        <a class="brand" href="https://parallax-labs.org/">
          <svg viewBox="0 0 32 32" aria-hidden="true" width="26" height="26">
            <path d="M4 26 L16 6 L28 26" fill="none" stroke="#a78bfa" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="4" cy="26" r="3" fill="#22d3ee" />
            <circle cx="16" cy="6" r="3" fill="#a78bfa" />
            <circle cx="28" cy="26" r="3" fill="#f472d0" />
          </svg>
          <span>Parallax Labs</span>
        </a>
        <span class="draft">DRAFT</span>
      </header>
      <h1>Review board</h1>
      <p class="lede">Shared with Claude: drag a card or use its menu to move it, mark review cards, and leave a note on any card. Claude reads and updates the same board.</p>
      <Board />
    </main>
  );
}
