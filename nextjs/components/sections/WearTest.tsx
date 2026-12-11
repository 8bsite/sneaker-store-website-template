/** wear-test: heading, paragraph, a tall photo and a wear-test table of five pieces */
export default function WearTest() {
  return (
    <section id="wear-test" data-8b-section="wear-test">
      <div className="wt__head">
        <h2 className="m-text-3" data-8b-motion="slab" data-8b-enter="90%" data-8b-items=":scope > .ln"><span className="ln">Worn on the city</span> <span className="ln">before it is sold</span></h2>
        <p className="m-text">Every new label sends us samples first. Our staff wear them to work, in the rain and on the bike for a month. What survives goes on the rail; what does not goes back to the maker with our notes.</p>
      </div>
      <figure className="wt__photo m-frame" data-8b-motion="open" data-8b-enter="90%">
        <img src="https://images.unsplash.com/photo-1521802307647-0093e93e2c46?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bWFuJTIwc2l0dGluZyUyMHN0YWlycyUyMGNpdHklMjBqYWNrZXR8ZW58MXwwfHx8MTc5MTMyMTg0M3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=900&q=60" alt="Looking up at a person in a denim jacket leaning on a railing between glass towers" width="900" height="600" loading="lazy" />
      </figure>
      <table className="wt__log m-text-2">
        <caption className="sr-only">Wear-test log for September 2026</caption>
        {" "}
        <thead>
          <tr>
            <th className="m-text-4" scope="col">Piece</th>
            <th className="m-text-4" scope="col">Worn for</th>
            <th className="m-text-4" scope="col">Through</th>
            <th className="m-text-4" scope="col">Verdict</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Cord overshirt<span>Grauwerk</span></td>
            <td>31 days</td>
            <td>Rain, two washes, the bike commute</td>
            <td>
              <span className="m-badge">Racked</span>
            </td>
          </tr>
          <tr>
            <td>Ripstop cargo trousers<span>Odd Mile</span></td>
            <td>28 days</td>
            <td>Knees and seams checked every week</td>
            <td>
              <span className="m-badge">Racked</span>
            </td>
          </tr>
          <tr>
            <td>Merino crew<span>Kanto</span></td>
            <td>30 days</td>
            <td>Pilled at the cuffs by week three</td>
            <td>Back to maker</td>
          </tr>
          <tr>
            <td>Waxed field jacket<span>Halde</span></td>
            <td>35 days</td>
            <td>Two storms, one torn pocket mended</td>
            <td>
              <span className="m-badge">Racked</span>
            </td>
          </tr>
          <tr>
            <td>Concrete Low<span>Sola Lab</span></td>
            <td>40 days</td>
            <td>212 km on foot, one resole</td>
            <td>
              <span className="m-badge">Racked</span>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
