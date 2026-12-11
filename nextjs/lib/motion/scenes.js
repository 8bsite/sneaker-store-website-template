// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:drop
  motionKit.scene("drop", () => {
    const desk = matchMedia("(min-width: 900px)").matches;
    const frame = document.querySelector("#drop .drop__photo"), source = frame.querySelector("img");
    const cols = desk ? 4 : 3, rows = 3, spread = desk ? 1 : .55, count = cols * rows;
    const radius = getComputedStyle(frame).borderTopLeftRadius;
    const layer = document.createElement("div");
    layer.className = "drop__tiles";
    layer.setAttribute("aria-hidden", "true");
    const middle = (count - 1) / 2, nearest = count % 2 ? 0 : .5, furthest = middle;
    const tiles = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const tile = document.createElement("div"), i = tiles.length;
        tile.className = "drop__tile";
        motionKit.set(tile, {
          left: c * 100 / cols + "%", top: r * 100 / rows + "%", width: 100 / cols + "%", height: 100 / rows + "%",
          "--drop-x": (((c * 7 + r * 3) % 5 - 2) * 55 + (c - (cols - 1) / 2) * 45) * spread + "%",
          "--drop-y": (((c * 3 + r * 5) % 5 - 2) * 50 + (r - 1) * 60) * spread + "%",
          "--drop-turn": ((c + r * 2) % 5 - 2) * 5 + "deg",
          "--drop-delay": (Math.abs(i - middle) - nearest) / (furthest - nearest) * .025 * (count - 1) + "s"
        });
        if (r === 0 && c === 0) tile.style.borderTopLeftRadius = radius;
        if (r === 0 && c === cols - 1) tile.style.borderTopRightRadius = radius;
        if (r === rows - 1 && c === 0) tile.style.borderBottomLeftRadius = radius;
        if (r === rows - 1 && c === cols - 1) tile.style.borderBottomRightRadius = radius;
        const copy = document.createElement("img");
        copy.alt = "";
        copy.decoding = "async";
        copy.src = source.currentSrc || source.src;
        motionKit.set(copy, { width: cols * 100 + "%", height: rows * 100 + "%", left: -c * 100 + "%", top: -r * 100 + "%" });
        tile.append(copy);
        layer.append(tile);
        tiles.push(tile);
      }
    }
    frame.append(layer);
    frame.setAttribute("data-tiled", "");
    tiles.at(-1).addEventListener("animationend", () => frame.setAttribute("data-set", ""));
  });

  // scene-script:lookbook
  motionKit.scene("lookbook", () => {
    { const stage = document.querySelector("#lookbook .look__pin"), room = document.createElement('div'), space = document.createElement('div'); room.className = "look-pin-room"; space.className = "look-pin-room-space"; space.setAttribute('aria-hidden', 'true'); stage.before(room); room.append(stage, space); }
    const section = document.getElementById("lookbook"), pin = section.querySelector(".look__pin"), track = section.querySelector(".look__track");
    motionKit.measure(() => motionKit.set(section, { "--lookbook-d": Math.max(0, track.scrollWidth - pin.clientWidth) + "px" }));
  });

  // scene-script:repair
  motionKit.scene("repair", () => {
    const cards = [...document.querySelector("#repair .rep__cards").children];
    motionKit.measure(() => {
      const desk = matchMedia("(min-width: 900px)").matches;
      const anchor = desk ? cards[Math.floor(cards.length / 2)] : cards[0];
      cards.forEach((card, i) => motionKit.set(card, {
        "--repair-x": (desk ? (anchor.offsetLeft - card.offsetLeft) * .9 : i % 2 ? 12 : -12) + "px",
        "--repair-y": (desk ? Math.abs(i - 1) * 16 : (anchor.offsetTop - card.offsetTop) * .9) + "px"
      }));
    });
  });

  // scene-script:club
  motionKit.scene("club", () => {
    const lanes = [...document.querySelectorAll("#club .club__lane")];
    motionKit.measure(() => lanes.forEach(lane => motionKit.set(lane, { "--club-lane": lane.clientWidth + "px" })));
  });

  // scene-script:contact
  motionKit.scene("contact", () => {
    const heading = document.querySelector("#contact .contact__mark");
    const words = [...heading.querySelectorAll(".cm__word")];
    heading.setAttribute("aria-label", heading.textContent.replace(/\s+/g, " ").trim());
    const letters = [];
    words.forEach(word => {
      const text = word.textContent;
      word.textContent = "";
      [...text].forEach(character => {
        const letter = document.createElement("span");
        letter.className = "cm__letter";
        letter.setAttribute("aria-hidden", "true");
        letter.textContent = character;
        word.append(letter);
        letters.push(letter);
      });
    });
    letters.forEach((letter, i) => motionKit.set(letter, { "--i": i, "--n": letters.length }));
  });
}
