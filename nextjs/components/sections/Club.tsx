import type { CSSProperties } from 'react';

/** club: run club panel: heading, paragraph, button, a night photo and three pace lanes (animation: scene:club) */
export default function Club() {
  return (
    <section id="club" data-8b-section="club">
      <div className="club__panel">
        <div className="club__head">
          <h2 className="m-text-3" data-8b-motion="slab" data-8b-enter="90%" data-8b-items=":scope > .ln"><span className="ln">Saturday</span> <span className="ln">run club</span></h2>
          <p className="m-text">Every Saturday at 07:30 from the Kade store. Three pace groups, a bag drop and coffee at the bench after. Free, no sign-up, any shoes.</p>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Join a run</span>
          </a>
        </div>
        <figure className="club__photo m-frame">
          <img src="https://images.unsplash.com/photo-1720799533866-1aa6a60fb031?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bmlnaHQlMjBydW4lMjBjaXR5JTIwZ3JvdXB8ZW58MXwwfHx8MTc5MTMyMTg4Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=530&q=60" alt="A group of runners on a city street at night under orange lights" width="1000" height="563" loading="lazy" />
        </figure>
        <ol className="club__lanes" data-8b-items=":scope > li">
          <li className="club__lane" style={{ '--club-share': "0.9" } as CSSProperties}>
            <p className="club__run">
              <span className="club__pace">4:45/km</span>
              <span>Harbour loop, 10 km</span>
              <span className="club__group">Fast group</span>
            </p>
          </li>
          <li className="club__lane" style={{ '--club-share': "0.6" } as CSSProperties}>
            <p className="club__run">
              <span className="club__pace">5:45/km</span>
              <span>Bridges, 8 km</span>
              <span className="club__group">Steady group</span>
            </p>
          </li>
          <li className="club__lane" style={{ '--club-share': "0.32" } as CSSProperties}>
            <p className="club__run">
              <span className="club__pace">Walk</span>
              <span>Market and back, 4 km</span>
              <span className="club__group">Easy group</span>
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}
