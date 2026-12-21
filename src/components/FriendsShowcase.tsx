import { useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const pairs = [['Neel', 'Pihu'], ['Leela', 'Iqbal'], ['Ayaan', 'Aditi']];
const guides = [
  ['Duel a friend', 'Open Friends and share your 12-character friend code. Your friend taps Add friend and enters it. Accept the request, then tap Challenge for a private 1v1. Your rating stays put.'],
  ['Host a cup', 'Open Friends → Rooms. Pick 4 or 8 players and tap Create tournament. Share the room code with your group. Win each knockout match to reach the final.'],
  ['Join a room', 'Get the 8-character room code from the host. Go to Friends → Rooms, enter the code and tap Join. When your match is ready, tap Play and choose your pen.'],
];

export function FriendsShowcase() {
  const [pair, setPair] = useState(0);
  const [guide, setGuide] = useState(0);
  return (
    <section id="friends" aria-labelledby="friends-title" className="game-section textile-section friends-feature">
      <div className="site-editorial-width grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="friends-kicker">Play with friends · Online</p>
          <h2 id="friends-title" className="editorial-heading mt-3">Who rules the back bench?</h2>
          <div className="friends-choices" role="group" aria-label="How to play with friends">
            {guides.map(([label], i) => <button key={label} type="button" aria-pressed={i === guide}
              onClick={() => setGuide(i)}>{label}</button>)}
          </div>
          <p className="mt-4 min-h-[7.5em] max-w-[48ch] leading-relaxed text-[var(--site-muted)]" aria-live="polite">{guides[guide][1]}</p>
          <Link className="inline-flex min-h-11 items-center gap-2 font-bold text-[var(--site-accent)] hover:underline" to="/download#apk" data-download-spark>
            Get the game for Android <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="duel-print">
          <div className="duel-pair" aria-live="polite">
            {pairs[pair].map(name => <figure key={name}>
              <img src={'/media/portraits/' + name.toLowerCase() + '.webp'} loading="lazy" alt="" width="400" height="400" />
              <figcaption>{name}</figcaption>
            </figure>)}
            <span aria-hidden="true">VS</span>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <button type="button" aria-label="Previous pair" onClick={() => setPair((pair + pairs.length - 1) % pairs.length)}><ChevronLeft /></button>
            <span className="friends-kicker">Character preview · 0{pair + 1} / 03</span>
            <button type="button" aria-label="Next pair" onClick={() => setPair((pair + 1) % pairs.length)}><ChevronRight /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
