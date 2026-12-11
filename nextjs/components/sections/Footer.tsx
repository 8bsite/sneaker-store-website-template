/** footer: logo, six links, the two store addresses and a small print line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="foot__top">
        <a className="foot__logo" href="#drop">STRADE</a>
        {" "}
        <nav aria-label="Footer">
          <ul>
            <li>
              <a className="m-link-2" href="#drop">The drop</a>
            </li>
            <li>
              <a className="m-link-2" href="#lookbook">Lookbook</a>
            </li>
            <li>
              <a className="m-link-2" href="#repair">Repairs</a>
            </li>
            <li>
              <a className="m-link-2" href="#club">Run club</a>
            </li>
            <li>
              <a className="m-link-2" href="#faq">Questions</a>
            </li>
            <li>
              <a className="m-link-2" href="#contact">Contact</a>
            </li>
          </ul>
        </nav>
        <div className="foot__visit m-text-2">
          <p><strong>Kade</strong>Example Street 1, Rotterdam</p>
          <p><strong>Binnenweg</strong>Example Street 2, Rotterdam</p>
        </div>
      </div>
      <p className="foot__small m-text-2">© 2026 STRADE, Rotterdam · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a>. Prices include VAT.</p>
    </footer>
  );
}
