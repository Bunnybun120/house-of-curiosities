import { useState } from "react";
import { rooms, wings, type Room } from "./rooms";
import { VisitorRoom } from "./rooms/VisitorRooms";
import { SignatureRoom } from "./rooms/SignatureRooms";

type Theme = "candlelight" | "daylight" | "twilight" | "observatory";
const themes: Theme[] = ["candlelight", "daylight", "twilight", "observatory"];

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("hocc.theme");
    return themes.includes(saved as Theme) ? saved as Theme : "candlelight";
  });
  const [entered, setEntered] = useState(false);
  const [opening, setOpening] = useState(false);
  const [activeRoom, setActiveRoom] = useState("directory");
  const [directoryOpen, setDirectoryOpen] = useState(true);
  const room = rooms.find((item) => item.id === activeRoom) ?? rooms[1];

  function enterHouse() {
    if (opening) return;
    setOpening(true);
    window.setTimeout(() => { setEntered(true); setActiveRoom("directory"); setOpening(false); }, 820);
  }

  function chooseTheme(next: Theme) {
    setTheme(next);
    localStorage.setItem("hocc.theme", next);
  }

  return <div className={"estate theme-" + theme + (opening ? " opening" : "")}>
    {!entered ? <main className="threshold">
      <section className="threshold-copy">
        <p className="eyebrow">A PRIVATE MUSEUM · AN OPEN-ENDED ESTATE</p>
        <div className="flourish">✧ ━━━━━ ❦ ━━━━━ ✧</div>
        <h1>The House of<br />Collected Curiosities</h1>
        <p className="intro">An estate of endless curiosities. A place for stories, memories, collections, and the little things worth keeping.</p>
        <p className="micro">THE HOUSE IS OPEN TO THE CURIOUS</p>
        <ThemePicker value={theme} onChange={chooseTheme} />
      </section>
      <section className="portal" aria-label="The great entrance">
        <div className="portal-glow" />
        <div className="arch arch-outer"><div className="arch arch-inner">
          <div className="light-beyond" />
          <div className="doors">
            <div className="door"><b>❦</b><i /><i /><span>◈</span></div>
            <div className="door"><b>❦</b><i /><i /><span>◈</span></div>
          </div>
        </div></div>
        <div className="plaque">H · O · C · C</div>
        <button className="enter" onClick={enterHouse} disabled={opening}>OPEN THE HOUSE <span>✧</span></button>
      </section>
      <p className="threshold-note">PLEASE MIND THE DUST. SOME OF IT IS HISTORICAL.</p>
    </main> : <>
      <header className="topbar">
        <button className="brand" onClick={() => setActiveRoom("directory")}><span>❦</span><small>THE ESTATE OF<strong>Collected Curiosities</strong></small></button>
        <div className="top-actions"><span className="open-label">● THE HOUSE IS OPEN</span><ThemePicker value={theme} onChange={chooseTheme} compact /><button className="leave" onClick={() => setEntered(false)}>EXIT</button></div>
      </header>
      <div className="interior">
        <aside className={directoryOpen ? "directory" : "directory collapsed"}>
          <div className="directory-head"><div><small>THE HOUSE DIRECTORY</small><h2>Find a Room</h2></div><button className="toggle" onClick={() => setDirectoryOpen(!directoryOpen)} aria-label="Toggle directory">{directoryOpen ? "‹" : "›"}</button></div>
          {directoryOpen && <nav aria-label="House rooms">{wings.filter((wing) => wing !== "The Keeper’s Private Quarters" && wing !== "House Services").map((wing) => <section className="wing" key={wing}><h3>{wing}</h3>{rooms.filter((item) => item.wing === wing).map((item) => <RoomButton key={item.id} room={item} active={activeRoom === item.id} onClick={() => setActiveRoom(item.id)} />)}</section>)}</nav>}
          <p className="rail-note">A HOUSE OF MANY DOORS<br /><em>Take your time. There is no correct order.</em></p>
        </aside>
        <main className="room-stage">
          <div className="room-kicker"><span>THE HOUSE OF COLLECTED CURIOSITIES</span><span>{room.wing.toUpperCase()}</span></div>
          {activeRoom === "directory" ? <Directory onOpen={setActiveRoom} /> : ["message-board", "little-lantern-cafe", "chatroom", "reading-room"].includes(activeRoom) ? <VisitorRoom roomId={activeRoom} /> : <SignatureRoom room={room} />}
        </main>
      </div>
      <footer className="footer"><span>ESTABLISHED IN PERPETUITY</span><span>✧ A LIVING ARCHIVE ✧</span><span>THE COLLECTOR'S ESTATE</span></footer>
    </>}
  </div>;
}

function ThemePicker({ value, onChange, compact = false }: { value: Theme; onChange: (theme: Theme) => void; compact?: boolean }) {
  return <div className={compact ? "theme-picker compact" : "theme-picker"}>{!compact && <span>CHOOSE THE HOUSE LIGHT</span>}{themes.map((theme) => <button key={theme} className={"swatch " + theme + (value === theme ? " selected" : "")} title={theme} aria-label={theme} aria-pressed={value === theme} onClick={() => onChange(theme)}>{theme === "candlelight" ? "✧" : theme === "daylight" ? "❀" : theme === "twilight" ? "☾" : "✦"}</button>)}</div>;
}

function RoomButton({ room, active, onClick }: { room: Room; active: boolean; onClick: () => void }) {
  return <button className={active ? "room-link active" : "room-link"} onClick={onClick}><span>{room.symbol}</span><label>{room.name}</label>{room.private && <small>⌑</small>}</button>;
}

function Directory({ onOpen }: { onOpen: (id: string) => void }) {
  return <div className="directory-welcome">
    <div className="welcome-title"><p className="chapter">THE GRAND DIRECTORY · A GUIDE TO THE ESTATE</p><h1>Every curiosity<br /><em>has its place.</em></h1><p className="room-intro">Beyond the entrance lie libraries, galleries, private collections, correspondence rooms, and quieter corners. Choose a wing to begin wandering.</p></div>
    <div className="engraving">❦ <i /> ✧ <i /> ❦</div>
    {wings.filter((wing) => wing !== "The Keeper’s Private Quarters" && wing !== "House Services").map((wing, index) => <section className="wing-entry" key={wing}><span className="wing-number">{String(index + 1).padStart(2, "0")}</span><div><h2>{wing}</h2><p>A collection of rooms to explore</p><div className="door-list">{rooms.filter((item) => item.wing === wing && !item.system && item.id !== "entrance").map((item) => <button key={item.id} onClick={() => onOpen(item.id)}><span>{item.symbol}</span>{item.name}<b>↗</b></button>)}</div></div></section>)}
    <p className="bottom-note">✧ Some doors are being carefully restored before they open again. ✧</p>
  </div>;
}

function RoomIntroduction({ room }: { room: Room }) {
  return <section className="room-content"><p className="chapter">{room.wing.toUpperCase()} · {room.private ? "PRIVATE QUARTERS" : "THE COLLECTION"}</p><div className="insignia">{room.symbol}</div><h1>{room.name}</h1><p className="room-intro">{room.description}</p><div className="ornament">✧ ━━━━━ ❦ ━━━━━ ✧</div><p className="restoration-note">{room.private ? "This is a Keeper-only destination. Its access controls and private workspaces will be connected after the existing permissions and data model have been audited." : "This room is part of the new architectural plan. Its existing records and interactions will be restored into a new room design after the source inventory is complete."}</p><small className="micro">THE ARCHITECTURAL REBUILD · FOUNDATION PHASE</small></section>;
}