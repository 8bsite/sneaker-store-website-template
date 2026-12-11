/** faq: five questions and answers in native <details> elements */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <h2 className="m-text-3" data-8b-motion="slab" data-8b-enter="90%" data-8b-items=":scope > .ln"><span className="ln">Before</span> <span className="ln">you ask</span></h2>
      <div className="faq__list" data-8b-items=":scope > details">
        <details>
          <summary>How fast do you ship?</summary>
          <p className="m-text">Orders placed before 15:00 leave the Kade store the same day. Delivery in the Netherlands takes one to two working days, the rest of the EU three to five.</p>
        </details>
        <details>
          <summary>Can I return something?</summary>
          <p className="m-text">Within 30 days, unworn and with tags. Returns are free in either store; by post we send you a prepaid label.</p>
        </details>
        <details>
          <summary>How do your sizes run?</summary>
          <p className="m-text">Every piece lists the maker's measurements next to ours. In store we can measure something you already own and match it.</p>
        </details>
        <details>
          <summary>What does the free repair cover?</summary>
          <p className="m-text">Seams, zips, buttons, holes and resoles on anything bought at STRADE, for as long as you own it. Cuts and burns are quoted first.</p>
        </details>
        <details>
          <summary>How do I get the Concrete Low?</summary>
          <p className="m-text">Half the pairs are held for the stores and half go online at 10:00 on release day. Set a reminder and we email you ten minutes before.</p>
        </details>
      </div>
    </section>
  );
}
