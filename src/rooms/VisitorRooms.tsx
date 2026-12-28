import { useState } from "react";

export function VisitorRoom({ roomId }: { roomId: string }) {
  if (roomId === "message-board") return <MessageBoard />;
  if (roomId === "little-lantern-cafe") return <Cafe />;
  if (roomId === "chatroom") return <Chatroom />;
  if (roomId === "reading-room") return <ReadingRoom />;
  return null;
}

function MessageBoard() {
  return <section className="visitor-room message-chamber">
    <p className="chapter">THE CORRESPONDENCE CHAMBER · VISITOR NOTES</p>
    <h1>The Message<br /><em>Board</em></h1>
    <p className="room-intro">A wall of little notes, recommendations, greetings, and thoughts left behind by the people who pass through the House.</p>
    <div className="message-wall">
      <div className="wall-frame"><span>✧</span><div className="wall-empty"><b>THE VISITORS' REGISTER</b><p>The old board's notes and replies will be carefully brought into this room after their records and attachments have been inventoried.</p><small>NO MESSAGES HAVE BEEN RESTORED YET</small></div><span>❦</span></div>
    </div>
    <p className="room-footnote">A NOTE LEFT HERE SHOULD FEEL LIKE FINDING A LETTER IN A BOOK.</p>
  </section>;
}

function Cafe() {
  return <section className="visitor-room cafe-room">
    <p className="chapter">A QUIET CORNER OF THE ESTATE</p>
    <h1>The Little Lantern<br /><em>Café</em></h1>
    <p className="room-intro">A warm room to pause in. Rain at the windows, a low fire, and something sweet waiting on the counter.</p>
    <div className="cafe-interior">
      <div className="cafe-window"><span>☾</span><small>THE GARDEN AFTER DUSK</small><i>✦ · ˚ · ✧ · ˚ · ✦</i></div>
      <div className="cafe-counter"><div className="lantern">✧</div><h2>THE LITTLE LANTERN</h2><p>TEA · COFFEE · CAKE · CONVERSATION</p><div className="cafe-menu"><span>CINNAMON TEA</span><span>HONEY LATTE</span><span>BLACKBERRY CAKE</span><span>A BOOK TO BORROW</span></div></div>
      <div className="cafe-note">Imaginary refreshments. A real place to take a breath.</div>
    </div>
    <p className="room-footnote">THE MESSAGE BOARD HAS ITS OWN ROOM NOW. THIS CAFÉ IS A PLACE TO GATHER.</p>
  </section>;
}

function Chatroom() {
  return <section className="visitor-room chatroom">
    <p className="chapter">THE COMMON ROOM · LIVE CONVERSATION</p>
    <h1>The Chatroom</h1>
    <p className="room-intro">A shared conversation space for visitors. Separate from the pinned notes of the Message Board and the quiet tables of the Café.</p>
    <div className="chat-hall">
      <aside className="chat-presence"><span className="chat-lamp" /><b>THE COMMON ROOM</b><small>VISITOR CONVERSATION</small><div className="chat-divider">✧ ━ ❦ ━ ✧</div><p>The room will reconnect to its live conversation history after the legacy chat records, moderation rules, and Realtime subscription are verified.</p></aside>
      <div className="chat-transcript"><div className="chat-transcript-head">THE CONVERSATION WINDOW <span>OFFLINE FOR RESTORATION</span></div><div className="chat-empty"><span>❧</span><h2>The room is quiet.</h2><p>Previous conversations have not been loaded into the new room yet. Nothing has been deleted or moved.</p></div><div className="chat-compose-locked">MESSAGES WILL RETURN AFTER THE CHAT CONNECTION IS VERIFIED</div></div>
    </div>
  </section>;
}

function ReadingRoom() {
  const [page, setPage] = useState(0);
  const pageCount = 6;
  const turn = (direction: -1 | 1) => {
    const step = window.matchMedia("(max-width: 620px)").matches ? 1 : 2;
    setPage((current) => Math.max(0, Math.min(pageCount - 1, current + direction * step)));
  };
  return <section className="visitor-room reading-room">
    <p className="chapter">THE LIBRARY WING · THE READING ROOM</p>
    <h1>The Reading Room</h1>
    <p className="room-intro">A quiet library chamber, with a volume waiting open beneath the reading lamps.</p>
    <div className="reading-architecture"><div className="bookcase bookcase-left">❦<span>THE<br/>ARCHIVE</span></div><div className="reading-lamp">✧</div><div className="open-volume">
      <div className="book-binding" />
      <div className="book-spread" key={page}>
        <article className="book-page page-left"><small>THE HOUSE COLLECTION</small><h2>{page === 0 ? "A volume awaits" : "The archive"}</h2><div className="page-flourish">❦</div><p>The original reading records and page contents will be restored here after the book archive has been fully inventoried.</p><span>{page + 1}</span></article>
        <article className="book-page page-right"><small>THE HOUSE COLLECTION</small><h2>{page >= 4 ? "The final leaf" : "A place for stories"}</h2><div className="page-flourish">✧</div><p>This new reading surface is being built to preserve the paired-page experience on larger screens and a single-page reading view on smaller screens.</p><span>{page + 2}</span></article>
      </div>
    </div><div className="bookcase bookcase-right">✧<span>VOLUMES<br/>TO COME</span></div></div>
    <div className="reader-controls"><button onClick={() => turn(-1)} disabled={page === 0}>← PREVIOUS</button><span>PAGE {page + 1} / {pageCount}</span><button onClick={() => turn(1)} disabled={page >= pageCount - (window.matchMedia("(max-width: 620px)").matches ? 1 : 2)}>NEXT →</button></div>
    <p className="room-footnote">PAGE-TURN MOTION AND THE MOBILE SINGLE-PAGE VIEW WILL BE REFINED DURING READING ROOM RESTORATION.</p>
  </section>;
}