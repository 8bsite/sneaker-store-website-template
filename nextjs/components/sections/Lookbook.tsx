/** lookbook: five outfits with photo, name and three priced pieces, shown as a sideways rail (animation: scene:lookbook) */
export default function Lookbook() {
  return (
    <section id="lookbook" data-8b-section="lookbook">
      <div className="look__pin">
        <div className="look__track" data-8b-items=":scope > .look__card">
          <div className="look__intro">
            <h2 className="m-text-3" data-8b-motion="slab" data-8b-enter="90%" data-8b-items=":scope > .ln"><span className="ln">Five ways</span> <span className="ln">to wear</span> <span className="ln">October</span></h2>
            <p className="m-text">Shot on the morning commute, the night bus and a wet market Saturday. Every piece is on the rails now.</p>
          </div>
          <article className="look__card">
            <figure className="look__photo m-frame">
              <img src="https://images.unsplash.com/photo-1586231912972-d0970f9ce787?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c3RyZWV0d2VhciUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTEzMjE4MDB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A man in a black zip jacket and sunglasses leaning on a graffiti wall" width="700" height="1050" loading="lazy" />
            </figure>
            <h3 className="look__name">Commute</h3>
            <ul className="look__items m-text-2">
              <li>
                <span>Twill zip jacket</span>
                <span>€149</span>
              </li>
              <li>
                <span>Wide black chinos</span>
                <span>€95</span>
              </li>
              <li>
                <span>Concrete Low</span>
                <span>€145</span>
              </li>
            </ul>
          </article>
          <article className="look__card">
            <figure className="look__photo m-frame">
              <img src="https://images.unsplash.com/photo-1731589802956-b4693dae884b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8c3RyZWV0JTIwc3R5bGUlMjBmYXNoaW9uJTIwY2l0eXxlbnwxfDF8fHwxNzkxMzIxODAxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A man in a long dark green coat under station lights at night" width="700" height="1244" loading="lazy" />
            </figure>
            <h3 className="look__name">Night bus</h3>
            <ul className="look__items m-text-2">
              <li>
                <span>Wool car coat</span>
                <span>€239</span>
              </li>
              <li>
                <span>Red heavy tee</span>
                <span>€39</span>
              </li>
              <li>
                <span>Pleated trousers</span>
                <span>€110</span>
              </li>
            </ul>
          </article>
          <article className="look__card">
            <figure className="look__photo m-frame">
              <img src="https://images.unsplash.com/photo-1597621784730-4ad9816d71bc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHN0cmVldHdlYXIlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxMzIxODAwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A woman in a black blazer and jeans sitting on a bollard in the street" width="700" height="1050" loading="lazy" />
            </figure>
            <h3 className="look__name">Market Saturday</h3>
            <ul className="look__items m-text-2">
              <li>
                <span>Boxy blazer</span>
                <span>€169</span>
              </li>
              <li>
                <span>Straight jeans</span>
                <span>€99</span>
              </li>
              <li>
                <span>Leather loafers</span>
                <span>€135</span>
              </li>
            </ul>
          </article>
          <article className="look__card">
            <figure className="look__photo m-frame">
              <img src="https://images.unsplash.com/photo-1788200587577-bdf2a13fa521?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHN0cmVldCUyMHN0eWxlJTIwZmFzaGlvbiUyMGNpdHl8ZW58MXwxfHx8MTc5MTMyMTgwMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A woman in a cropped tee and wide jeans on a concrete block by the river" width="700" height="1048" loading="lazy" />
            </figure>
            <h3 className="look__name">Waterfront</h3>
            <ul className="look__items m-text-2">
              <li>
                <span>Cropped heavy tee</span>
                <span>€35</span>
              </li>
              <li>
                <span>Baggy light jeans</span>
                <span>€105</span>
              </li>
              <li>
                <span>Round sunglasses</span>
                <span>€65</span>
              </li>
            </ul>
          </article>
          <article className="look__card">
            <figure className="look__photo m-frame">
              <img src="https://images.unsplash.com/photo-1634921276069-c24ba5d6b35c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c3RyZWV0JTIwc3R5bGUlMjBmYXNoaW9uJTIwY2l0eXxlbnwxfDF8fHwxNzkxMzIxODAxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=610&q=60" alt="Two friends dressed head to toe in white walking past a stone facade" width="700" height="875" loading="lazy" />
            </figure>
            <h3 className="look__name">Sunday white</h3>
            <ul className="look__items m-text-2">
              <li>
                <span>Ribbed knit set</span>
                <span>€129</span>
              </li>
              <li>
                <span>Wide white trousers</span>
                <span>€115</span>
              </li>
              <li>
                <span>Chunky boots</span>
                <span>€189</span>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
