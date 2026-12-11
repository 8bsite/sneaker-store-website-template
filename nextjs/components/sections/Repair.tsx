import type { CSSProperties } from 'react';

/** repair: heading, paragraph and button, then three step cards with photos (animation: scene:repair) */
export default function Repair() {
  return (
    <section id="repair" data-8b-section="repair">
      <div className="rep__head">
        <h2 className="m-text-3" data-8b-motion="slab" data-8b-enter="90%" data-8b-items=":scope > .ln"><span className="ln">Repairs</span> <span className="ln">for life</span></h2>
        <div>
          <p className="m-text">Anything bought at STRADE is mended free at our bench for as long as you wear it. When you are done with it, we take it back, resell it and give you store credit.</p>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a repair</span>
          </a>
        </div>
      </div>
      <ol className="rep__cards" data-8b-items=":scope > li" data-8b-fixed="3">
        <li className="rep__card m-surface" style={{ '--repair-li-rep-card-rotate-from': "-8deg" } as CSSProperties}>
          <figure className="m-frame">
            <img src="https://images.unsplash.com/photo-1592115654397-9117a2d021c4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bWVuZGluZyUyMGRlbmltJTIwaGFuZHN8ZW58MXwwfHx8MTc5MTMyMTg4MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=700&q=60" alt="The selvedge edge of raw denim folded over a pale lining" width="800" height="533" loading="lazy" />
          </figure>
          <h3 className="rep__step">1. Bring it in</h3>
          <p className="m-text-2">Drop the piece at either store. We look at the damage together and give you a date.</p>
        </li>
        <li className="rep__card m-surface" style={{ '--repair-li-rep-card-rotate-from': "4deg" } as CSSProperties}>
          <figure className="m-frame">
            <img src="https://images.unsplash.com/photo-1634626857321-deb416dcdb00?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8bWVuZGluZyUyMGRlbmltJTIwaGFuZHN8ZW58MXwwfHx8MTc5MTMyMTg4MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=650&q=60" alt="Hands guiding a pair of jeans through a sewing machine" width="800" height="533" loading="lazy" />
          </figure>
          <h3 className="rep__step">2. We mend it</h3>
          <p className="m-text-2">Seams, zips, holes and soles. Most repairs are ready within a week.</p>
        </li>
        <li className="rep__card m-surface" style={{ '--repair-li-rep-card-rotate-from': "9deg" } as CSSProperties}>
          <figure className="m-frame">
            <img src="https://images.unsplash.com/photo-1550967155-97a1ebf16bd2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHN0cmVldCUyMHN0eWxlJTIwZmFzaGlvbiUyMGNpdHl8ZW58MXwxfHx8MTc5MTMyMTgwMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=590&q=60" alt="A man in a denim jacket and red hoodie standing by palm trees" width="800" height="1200" loading="lazy" />
          </figure>
          <h3 className="rep__step">3. Wear or trade</h3>
          <p className="m-text-2">Collect it mended, or trade it in for credit; we clean it and put it back on the rail.</p>
        </li>
      </ol>
    </section>
  );
}
