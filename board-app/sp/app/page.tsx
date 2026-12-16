import { redirect } from "spacepress/app";

// The board itself is plain HTML and JavaScript in public/board.html.
export default function Home() {
  redirect("/board.html");
  return <main><a href="/board.html">Open the review board</a></main>;
}
