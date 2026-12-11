import TopNav from '@/components/ui/TopNav';

/** navigation: fixed top bar: wordmark, three links (Shop, Repairs, Stores) and three icon links */
export default function Nav() {
  return (
    <TopNav>
      <a className="nav__logo" href="#drop">STRADE</a>
      {" "}
      <nav aria-label="Main">
        <ul className="nav__links">
          <li>
            <a className="m-link-2" href="#drop">Shop</a>
          </li>
          <li>
            <a className="m-link-2" href="#repair">Repairs</a>
          </li>
          <li>
            <a className="m-link-2" href="#stores">Stores</a>
          </li>
        </ul>
      </nav>
      <div className="nav__icons">
        <a className="m-icon" href="#lookbook" aria-label="Saved looks">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
          </svg>
        </a>
        {" "}
        <a className="m-icon" href="#drop" aria-label="Your bag">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 8h14l-1 12H6L5 8z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
        </a>
        {" "}
        <a className="m-icon" href="#club" aria-label="Members">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="8" r="3.5" />
            <path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" />
          </svg>
        </a>
      </div>
    </TopNav>
  );
}
