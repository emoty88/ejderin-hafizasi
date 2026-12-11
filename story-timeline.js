(() => {
  const timeline = document.querySelector(".story-timeline");
  const archive = document.getElementById("record-archive");
  const {episodes, history} = ejderStoryTimeline;
  const episodeByVideo = new Map(episodes.map(episode => [episode.videoId, episode]));
  const chapters = [
    {title: "Revania, Kara Pancar ve Şifa Tapınağı", end: 7},
    {title: "Yaz Helvası kuşatması", end: 20},
    {title: "Kervansaray, kiler ve kara gemi", end: 26},
    {title: "İşgal altındaki Yaz Helvası", end: 32},
  ];
  const episodeLabel = number => String(number).padStart(2, "0");

  function element(tag, className, content) {
    const node = document.createElement(tag);
    node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }

  function createRecord({id, label, title, events, episode}) {
    const timelineEpisode = episode ? `Bölüm ${episodeLabel(episode.number)}` : title;
    const record = element("div", "story-timeline-record");
    record.id = `record-story-${id}`;
    if (episode) {
      const wholeVideo = element("a", "story-timeline-video", "Bölümün tamamını YouTube’da izle");
      wholeVideo.href = `https://youtu.be/${episode.videoId}`;
      wholeVideo.target = "_blank";
      wholeVideo.rel = "noopener noreferrer";
      record.append(wholeVideo);
    }
    const list = element("ol", "story-timeline-events");
    for (const event of events) {
      const row = element("li", "story-timeline-event");
      const sources = element("div", "story-timeline-sources");
      for (const source of event.sources) {
        const video = new URL(source.url).pathname.slice(1);
        const cited = episodeByVideo.get(video);
        const time = cited && episode && cited !== episode
          ? `Bölüm ${episodeLabel(cited.number)} · ${source.label}`
          : source.label;
        const link = element("a", "story-timeline-source", time);
        link.href = source.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", `${cited?.title ?? event.title} · ${time}, YouTube’da aç`);
        const videoLabel = cited ? `Bölüm ${episodeLabel(cited.number)}` : video;
        const videoTimestamp = `${videoLabel} · ${source.label.split(" · ").at(-1)}`;
        const trackTimestamp = event => {
          if (event.type === "auxclick" && event.button !== 1) return;
          window.gtag?.("event", "timeline_timestamp_click", {
            timeline_episode: timelineEpisode,
            video_timestamp: videoTimestamp,
          });
        };
        link.addEventListener("click", trackTimestamp);
        link.addEventListener("auxclick", trackTimestamp);
        sources.append(link);
      }
      row.append(
        element("h3", "", event.title),
        element("p", "", event.detail),
        sources,
      );
      list.append(row);
    }
    record.append(list);
    archive.append(record);

    const button = element("button", episode ? "story-timeline-node" : "story-timeline-index");
    button.type = "button";
    button.dataset.record = `story-${id}`;
    button.dataset.recordTitle = title;
    button.setAttribute("aria-controls", "kayit-paneli");
    button.setAttribute("aria-haspopup", "dialog");
    if (episode) {
      const number = episodeLabel(episode.number);
      button.dataset.timelineEpisode = timelineEpisode;
      button.append(
        element("span", "story-timeline-number", number),
        element("span", "story-timeline-label", label),
      );
      button.setAttribute("aria-label", `${timelineEpisode} · ${label}`);
    } else {
      button.textContent = label;
    }
    return button;
  }

  const prelude = "Yolculuktan önce";
  timeline.append(createRecord({id: "history", label: prelude, title: prelude, events: history}));
  let previousEnd = -1;
  for (const chapter of chapters) {
    const band = element("details", "story-timeline-band");
    band.setAttribute("name", "story-timeline-chapters");
    band.open = previousEnd === -1;
    const heading = element("summary", "story-timeline-chapter");
    heading.id = `story-chapter-${chapter.end}`;
    heading.append(
      element("span", "story-timeline-chapter-title", chapter.title),
      element("span", "story-timeline-range", `${episodeLabel(previousEnd + 1)}–${episodeLabel(chapter.end)}`),
    );
    const points = element("ol", "story-timeline-points");
    points.setAttribute("role", "list");
    points.setAttribute("aria-labelledby", heading.id);
    for (const episode of episodes.slice(previousEnd + 1, chapter.end + 1)) {
      const point = element("li", "");
      point.append(createRecord({
        id: episode.videoId,
        label: episode.events[episode.leadEvent].title,
        title: episode.title,
        events: episode.events,
        episode,
      }));
      points.append(point);
    }
    const panel = element("div", "story-timeline-content");
    panel.append(points);
    band.append(heading, panel);
    timeline.append(band);
    previousEnd = chapter.end;
  }

  timeline.addEventListener("click", event => {
    const button = event.target.closest("button[data-record]");
    if (!button) return;
    timeline.querySelector("[aria-current]")?.removeAttribute("aria-current");
    button.setAttribute("aria-current", "true");
  });
})();
