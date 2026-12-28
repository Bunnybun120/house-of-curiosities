import { useState } from "react";
import type { Room } from "../rooms";

type Props = { room: Room };

const volumes = [
  { title: "The Natural History Cabinet", author: "Collected observations", shelf: "NATURAL HISTORY", mark: "I" },
  { title: "Letters from the Conservatory", author: "Correspondence & fragments", shelf: "CORRESPONDENCE", mark: "II" },
  { title: "A Field Guide to Small Wonders", author: "Illustrated reference", shelf: "REFERENCE", mark: "III" },
  { title: "The Keeper's Commonplace Book", author: "Personal collection", shelf: "PERSONAL PAPERS", mark: "IV" },
];

export function SignatureRoom({ room }: Props) {
  if (room.private) return <PrivateThreshold room={room} />;
  if (room.id === "book-archive" || room.id === "infinite-archive") return <BookArchive room={room} />;
  if (room.id === "memory-cabinet") return <MemoryCabinet room={room} />;
  if (room.id === "chronicle" || room.id === "keepers-blog" || room.id === "update-ledger") return <ChronicleRoom room={room} />;
  return <RoomGallery room={room} />;
}

function RoomHeading({ room, eyebrow }: { room: Room; eyebrow: string }) {
  return <header className="signature-heading">
    <p className="chapter">{eyebrow}</p>
    <div className="signature-rule"><span>✧</span></div>
    <h1>{room.name}</h1>
    <p className="room-intro">{room.description}</p>
  </header>;
}

function BookArchive({ room }: Props) {
  const [selected, setSelected] = useState(0);
  const volume = volumes[selected];
  return <section className="signature-room archive-room">
    <RoomHeading room={room} eyebrow="THE LIBRARY WING · THE COLLECTIONS DEPARTMENT" />
    <div className="archive-reading-table">
      <div className="archive-shelf-wall">
        <div className="shelf-label"><span>THE HOUSE CATALOGUE</span><span>EST. MMXXVI</span></div>
        <div className="archive-shelves">
          {volumes.map((item, index) => <button key={item.mark} className={selected === index ? "archive-volume selected" : "archive-volume"} onClick={() => setSelected(index)} aria-pressed={selected === index}>
            <span className="volume-mark">{item.mark}</span><strong>{item.title}</strong><small>{item.shelf}</small>
          </button>)}
        </div>
        <div className="shelf-caption">A SMALL PORTION OF THE HOUSE'S GROWING COLLECTION</div>
      </div>
      <aside className="archive-catalogue">
        <p className="catalogue-overline">CURRENTLY CONSULTING</p>
        <span className="catalogue-number">VOL. 0{selected + 1}</span>
        <div className="catalogue-book"><span>{volume.mark}</span><b>{volume.title}</b><small>{volume.shelf}</small></div>
        <h2>{volume.title}</h2>
        <p>{volume.author}</p>
        <div className="catalogue-rule" />
        <p className="catalogue-note">This is a visual catalogue specimen. Existing archive entries, covers, and page records will be reconnected after the legacy collection has been audited.</p>
        <span className="catalogue-status">COLLECTION RECORD · PREVIEW</span>
      </aside>
    </div>
    <p className="room-footnote">EVERY VOLUME HAS A HISTORY. EVERY HISTORY DESERVES A PLACE.</p>
  </section>;
}

function MemoryCabinet({ room }: Props) {
  return <section className="signature-room memory-room">
    <RoomHeading room={room} eyebrow="THE PERSONAL WING · KEEPSAKES & REMEMBRANCE" />
    <div className="memory-cabinet">
      <div className="cabinet-top"><span>❦</span><small>OBJECTS WORTH KEEPING</small><span>❦</span></div>
      <div className="cabinet-grid">
        <article className="keepsake keepsake-letter"><span className="keepsake-icon">✉</span><h2>Letters & Words</h2><p>Messages, notes, and words that deserve to be kept.</p><small>THE CORRESPONDENCE DRAWER</small></article>
        <article className="keepsake keepsake-photo"><span className="keepsake-icon">⌑</span><h2>Photographs</h2><p>Little windows into moments that mattered.</p><small>THE PICTURE GALLERY</small></article>
        <article className="keepsake keepsake-object"><span className="keepsake-icon">✧</span><h2>Small Treasures</h2><p>Objects, details, and curiosities with a story.</p><small>THE OBJECT CABINET</small></article>
      </div>
      <div className="cabinet-bottom">THE MEMORY CABINET <span>✦</span> A PERSONAL COLLECTION</div>
    </div>
    <p className="room-footnote">A PLACE FOR THE THINGS THAT SHOULD NOT BE LOST TO TIME.</p>
  </section>;
}

function ChronicleRoom({ room }: Props) {
  return <section className="signature-room chronicle-room">
    <RoomHeading room={room} eyebrow="THE CENTRAL HOUSE · RECORDS & ANNOUNCEMENTS" />
    <div className="chronicle-gallery">
      <article className="chronicle-feature">
        <span className="chronicle-seal">§</span>
        <p className="catalogue-overline">FROM THE HOUSE DESK</p>
        <h2>A living record<br /><em>of the estate.</em></h2>
        <p>Announcements, entries, and notes from the ongoing life of the House will be gathered here.</p>
        <span className="catalogue-status">EDITORIAL DISPLAY · PREVIEW</span>
      </article>
      <div className="chronicle-side">
        <article><small>THE HOUSE RECORD</small><b>Announcements</b><p>Notices and important happenings.</p></article>
        <article><small>THE KEEPER'S JOURNAL</small><b>Recent writings</b><p>Entries from the person tending the collection.</p></article>
        <article><small>THE RESTORATION LEDGER</small><b>Development history</b><p>A record of changes made to the estate.</p></article>
      </div>
    </div>
  </section>;
}

function RoomGallery({ room }: Props) {
  return <section className="signature-room">
    <RoomHeading room={room} eyebrow={room.wing.toUpperCase()} />
    <div className="room-gallery-placeholder">
      <div className="gallery-arch"><span>{room.symbol}</span><b>{room.name}</b><small>THE COLLECTION IS BEING PREPARED</small></div>
      <p>Its room architecture and original collection will be developed as part of the estate restoration.</p>
    </div>
  </section>;
}

function PrivateThreshold({ room }: Props) {
  return <section className="signature-room private-threshold">
    <RoomHeading room={room} eyebrow="THE KEEPER'S PRIVATE QUARTERS" />
    <div className="private-door"><span>⌑</span><h2>A private room.</h2><p>This destination will remain closed until the House's existing authentication and Keeper authorization have been securely reconnected.</p><small>ACCESS CONTROL NOT YET CONNECTED</small></div>
  </section>;
}
