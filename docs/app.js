"use strict";

const atlas = globalThis.SKILL_ATLAS;
const assets = globalThis.ATLAS_MEDIA;
const caseIndex = new Map(atlas.cases.map(entry => [entry.id, entry]));
const skillIndex = new Map(atlas.skills.map(entry => [entry.id, entry]));
const clusters = new Map(atlas.clusters.map(entry => [entry.id, entry.name]));
const levels = { 3: "매우 필수적", 2: "있으면 좋음", 1: "없어도 됨" };
const orderedSkills = [...atlas.skills].sort((a, b) => b.importance - a.importance);
const elements = Object.fromEntries([
  "nav-method", "treemap", "skill-treemap", "map-overview", "back-to-map",
  "importance-controls", "result-summary", "reset-filter", "search", "skill-list",
  "paging", "load-more", "skill-detail", "workspace",
  "media-dialog", "media-dialog-title", "dialog-media", "dialog-source", "method-dialog"
].map(id => [id, document.getElementById(id)]));
const state = { cluster: "", level: 0, query: "", skill: "join-03", limit: 10 };
const mediaButtons = new Map();

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function publicUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol === "https:") return escapeHtml(url.href);
  } catch {
    return "#";
  }
  return "#";
}

function remoteLink(label, url) {
  return '<a href="' + publicUrl(url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(label) + '</a>';
}

function setRoute() {
  const params = new URLSearchParams();
  if (state.skill) params.set("skill", state.skill);
  if (state.cluster) params.set("cluster", state.cluster);
  if (state.level) params.set("level", state.level);
  if (state.query) params.set("q", state.query);
  history.replaceState(null, "", "#skills" + (params.size ? "?" + params : ""));
}

function normalize(value) {
  return value.normalize("NFKC").toLocaleLowerCase().replace(/[^a-z0-9가-힣]+/g, "");
}

const searchIndex = new Map(atlas.skills.map(skill => {
  const evidenceText = skill.cases.map(id => {
    const item = caseIndex.get(id);
    return [item.company, item.name, item.description, item.field, item.stage];
  }).flat();
  return [skill.id, normalize([skill.name, skill.description, skill.reason, clusters.get(skill.cluster), ...skill.aliases, ...evidenceText].join(" "))];
}));

function route() {
  const [path, query] = location.hash.slice(1).split("?", 2);
  const params = new URLSearchParams(query);
  const cluster = params.get("cluster");
  const selected = params.get("skill");
  const level = Number(params.get("level"));
  state.limit = 10;
  state.cluster = clusters.has(cluster) ? cluster : "";
  state.skill = skillIndex.has(selected) ? selected : "join-03";
  state.level = levels[level] ? level : 0;
  state.query = params.get("q") || "";
  elements.search.value = state.query;
  refreshSkills();
  if (skillIndex.has(selected)) elements.workspace.scrollIntoView({ block: "start" });
  else if (path === "skills") window.scrollTo(0, 0);
}

function tier(level) {
  return '<span class="tier tier-' + level + '">' + level + ' · ' + levels[level] + '</span>';
}

function imageUrl(value) {
  return /^\.\/visuals\/[a-z0-9-]+\.webp$/.test(value) ? value : publicUrl(value);
}

function videoUrl(asset) {
  if (asset.start == null) return asset.video;
  return asset.video + "#t=" + asset.start + (asset.end == null ? "" : "," + asset.end);
}

function visual(asset, key) {
  if (!asset) return "";
  const alt = escapeHtml(asset.alt || asset.title);
  const poster = '<img src="' + imageUrl(asset.image) + '" alt="' + alt + '"'
    + (asset.backup ? ' data-backup="' + publicUrl(asset.backup) + '"' : '')
    + ' loading="lazy" decoding="async">';
  mediaButtons.set(key, asset);
  const hasMotion = Boolean(asset.video || asset.youtube);
  return '<div class="visual">' + poster
    + (hasMotion ? '<button type="button" class="visual-play" data-play="' + escapeHtml(key) + '" aria-label="'
      + escapeHtml(asset.title + " 영상 재생") + '"><span class="play-icon" aria-hidden="true"></span></button>' : '')
    + '</div>';
}

function openMedia(asset) {
  const dialog = elements["media-dialog"];
  const holder = elements["dialog-media"];
  elements["media-dialog-title"].textContent = asset.title;
  elements["dialog-source"].href = asset.source;
  holder.replaceChildren();
  if (asset.video) {
    const player = document.createElement("video");
    player.src = videoUrl(asset);
    if (asset.image) player.poster = asset.image;
    player.controls = true;
    player.playsInline = true;
    player.preload = "metadata";
    player.setAttribute("aria-label", asset.title);
    player.addEventListener("error", () => {
      const notice = document.createElement("p");
      notice.className = "playback-notice";
      notice.textContent = "영상 재생이 제한되어 아래 공식 출처에서 볼 수 있습니다.";
      holder.replaceChildren(notice);
    }, { once: true });
    holder.append(player);
    dialog.showModal();
    player.play().catch(() => {});
  } else if (asset.youtube && /^[\w-]{11}$/.test(asset.youtube)) {
    const player = document.createElement("iframe");
    const from = asset.start == null ? "" : "&start=" + asset.start;
    const until = asset.end == null ? "" : "&end=" + asset.end;
    player.src = "https://www.youtube-nocookie.com/embed/" + asset.youtube + "?autoplay=1&rel=0" + from + until;
    player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    player.allowFullscreen = true;
    player.title = asset.title;
    player.referrerPolicy = "strict-origin-when-cross-origin";
    holder.append(player);
    dialog.showModal();
  }
}

const mapNames = {
  "flex-01": "케이블·시트 위치 유지",
  "flex-02": "박막 가장자리 박리",
  "flex-03": "포장 개봉·취출",
  "flex-05": "시트 펼침·접기",
  "flow-05": "혼재 상자 팔레타이징",
};

function renderMapGroup(group) {
  const title = escapeHtml(group.name);
  const size = group.skills.length;
  const columns = Math.ceil(size / 2);
  const tiles = group.skills.map(skill => {
    const label = escapeHtml(skill.name);
    const tileLabel = escapeHtml(mapNames[skill.id] || skill.name);
    const importance = escapeHtml(skill.importance + " · " + levels[skill.importance]);
    return '<button type="button" class="skill-tile tile-' + skill.importance + '" data-map-skill="' + skill.id
      + '" title="' + label + ' · ' + importance + '" aria-label="' + label + '" aria-pressed="false" aria-description="' + importance
      + '"><span>' + tileLabel + '</span></button>';
  }).join("");
  return '<section class="map-group" data-map-group="' + group.id + '" aria-labelledby="map-label-' + group.id
    + '"><button type="button" class="map-label" id="map-label-' + group.id + '" data-cluster="' + group.id
    + '" aria-pressed="false"><span>' + title + '</span><span class="map-count">' + size + '</span></button>'
    + '<div class="map-tiles" style="--columns:' + columns + ';--remainder:' + (1 + size % 2) + '">' + tiles + '</div></section>';
}

function renderTreemap() {
  const groups = atlas.clusters.map(cluster => ({
    ...cluster,
    skills: orderedSkills.filter(skill => skill.cluster === cluster.id)
  })).sort((a, b) => b.skills.length - a.skills.length);
  const rowCount = Math.ceil(groups.length / 5);
  elements["skill-treemap"].innerHTML = Array.from({ length: rowCount }, (_, index) => {
    const first = Math.floor(index * groups.length / rowCount);
    const last = Math.floor((index + 1) * groups.length / rowCount);
    const row = groups.slice(first, last);
    const columns = row.map(group => "minmax(0," + group.skills.length + "fr)").join(" ");
    return '<div class="map-row" style="--map-columns:' + columns + '">' + row.map(renderMapGroup).join("") + '</div>';
  }).join("");
}

function updateTreemap(matches) {
  const map = elements["skill-treemap"];
  map.classList.toggle("is-focused", Boolean(state.cluster));
  elements["map-overview"].hidden = !state.cluster;
  for (const group of map.querySelectorAll("[data-map-group]")) {
    const active = group.dataset.mapGroup === state.cluster;
    group.hidden = Boolean(state.cluster) && !active;
    group.querySelector("[data-cluster]").setAttribute("aria-pressed", active);
  }
  const visibleSkills = new Set(matches.map(skill => skill.id));
  for (const tile of map.querySelectorAll("[data-map-skill]")) {
    tile.disabled = !visibleSkills.has(tile.dataset.mapSkill);
    tile.setAttribute("aria-pressed", tile.dataset.mapSkill === state.skill);
  }
}

function renderTierFilter() {
  elements["importance-controls"].innerHTML = [0, 3, 2, 1].map(level => '<button type="button" data-level="' + level + '" aria-pressed="false">'
    + (level ? '<i class="tier-dot tile-' + level + '" aria-hidden="true"></i>' + level + ' · ' + levels[level] : "전체 중요도") + '</button>').join("");
}

function matchingSkills() {
  const tokens = state.query.trim().split(/\s+/).map(normalize).filter(Boolean);
  return orderedSkills.filter(skill =>
    (!state.cluster || skill.cluster === state.cluster)
    && (!state.level || skill.importance === state.level)
    && tokens.every(token => searchIndex.get(skill.id).includes(token)));
}

function skillRows(matches) {
  if (!matches.length) return '<p class="empty">조건에 맞는 스킬이 없습니다.</p>';
  return matches.slice(0, state.limit).map(skill => '<button type="button" class="skill-row" data-skill="' + skill.id + '" aria-pressed="' + (skill.id === state.skill)
    + '"><span><strong>' + escapeHtml(skill.name) + '</strong><small>' + escapeHtml(clusters.get(skill.cluster)) + ' · 근거 ' + skill.cases.length + '건</small></span>'
    + tier(skill.importance) + '</button>').join("");
}

function skillFigure(skill) {
  const asset = assets.bySkill[skill.id];
  if (!asset) return "";
  let credit = asset.generated
    ? '동작 설명용 · AI 생성 이미지'
    : remoteLink(asset.title, asset.source) + ' · ' + escapeHtml(asset.status);
  if (asset.reference) credit += ' · ' + remoteLink(...asset.reference);
  return '<figure class="skill-media">' + visual(asset, "detail-" + skill.id)
    + '<figcaption><span class="motion-cue">' + escapeHtml(asset.cue) + '</span><span class="media-credit">'
    + credit + '</span></figcaption></figure>';
}

function sourceRows(skill) {
  return skill.cases.map((id) => {
    const item = caseIndex.get(id);
    const references = item.sources.map(([label, url]) => remoteLink(label, url));
    const asset = assets.byCase[id];
    if (asset?.video || asset?.youtube) {
      const key = "case-" + id;
      mediaButtons.set(key, asset);
      references.unshift('<button type="button" class="source-play" data-play="' + key + '" aria-label="'
        + escapeHtml(asset.title + ' 영상 재생') + '">영상 재생</button>');
    }
    return '<li><strong>' + escapeHtml(item.company) + '</strong> · ' + escapeHtml(item.name)
      + ' <span class="source-type">(' + escapeHtml(item.stage) + ')</span><br>' + references.join(' · ') + '</li>';
  }).join("");
}

function renderDetail(skill) {
  const detail = elements["skill-detail"];
  if (!skill) {
    detail.innerHTML = '<p class="empty">다른 검색어나 필터로 스킬을 찾아보세요.</p>';
    return;
  }
  detail.innerHTML = '<div class="detail-head"><div class="detail-heading"><div><span class="detail-kicker">' + escapeHtml(clusters.get(skill.cluster))
    + '</span><h3>' + escapeHtml(skill.name) + '</h3></div>' + tier(skill.importance) + '</div><p>' + escapeHtml(skill.description) + '</p></div>'
    + skillFigure(skill) + '<div class="detail-extra"><h4>제조 적용</h4><p>' + escapeHtml(skill.reason) + '</p><details><summary>근거 사례 ' + skill.cases.length
    + '건</summary><ul class="sources">' + sourceRows(skill) + '</ul></details></div>';
}

function refreshSkills() {
  const matches = matchingSkills();
  const selectedIndex = matches.findIndex(skill => skill.id === state.skill);
  if (selectedIndex < 0) state.skill = matches[0]?.id || "";
  if (selectedIndex >= state.limit) state.limit = Math.ceil((selectedIndex + 1) / 10) * 10;
  elements["result-summary"].textContent = (state.cluster ? clusters.get(state.cluster) + " · " : "") + "스킬 " + matches.length + "개";
  elements["reset-filter"].hidden = !(state.cluster || state.level || state.query);
  updateTreemap(matches);
  for (const button of elements["importance-controls"].querySelectorAll("button")) button.setAttribute("aria-pressed", Number(button.dataset.level) === state.level);
  elements["skill-list"].innerHTML = skillRows(matches);
  elements.paging.hidden = matches.length <= state.limit;
  renderDetail(skillIndex.get(state.skill));
}

function applyFilters() {
  state.limit = 10;
  state.skill = "";
  refreshSkills();
  setRoute();
}

function chooseSkill(id, fromMap = false) {
  if (!skillIndex.has(id)) return;
  state.skill = id;
  refreshSkills();
  setRoute();
  if (fromMap || matchMedia("(max-width: 760px)").matches) {
    elements["skill-detail"].focus({ preventScroll: true });
    elements["skill-detail"].scrollIntoView({ block: "start" });
  } else {
    elements["skill-list"].querySelector('[data-skill="' + id + '"]')?.focus({ preventScroll: true });
  }
}

function setCluster(cluster) {
  state.cluster = cluster;
  applyFilters();
  elements.treemap.scrollIntoView({ block: "nearest" });
}

function focusMap() {
  elements.treemap.scrollIntoView({ block: "start" });
  const tile = elements["skill-treemap"].querySelector('[data-map-skill="' + state.skill + '"]');
  (tile && !tile.disabled ? tile : elements.search).focus({ preventScroll: true });
}

elements.search.addEventListener("input", () => { state.query = elements.search.value; applyFilters(); });
elements["skill-treemap"].addEventListener("click", event => {
  const tile = event.target.closest("[data-map-skill]");
  if (tile) chooseSkill(tile.dataset.mapSkill, true);
  const header = event.target.closest("[data-cluster]");
  if (header) setCluster(state.cluster === header.dataset.cluster ? "" : header.dataset.cluster);
});
elements["map-overview"].addEventListener("click", () => {
  const previous = state.cluster;
  setCluster("");
  elements["skill-treemap"].querySelector('[data-cluster="' + previous + '"]')?.focus({ preventScroll: true });
});
elements["back-to-map"].addEventListener("click", event => {
  event.preventDefault();
  focusMap();
});
elements["importance-controls"].addEventListener("click", event => {
  const button = event.target.closest("[data-level]");
  if (!button) return;
  state.level = Number(button.dataset.level);
  applyFilters();
});
elements["reset-filter"].addEventListener("click", () => {
  Object.assign(state, { cluster: "", level: 0, query: "" });
  elements.search.value = "";
  applyFilters();
  elements.search.focus();
});
elements["skill-list"].addEventListener("click", event => {
  const button = event.target.closest("[data-skill]");
  if (button) chooseSkill(button.dataset.skill);
});
elements["load-more"].addEventListener("click", () => {
  const nextIndex = state.limit;
  state.limit += 10;
  refreshSkills();
  elements["skill-list"].querySelectorAll("button")[nextIndex]?.focus();
});
elements["nav-method"].addEventListener("click", event => {
  event.preventDefault();
  elements["method-dialog"].showModal();
});
document.querySelector(".skip").addEventListener("click", event => {
  event.preventDefault();
  focusMap();
});
document.addEventListener("error", event => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.closest(".visual")) return;
  if (image.dataset.backup) {
    image.src = image.dataset.backup;
    delete image.dataset.backup;
    return;
  }
  image.closest(".visual").classList.add("visual-missing");
}, true);
document.addEventListener("click", event => {
  const button = event.target.closest("[data-play]");
  if (button) openMedia(mediaButtons.get(button.dataset.play));
});
elements["media-dialog"].addEventListener("close", () => elements["dialog-media"].replaceChildren());
window.addEventListener("hashchange", route);

document.getElementById("skill-total").textContent = atlas.skills.length;
document.getElementById("cluster-total").textContent = atlas.clusters.length;
document.getElementById("case-total").textContent = atlas.surveyCases;
renderTreemap();
renderTierFilter();
route();
