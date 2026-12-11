(() => {
  const map = document.getElementById("karakter-baglantilari");
  const stage = map.querySelector(".relationship-stage");
  const canvas = document.getElementById("relationship-canvas");
  const nodeLayer = stage.querySelector(".relationship-nodes");
  const resultHeading = document.getElementById("relationship-result-heading");
  const resultFilter = document.getElementById("relationship-records-filter");
  const clear = document.getElementById("relationship-clear");
  const list = document.getElementById("relationship-items");
  const archive = document.getElementById("record-archive");
  const zoomIn = document.getElementById("relationship-zoom-in");
  const zoomOut = document.getElementById("relationship-zoom-out");
  const fit = document.getElementById("relationship-fit");
  const pan = document.getElementById("relationship-pan");
  const hint = document.getElementById("relationship-hint");
  const people = new Map(ejderRelationshipPeople.map(person => [person.id, person]));
  const kinds = {
    family: {label: "Aile", color: "--chart-2"},
    claim: {label: "İddia", color: "--relationship-violet"},
    social: {label: "Sosyal bağ", color: "--chart-1"},
    authority: {label: "Görev ve yetki", color: "--chart-3"},
    faith: {label: "İnanç bağı", color: "--relationship-violet"},
    magic: {label: "Büyülü bağ", color: "--relationship-magic"},
  };
  const kindOrder = Object.keys(kinds);
  const orderedRelations = [...ejderRelationshipRecords].sort((a, b) => kindOrder.indexOf(a.kind) - kindOrder.indexOf(b.kind));
  const positions = {
    akmer:              {narrow: [.48, .36], wide: [.25, .45]},
    ito:                {narrow: [.49, .24], wide: [.46, .40]},
    kalender:           {narrow: [.44, .48], wide: [.46, .61]},
    rori:               {narrow: [.83, .48], wide: [.64, .52]},
    adnan:              {narrow: [.02, .60], wide: [.04, .81]},
    "akmer-father":     {narrow: [.01, .24], wide: [.10, .26]},
    ammon:              {narrow: [.02, .12], wide: [.37, .10]},
    "arif-bey":         {narrow: [.98, .01], wide: [.66, .06]},
    "arifler-loncasi":  {narrow: [.99, .13], wide: [.55, .13]},
    "cart-curtoglu":    {narrow: [.02, .96], wide: [.69, .89]},
    cemil:              {narrow: [.98, .60], wide: [.92, .46]},
    dennu:              {narrow: [.51, .02], wide: [.22, .15]},
    "dennu-daughter":   {narrow: [.01, .01], wide: [.07, .06]},
    devran:             {narrow: [.58, .89], wide: [.93, .87]},
    devrim:             {narrow: [.98, .89], wide: [.92, .64]},
    "doktor-aktar":     {narrow: [.02, .36], wide: [.06, .44]},
    ibo:                {narrow: [.43, .60], wide: [.34, .85]},
    jifa:               {narrow: [.94, .70], wide: [.77, .28]},
    "kara-pancar":      {narrow: [.02, .48], wide: [.13, .64]},
    kavurhan:           {narrow: [.08, .82], wide: [.59, .79]},
    "kor-kapak":        {narrow: [.02, .71], wide: [.22, .91]},
    pastirman:          {narrow: [.51, .70], wide: [.48, .94]},
    sancar:             {narrow: [.56, .79], wide: [.77, .73]},
    "saray-guvenligi":  {narrow: [.55, .97], wide: [.82, .95]},
    subira:             {narrow: [.50, .13], wide: [.45, .22]},
    valeria:            {narrow: [.98, .36], wide: [.63, .27]},
    veganata:           {narrow: [.98, .79], wide: [.92, .34]},
    "yok-olus":         {narrow: [.98, .24], wide: [.36, .30]},
  };
  const wide = matchMedia("(min-width: 48rem)");
  const controls = new Map();
  const records = new Map();
  let selectedId;

  function element(tag, className, content) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (content !== undefined) item.textContent = content;
    return item;
  }

  function avatarFor(person) {
    if (!person.image) {
      const avatar = element("span", "relationship-initials", person.initials);
      avatar.setAttribute("aria-hidden", "true");
      return avatar;
    }
    const avatar = element("img");
    avatar.src = person.image;
    avatar.alt = "";
    avatar.width = avatar.height = 48;
    avatar.loading = "lazy";
    return avatar;
  }

  for (const person of people.values()) {
    const button = element("button", "relationship-node");
    button.type = "button";
    button.dataset.person = person.id;
    if (person.image) button.dataset.core = "";
    if (person.nodeType) button.dataset.entity = person.nodeType;
    if (person.alias) {
      button.title = person.alias;
      button.setAttribute("aria-label", `${person.name} · ${person.alias}`);
    }
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-controls", "relationship-items");
    button.append(avatarFor(person), element("span", "relationship-name", person.name));
    button.addEventListener("click", () => select(person.id === selectedId ? undefined : person.id));
    controls.set(person.id, button);
    nodeLayer.append(button);
  }

  for (const relation of orderedRelations) {
    const record = element("div", "relationship-record");
    record.id = `record-${relation.id}`;
    record.dataset.kind = relation.kind;
    const sources = element("div", "relationship-sources");
    const episodes = new Map(relation.evidence.map(source => [source.videoId, source]));
    for (const {episode, videoId} of episodes.values()) {
      const source = element("a", "relationship-source", `Bölüm ${episode}`);
      source.href = `https://youtu.be/${videoId}`;
      source.target = "_blank";
      source.rel = "noopener noreferrer";
      sources.append(source);
    }
    record.append(
      element("p", "text-small relationship-tag", kinds[relation.kind].label),
      element("p", "", relation.detail),
      sources
    );
    archive.append(record);
    const row = element("li");
    const button = element("button");
    button.type = "button";
    button.dataset.slot = "button";
    button.dataset.kind = relation.kind;
    button.dataset.record = relation.id;
    button.dataset.recordTitle = relation.title;
    const label = element("span", "relationship-label");
    const role = element("span", "text-small relationship-tag");
    const description = element("span");
    description.append(label, role);
    button.append(description);
    row.append(button);
    list.append(row);
    records.set(relation.id, {row, button, label, role});
  }

  const cy = typeof cytoscape === "function" ? cytoscape({
    container: canvas,
    layout: {name: "preset", fit: false},
    minZoom: 1,
    maxZoom: 3,
    userZoomingEnabled: false,
    userPanningEnabled: false,
    boxSelectionEnabled: false,
    autoungrabify: true,
    autounselectify: true,
  }) : null;

  function paintGraph() {
    const theme = getComputedStyle(document.documentElement);
    cy.style([
      {selector: "node", style: {width: 1, height: 1, opacity: 0}},
      {selector: "edge", style: {"curve-style": "bezier", width: 1.65, opacity: .8}},
      ...Object.entries(kinds).map(([kind, {color}]) => ({
        selector: `edge[kind = "${kind}"]`,
        style: {"line-color": theme.getPropertyValue(color).trim()},
      })),
      {selector: "edge[kind = 'claim']", style: {"line-style": "dashed"}},
      {selector: "edge[kind = 'magic']", style: {"line-style": "dotted"}},
      {selector: "edge.is-muted", style: {opacity: .22}},
      {selector: "edge.is-highlighted", style: {opacity: 1, width: 2.6}},
    ]);
  }

  function basePosition(id) {
    const [x, y] = positions[id][wide.matches ? "wide" : "narrow"];
    const gutter = wide.matches ? 61 : 46;
    return {x: gutter + x * (stage.clientWidth - 2 * gutter), y: 29 + y * (stage.clientHeight - 79)};
  }

  function syncNodes() {
    for (const [id, button] of controls) {
      const {x, y} = cy ? cy.getElementById(id).renderedPosition() : basePosition(id);
      button.style.setProperty("--x", `${x}px`);
      button.style.setProperty("--y", `${y}px`);
      button.tabIndex = x >= 12 && x <= stage.clientWidth - 12 && y >= 12 && y <= stage.clientHeight - 12 ? 0 : -1;
    }
    if (cy) {
      stage.style.setProperty("--node-scale", Math.min(cy.zoom(), wide.matches ? 1.2 : 1.35));
      zoomIn.disabled = cy.zoom() >= cy.maxZoom();
      zoomOut.disabled = cy.zoom() <= cy.minZoom();
    }
  }

  function fitGraph() {
    if (cy) {
      cy.resize();
      cy.batch(() => {
        cy.nodes().positions(node => basePosition(node.id()));
        cy.viewport({zoom: 1, pan: {x: 0, y: 0}});
      });
    }
    syncNodes();
  }

  function select(id) {
    selectedId = id;
    const neighbors = new Set([id]);
    const highlighted = new Set();
    for (const relation of orderedRelations) {
      const {source, target, kind} = relation;
      const related = id === source || id === target;
      if (related) {
        highlighted.add(relation.id);
        neighbors.add(id === source ? target : source);
      }
      const entry = records.get(relation.id);
      entry.row.hidden = Boolean(id) && !related;
      if (id && related) {
        entry.label.textContent = people.get(id === source ? target : source).name;
        entry.role.textContent = id === source ? relation.sourceRole : relation.targetRole;
      } else {
        entry.label.textContent = `${people.get(source).name} ve ${people.get(target).name}`;
        entry.role.textContent = kinds[kind].label;
      }
    }
    resultHeading.textContent = id ? people.get(id).name : "";
    resultFilter.hidden = !id;
    for (const [personId, button] of controls) {
      button.setAttribute("aria-pressed", String(personId === id));
      button.classList.toggle("is-muted", Boolean(id) && !neighbors.has(personId));
    }
    if (cy) {
      cy.batch(() => {
        cy.edges().forEach(edge => {
          const incident = highlighted.has(edge.id());
          edge.toggleClass("is-highlighted", incident);
          edge.toggleClass("is-muted", Boolean(id) && !incident);
        });
      });
    }
  }

  function setExplore(active) {
    stage.dataset.explore = String(active);
    stage.tabIndex = active ? 0 : -1;
    pan.setAttribute("aria-pressed", String(active));
    cy.userPanningEnabled(active);
    cy.userZoomingEnabled(active);
    hint.textContent = active
      ? "Haritayı sürükle veya iki parmakla yakınlaştır. Kaydını açmak için bir bağlantı çizgisi seç."
      : "Bağlarını görmek için bir karakter seç. Haritayı kaydırmak için “Haritayı gez” düğmesini aç.";
  }

  clear.addEventListener("click", () => {
    select();
    list.querySelector("button")?.focus();
  });
  stage.addEventListener("click", event => {
    if (event.target === stage && selectedId) select();
  });

  if (cy) {
    paintGraph();
    cy.add([
      ...[...people.keys()].map(id => ({group: "nodes", data: {id}, position: basePosition(id)})),
      ...ejderRelationshipRecords.map(({id, source, target, kind}) => ({group: "edges", data: {id, source, target, kind}})),
    ]);
    cy.on("viewport", syncNodes);
    cy.on("tap", "edge", event => {
      const entry = records.get(event.target.id());
      if (entry.row.hidden) select();
      entry.button.click();
    });
    cy.on("tap", event => {
      if (event.target === cy && selectedId) select();
    });
    const changeZoom = factor => cy.zoom({
      level: cy.zoom() * factor,
      renderedPosition: {x: stage.clientWidth / 2, y: stage.clientHeight / 2},
    });
    zoomIn.addEventListener("click", () => changeZoom(1.25));
    zoomOut.addEventListener("click", () => changeZoom(.8));
    fit.addEventListener("click", fitGraph);
    pan.addEventListener("click", () => setExplore(stage.dataset.explore !== "true"));
    stage.addEventListener("keydown", event => {
      if (stage.dataset.explore !== "true") return;
      const offsets = {ArrowLeft: {x: 40, y: 0}, ArrowRight: {x: -40, y: 0},
        ArrowUp: {x: 0, y: 40}, ArrowDown: {x: 0, y: -40}};
      if (event.key === "Escape") {
        setExplore(false);
        pan.focus();
      } else if (Object.hasOwn(offsets, event.key)) {
        event.preventDefault();
        cy.panBy(offsets[event.key]);
      }
    });
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", paintGraph);
  } else {
    map.querySelector(".relationship-toolbar").hidden = true;
  }

  new ResizeObserver(fitGraph).observe(stage);
  fitGraph();
  select();
})();
