/** drop: first screen: headline of the product drop, a paragraph, a photo, a spec list and a reminder button (animation: scene:drop) */
export default function Drop() {
  return (
    <section id="drop" data-8b-section="drop">
      <div className="drop__head">
        <h1 className="m-text-3" id="drop-title" data-8b-motion="slab" data-8b-enter="90%" data-8b-items=":scope > .ln"><span className="ln">Drop 07:</span> <span className="ln">Concrete Low</span></h1>
        <p className="m-text">A low-top in recycled suede and ripstop on a stitched gum sole, made by a two-person workshop in Porto. Three hundred pairs, no restock.</p>
      </div>
      <div className="drop__body">
        <figure className="drop__photo m-frame">
          <img fetchPriority="high" src="https://images.unsplash.com/photo-1788029011405-b7e732ed6b44?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c3VlZGUlMjBzbmVha2VyJTIwY2xvc2UlMjB1cHxlbnwxfDB8fHwxNzkxMzIzMTM1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=780&q=60" alt="Brown suede sneakers with gum soles and mismatched laces on a brick pavement" width="1200" height="800" />
        </figure>
        <div className="drop__side">
          <dl className="drop__specs" data-8b-items=":scope > div">
            <div>
              <dt className="m-text-4">Release</dt>
              <dd className="m-text-2">Saturday 18 October, 10:00, in both stores and online</dd>
            </div>
            <div>
              <dt className="m-text-4">Price</dt>
              <dd className="drop__price">€145</dd>
            </div>
            <div>
              <dt className="m-text-4">Sizes</dt>
              <dd className="m-text-2">EU 38 to 47, true to size</dd>
            </div>
            <div>
              <dt className="m-text-4">Upper</dt>
              <dd className="m-text-2">Recycled suede with ripstop panels</dd>
            </div>
            <div>
              <dt className="m-text-4">Sole</dt>
              <dd className="m-text-2">Gum rubber, stitched, resoled free at our bench</dd>
            </div>
          </dl>
          <div className="drop__cta">
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Get a reminder</span>
            </a>
            <span className="m-badge" data-8b-motion="pop" data-8b-enter="90%">300 pairs</span>
          </div>
        </div>
      </div>
    </section>
  );
}
