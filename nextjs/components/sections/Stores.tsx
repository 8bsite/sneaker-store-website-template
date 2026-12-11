/** stores: two store cards with photo, address, opening hours table and a directions link */
export default function Stores() {
  return (
    <section id="stores" data-8b-section="stores">
      <h2 className="m-text-3" data-8b-motion="slab" data-8b-enter="90%" data-8b-items=":scope > .ln"><span className="ln">Two stores,</span> <span className="ln">one repair bench</span></h2>
      <div className="st__list" data-8b-items=":scope > article">
        <article className="st__store">
          <figure className="st__photo m-frame" data-8b-motion="open" data-8b-enter="90%">
            <img src="https://images.unsplash.com/photo-1766934587163-186d20bf3d40?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2xvdGhpbmclMjBzdG9yZSUyMGludGVyaW9yJTIwcmFja3xlbnwxfDB8fHwxNzkxMzIxODgxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=740&q=60" alt="Racks of clothes in a dim store with tall windows onto the street" width="1000" height="667" loading="lazy" />
          </figure>
          <div className="st__info">
            <h3 className="st__name">Kade <span className="m-badge" data-8b-motion="pop" data-8b-enter="90%">Repair bench</span></h3>
            <p className="m-text">Example Street 1, 3000 AA Rotterdam. The flagship by the harbour, with the repair bench and the run club's bag drop.</p>
            <table className="st__hours m-text-2">
              <caption className="sr-only">Opening hours of Kade</caption>
              <tbody>
                <tr>
                  <th scope="row">Monday to Wednesday</th>
                  <td>10:00–19:00</td>
                </tr>
                <tr>
                  <th scope="row">Thursday</th>
                  <td>10:00–21:00</td>
                </tr>
                <tr>
                  <th scope="row">Friday and Saturday</th>
                  <td>10:00–19:00</td>
                </tr>
                <tr>
                  <th scope="row">Sunday</th>
                  <td>12:00–17:00</td>
                </tr>
              </tbody>
            </table>
            {" "}
            <a data-8b-placeholder="map" className="m-link" href="https://maps.google.com/?q=Rotterdam">
              <span className="m-link__label">Directions</span>
              <span className="m-link__arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
        <article className="st__store">
          <figure className="st__photo m-frame" data-8b-motion="open" data-8b-enter="90%">
            <img src="https://images.unsplash.com/photo-1761682719763-a35758bbe4a7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y2xvdGhpbmclMjBzdG9yZSUyMGludGVyaW9yJTIwcmFja3xlbnwxfDB8fHwxNzkxMzIxODgxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=740&q=60" alt="Clothes hanging on rails above a blue floor in a bright store" width="1000" height="667" loading="lazy" />
          </figure>
          <div className="st__info">
            <h3 className="st__name">Binnenweg <span className="m-badge" data-8b-motion="pop" data-8b-enter="90%">Late Thursdays</span></h3>
            <p className="m-text">Example Street 2, 3000 AA Rotterdam. The smaller shop for sneakers, caps and the newest drop.</p>
            <table className="st__hours m-text-2">
              <caption className="sr-only">Opening hours of Binnenweg</caption>
              <tbody>
                <tr>
                  <th scope="row">Monday to Wednesday</th>
                  <td>11:00–19:00</td>
                </tr>
                <tr>
                  <th scope="row">Thursday</th>
                  <td>11:00–22:00</td>
                </tr>
                <tr>
                  <th scope="row">Friday and Saturday</th>
                  <td>10:00–19:00</td>
                </tr>
                <tr>
                  <th scope="row">Sunday</th>
                  <td>Closed</td>
                </tr>
              </tbody>
            </table>
            {" "}
            <a data-8b-placeholder="map" className="m-link" href="https://maps.google.com/?q=Rotterdam">
              <span className="m-link__label">Directions</span>
              <span className="m-link__arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
