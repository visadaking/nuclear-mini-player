/*
 * Nuclear Mini Player v1.9.4
 */

// settings

const SETTINGS_IDS = {
  AMBIENT_GLOW: "mp_ambient_glow",
  CLEAN_LYRICS: "mp_clean_lyrics",
  SHOW_BG_COLOR: "mp_show_bg_color",
  SHOW_QUEUE: "mp_show_queue",
  AUTOSCROLL: "mp_autoscroll",
  PREFER_SYNCED: "mp_prefer_synced",
  THEME_SYNC: "mp_theme_sync",
  FONT_SIZE: "mp_font_size",
  LANGUAGE: "mp_language",
  NUCLEAR_MOBILE_ENABLED: "mp_nuclear_mobile_enabled",
  NUCLEAR_MOBILE_PEER: "mp_nuclear_mobile_peer",
  NUCLEAR_MOBILE_PIN: "mp_nuclear_mobile_pin",
  LYRICS_MAIN_PROVIDER: "mp_lyrics_main_provider",
  LYRICS_FALLBACK_PROVIDER: "mp_lyrics_fallback_provider"
};

const DEFAULT_SETTINGS = {
  ambientGlow: true,
  cleanLyrics: true,
  showBgColor: true,
  showQueue: true,
  autoscroll: true,
  preferSynced: true,
  themeSync: true,
  fontSize: 16,
  language: "en",
  nuclearMobileEnabled: true,
  nuclearMobilePeer: "",
  nuclearMobilePin: "424242",
  lyricsMainProvider: "nuclear",
  lyricsFallbackProvider: "lrclib"
};

const LANGUAGE_OPTIONS = [
  {
    value: "en",
    label: "English"
  },
{
  value: "es",
  label: "Español"
},
{
  value: "fr",
  label: "Français"
},
{
  value: "ru",
  label: "Русский"
},
{
  value: "ro",
  label: "Română"
}
];

const TEXT = {
  en: {
    player: "player",
    queue: "Queue",
    playlists: "Playlists",
    lyrics: "Lyrics",
    previous: "Previous",
    next: "Next",
    play: "Play",
    pause: "Pause",
    mute: "Mute",
    unmute: "Unmute",
    close: "Close",
    fullscreen: "Fullscreen",
    exitFullscreen: "Exit fullscreen",
    detach: "Detach player",
    detached: "Detached player",
    attach: "Close detached player",
    copy: "Copy",
    copied: "Copied",
    refresh: "Refresh",
    decreaseText: "Decrease text size",
    increaseText: "Increase text size",
    clearQueue: "Clear queue",
    remove: "Remove",
    back: "Back",
    noQueue: "Your queue is empty.",
    noPlaylists: "No playlists found.",
    playlistEmpty: "This playlist is empty.",
    loading: "Loading…",
    searchingLyrics: "Searching lyrics…",
    noLyrics: "No lyrics found.",
    lyricsUnavailable: "Lyrics service unavailable.",
    waitingPlayback: "Play a song to view lyrics.",
    added: "Added to queue",
    current: "Now playing",
    source: "Source",
    unknownArtist: "Unknown Artist",
    unknownTrack: "Unknown Track",
    nothingPlaying: "Nothing playing",
    pickTrack: "Pick a song in Nuclear",
    popupBlocked: "The detached window was blocked.",
    sendToMobile: "Send to Nuclear Mobile",
    handoffSent: "Sent to Nuclear Mobile",
    handoffFailed: "Nuclear Mobile handoff failed",
    handoffNoPeer: "Set Nuclear Mobile peer in settings",
    handoffNoTrack: "Play a track before handing off"
  },

  es: {
    player: "reproductor",
    queue: "Cola",
    playlists: "Listas",
    lyrics: "Letras",
    previous: "Anterior",
    next: "Siguiente",
    play: "Reproducir",
    pause: "Pausa",
    mute: "Silenciar",
    unmute: "Activar sonido",
    close: "Cerrar",
    fullscreen: "Pantalla completa",
    exitFullscreen: "Salir de pantalla completa",
    detach: "Separar reproductor",
    detached: "Reproductor separado",
    attach: "Cerrar reproductor separado",
    copy: "Copiar",
    copied: "Copiado",
    refresh: "Actualizar",
    decreaseText: "Reducir texto",
    increaseText: "Aumentar texto",
    clearQueue: "Vaciar cola",
    remove: "Quitar",
    back: "Atrás",
    noQueue: "La cola está vacía.",
    noPlaylists: "No hay listas.",
    playlistEmpty: "Esta lista está vacía.",
    loading: "Cargando…",
    searchingLyrics: "Buscando letras…",
    noLyrics: "No se encontraron letras.",
    lyricsUnavailable: "El servicio de letras no está disponible.",
    waitingPlayback: "Reproduce una canción para ver las letras.",
    added: "Añadido a la cola",
    current: "Reproduciendo",
    source: "Fuente",
    unknownArtist: "Artista desconocido",
    unknownTrack: "Canción desconocida",
    nothingPlaying: "Nada en reproducción",
    pickTrack: "Elige una canción en Nuclear",
    popupBlocked: "La ventana separada fue bloqueada.",
    sendToMobile: "Enviar a Nuclear Mobile",
    handoffSent: "Enviado a Nuclear Mobile",
    handoffFailed: "Falló el envío a Nuclear Mobile",
    handoffNoPeer: "Configura el peer de Nuclear Mobile en ajustes",
    handoffNoTrack: "Reproduce una pista antes de enviar"
  },

  fr: {
    player: "lecteur",
    queue: "File",
    playlists: "Listes",
    lyrics: "Paroles",
    previous: "Précédent",
    next: "Suivant",
    play: "Lecture",
    pause: "Pause",
    mute: "Muet",
    unmute: "Activer le son",
    close: "Fermer",
    fullscreen: "Plein écran",
    exitFullscreen: "Quitter le plein écran",
    detach: "Détacher le lecteur",
    detached: "Lecteur séparé",
    attach: "Fermer le lecteur séparé",
    copy: "Copier",
    copied: "Copié",
    refresh: "Actualiser",
    decreaseText: "Réduire le texte",
    increaseText: "Agrandir le texte",
    clearQueue: "Vider la file",
    remove: "Retirer",
    back: "Retour",
    noQueue: "La file est vide.",
    noPlaylists: "Aucune liste trouvée.",
    playlistEmpty: "Cette liste est vide.",
    loading: "Chargement…",
    searchingLyrics: "Recherche des paroles…",
    noLyrics: "Aucune parole trouvée.",
    lyricsUnavailable: "Service de paroles indisponible.",
    waitingPlayback: "Lancez une chanson pour voir les paroles.",
    added: "Ajouté à la file",
    current: "Lecture en cours",
    source: "Source",
    unknownArtist: "Artiste inconnu",
    unknownTrack: "Titre inconnu",
    nothingPlaying: "Rien en lecture",
    pickTrack: "Choisissez une chanson dans Nuclear",
    popupBlocked: "La fenêtre séparée a été bloquée.",
    sendToMobile: "Envoyer vers Nuclear Mobile",
    handoffSent: "Envoyé vers Nuclear Mobile",
    handoffFailed: "Échec de l'envoi vers Nuclear Mobile",
    handoffNoPeer: "Définissez le pair Nuclear Mobile dans les réglages",
    handoffNoTrack: "Lancez un morceau avant l'envoi"
  },

  ru: {
    player: "плеер",
    queue: "Очередь",
    playlists: "Плейлисты",
    lyrics: "Текст",
    previous: "Назад",
    next: "Далее",
    play: "Воспроизвести",
    pause: "Пауза",
    mute: "Без звука",
    unmute: "Включить звук",
    close: "Закрыть",
    fullscreen: "На весь экран",
    exitFullscreen: "Выйти из полноэкранного режима",
    detach: "Отделить плеер",
    detached: "Отдельный плеер",
    attach: "Закрыть отдельный плеер",
    copy: "Копировать",
    copied: "Скопировано",
    refresh: "Обновить",
    decreaseText: "Уменьшить текст",
    increaseText: "Увеличить текст",
    clearQueue: "Очистить очередь",
    remove: "Удалить",
    back: "Назад",
    noQueue: "Очередь пуста.",
    noPlaylists: "Плейлисты не найдены.",
    playlistEmpty: "Плейлист пуст.",
    loading: "Загрузка…",
    searchingLyrics: "Поиск текста…",
    noLyrics: "Текст не найден.",
    lyricsUnavailable: "Сервис текстов недоступен.",
    waitingPlayback: "Включите песню, чтобы увидеть текст.",
    added: "Добавлено в очередь",
    current: "Сейчас играет",
    source: "Источник",
    unknownArtist: "Неизвестный исполнитель",
    unknownTrack: "Неизвестный трек",
    nothingPlaying: "Ничего не воспроизводится",
    pickTrack: "Выберите песню в Nuclear",
    popupBlocked: "Отдельное окно было заблокировано.",
    sendToMobile: "Отправить в Nuclear Mobile",
    handoffSent: "Отправлено в Nuclear Mobile",
    handoffFailed: "Не удалось отправить в Nuclear Mobile",
    handoffNoPeer: "Укажите peer Nuclear Mobile в настройках",
    handoffNoTrack: "Воспроизведите трек перед отправкой"
  },

  ro: {
    player: "player",
    queue: "Coadă",
    playlists: "Liste",
    lyrics: "Versuri",
    previous: "Anterior",
    next: "Următor",
    play: "Redare",
    pause: "Pauză",
    mute: "Mut",
    unmute: "Activează sunetul",
    close: "Închide",
    fullscreen: "Ecran complet",
    exitFullscreen: "Ieși din ecran complet",
    detach: "Separă playerul",
    detached: "Player separat",
    attach: "Închide playerul separat",
    copy: "Copiază",
    copied: "Copiat",
    refresh: "Reîmprospătează",
    decreaseText: "Micșorează textul",
    increaseText: "Mărește textul",
    clearQueue: "Golește coada",
    remove: "Elimină",
    back: "Înapoi",
    noQueue: "Coada este goală.",
    noPlaylists: "Nu există liste.",
    playlistEmpty: "Această listă este goală.",
    loading: "Se încarcă…",
    searchingLyrics: "Se caută versurile…",
    noLyrics: "Nu au fost găsite versuri.",
    lyricsUnavailable: "Serviciul de versuri nu este disponibil.",
    waitingPlayback: "Redă o melodie pentru a vedea versurile.",
    added: "Adăugat în coadă",
    current: "În redare",
    source: "Sursă",
    unknownArtist: "Artist necunoscut",
    unknownTrack: "Melodie necunoscută",
    nothingPlaying: "Nimic nu rulează",
    pickTrack: "Alege o melodie în Nuclear",
    popupBlocked: "Fereastra separată a fost blocată.",
    sendToMobile: "Trimite către Nuclear Mobile",
    handoffSent: "Trimis către Nuclear Mobile",
    handoffFailed: "Trimiterea către Nuclear Mobile a eșuat",
    handoffNoPeer: "Setează peer-ul Nuclear Mobile în setări",
    handoffNoTrack: "Redă o piesă înainte de trimitere"
  }
};

const PROVIDER_ORDER = [
  "lrclib",
"netease",
"kugou",
"genius",
"ovh"
];

const LYRICS_PROVIDER_OPTIONS = [
  {
    value: "nuclear",
    label: "Nuclear providers (other plugins)"
  },
  {
    value: "lrclib",
    label: "LRCLIB"
  },
  {
    value: "netease",
    label: "Netease"
  },
  {
    value: "kugou",
    label: "Kugou"
  },
  {
    value: "genius",
    label: "Genius"
  },
  {
    value: "ovh",
    label: "Lyrics.ovh"
  }
];

const LYRICS_FALLBACK_PROVIDER_OPTIONS = [
  {
    value: "none",
    label: "None"
  },
  ...LYRICS_PROVIDER_OPTIONS
];

// state

const state = {
  api: null,

  settings: {
    ...DEFAULT_SETTINGS
  },

  track: null,

  artwork: {
    url: "",
    requestId: 0
  },

  ambience: {
    url: "",
    colors: [],
    requestId: 0
  },

  playback: {
    status: "stopped",
    seek: 0,
    duration: 0,
    updatedAt: 0
  },

  queue: {
    items: [],
    currentIndex: -1,
    currentItemId: ""
  },

  queueOpen: false,
  queueView: "queue",
  selectedPlaylist: null,
  playlists: [],
  playlistsLoading: false,

  lyricsOpen: false,

  lyrics: {
    raw: "",
    source: "",
    synced: false,
    lines: [],
    activeIndex: -1,
    requestId: 0,
    controller: null,
    key: "",
    loading: false,
    error: false
  },

  fullscreen: false,
  hidden: false,

  lastVolume: 0.8,
  audioVolumeBoundEl: null,

  accent: "#1ed760",

  dragging: false,
  dragOffsetX: 0,
  dragOffsetY: 0,
  dragStartX: 0,
  dragStartY: 0,
  dragRect: null,
  dragGrabX: 0,
  dragGrabY: 0,

  animationFrame: null,

  ui: {
    playing: null,
    muted: null,
    progress: ""
  },

  detachedWindow: null,
  detachedPip: null,
  detachedOverlay: null,
  detachedChannel: null,
  detachedMessageHandler: null,

  cleanup: [],

  toastTimer: null
};

let api = null;
let panel = null;
let queuePanel = null;
let styleNode = null;

// helpers

function log(...args) {
  console.debug("[Nuclear Mini Player]", ...args);
}

function addCleanup(fn) {
  if (typeof fn === "function") {
    state.cleanup.push(fn);
  }
}

function text(key) {
  return TEXT[state.settings.language]?.[key] || TEXT.en[key] || key;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "0:00";
  }

  const total = Math.floor(seconds);
  const minutes = Math.floor(total / 60);
  const remainder = total % 60;

  return `${minutes}:${String(remainder).padStart(2, "0")}`;
}

function createElement(tag, className = "", content = "") {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (content) {
    element.textContent = content;
  }

  return element;
}

function createButton(className, label, icon = "") {
  const button = createElement("button", className);

  button.type = "button";
  button.setAttribute("aria-label", label);
  button.title = label;

  if (icon) {
    button.innerHTML = icon;
  }

  return button;
}

function getAudioElement() {
  return document.querySelector("audio") || document.querySelector("video");
}

function safeString(value) {
  return String(value ?? "").trim();
}

function sameTrack(a, b) {
  if (!a || !b) {
    return false;
  }

  return trackKey(a) === trackKey(b);
}

// cache

class BoundedCache {
  constructor(limit) {
    this.limit = limit;
    this.map = new Map();
  }

  get(key) {
    if (!this.map.has(key)) {
      return null;
    }

    const value = this.map.get(key);

    this.map.delete(key);
    this.map.set(key, value);

    return value;
  }

  set(key, value) {
    if (!key) {
      return;
    }

    if (this.map.has(key)) {
      this.map.delete(key);
    }

    this.map.set(key, value);

    while (this.map.size > this.limit) {
      const oldestKey = this.map.keys().next().value;
      this.map.delete(oldestKey);
    }
  }

  clear() {
    this.map.clear();
  }
}

const artworkCache = new BoundedCache(100);
const lyricsCache = new BoundedCache(80);
const ambienceColorCache = new BoundedCache(60);

let lrclibCooldownUntil = 0;
let lrclibFailures = 0;

// metadata

function cleanMetadataForLookup(value) {
  return safeString(value)
  // YouTube titles: "Song | Official Lyric Video"
  .replace(/\s+\|.*$/, "")
  .replace(
    /\s*[\[(]\s*(?:feat\.?|ft\.?|with|official|remaster(?:ed)?|deluxe|live|bonus|radio\s+edit|version|video|hq|hd|audio|lyrics?|lirik|mv|m\/v|music\s+video|visuali[sz]er|karaoke)\b[^\])]*[\])]/gi,
    ""
    )
    .replace(/\s+(?:feat\.?|ft\.?)\s+.*$/i, "")
    .replace(/\s*[-–]\s*(?:single|(?:\d{4}\s+)?remaster(?:ed)?|radio\s+edit|live)\b.*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanArtistForLookup(value) {
  return cleanMetadataForLookup(value)
  .replace(/\s*-\s*Topic$/i, "")
  .replace(/\s*VEVO$/i, "")
  .trim();
}

// What to search lyrics for. YouTube uploads often read "Artist - Song"
// with a label or channel as the artist, so trust the title's artist.
function buildLyricsTarget(track) {
  const channel = cleanArtistForLookup(
    track.lookupArtist || track.displayArtist
  );

  const fullTitle =
  track.lookupTitle ||
  cleanMetadataForLookup(track.displayTitle);

  let artist = channel;
  let title = fullTitle;

  const parts = fullTitle.match(/^(.+?)\s+[-–—]\s+(.+)$/);

  if (parts) {
    artist = parts[1].trim();
    title = parts[2].trim();
  }

  return {
    artist,
    title,
    fullTitle,
    artistHint: `${channel} ${artist}`,
    duration: track.duration || 0
  };
}

function normalizeForMatch(value) {
  return safeString(value)
  .toLowerCase()
  .normalize("NFKD")
  .replace(/[̀-ͯ]/g, "")
  .replace(/[\[(][^\])]*[\])]/g, " ")
  .replace(/[^\p{L}\p{N}]+/gu, " ")
  .trim();
}

function titleMatches(found, target) {
  const a = normalizeForMatch(found);

  return [target.title, target.fullTitle].some((wanted) => {
    const b = normalizeForMatch(wanted);

    if (!a || !b) {
      return false;
    }

    if (a === b) {
      return true;
    }

    const [shorter, longer] =
    a.length < b.length ? [a, b] : [b, a];

    return shorter.length >= 4 && longer.includes(shorter);
  });
}

const ARTIST_FILLER_WORDS = new Set([
  "the", "and", "feat", "ft", "official", "music", "tv", "band", "vevo"
]);

function artistMatches(found, target) {
  const hint = new Set(
    normalizeForMatch(target.artistHint).split(" ")
  );

  return normalizeForMatch(found)
  .split(" ")
  .some(
    (word) =>
    word &&
    !ARTIST_FILLER_WORDS.has(word) &&
    hint.has(word)
  );
}

// Pick the search result that is really this song. Synced lyrics only
// win when their length fits this cut, or the timings would drift.
// Each item: { title, artist, duration (seconds), hasSynced }.
function pickBestMatch(items, target) {
  let best = null;

  for (const item of items) {
    const gap =
    target.duration > 0 && item.duration > 0
    ? Math.abs(item.duration - target.duration)
    : null;

    if (!titleMatches(item.title, target)) {
      continue;
    }

    // another artist's song with the same name, unless the length is spot on
    if (
      !artistMatches(item.artist, target) &&
      !(gap !== null && gap <= 2)
    ) {
      continue;
    }

    const syncFits =
    item.hasSynced && (gap === null || gap <= 15);

    const rank = (syncFits ? 0 : 100) + (gap ?? 10);

    if (!best || rank < best.rank) {
      best = { item, rank, syncFits };
    }
  }

  return best;
}

function stripLrcTimestamps(lyric) {
  return safeString(lyric)
  .replace(/^\s*(?:\[[^\]]*\])+/gm, "")
  .trim();
}

function normalizeArtist(track) {
  if (typeof track?.artist === "string") {
    return track.artist.trim();
  }

  if (track?.artist?.name) {
    return safeString(track.artist.name);
  }

  if (Array.isArray(track?.artists)) {
    return track.artists
    .map((artist) => {
      if (typeof artist === "string") {
        return artist;
      }

      return artist?.name;
    })
    .filter(Boolean)
    .join(", ")
    .trim();
  }

  return safeString(
    track?.albumArtist ||
    track?.album?.artist ||
    track?.channel
  );
}

function normalizeArtwork(track) {
  const candidates = [
    track?.artwork,
    track?.artworkUrl,
    track?.artwork_url,
    track?.thumbnail,
    track?.image,
    track?.cover,
    track?.coverUrl,
    track?.album?.artwork,
    track?.album?.cover,
    track?.album?.coverUrl,
    track?.album?.images?.[0]?.url
  ];

  const artwork = candidates.find(
    (value) => typeof value === "string" && value.trim()
  );

  if (!artwork || artwork.startsWith("data:image/svg")) {
    return "";
  }

  return artwork;
}

function normalizeTrack(rawTrack) {
  if (!rawTrack) {
    return null;
  }

  // already normalized: re-reading it would lose title and artist
  if (rawTrack.raw && "lookupTitle" in rawTrack) {
    return rawTrack;
  }

  const track = rawTrack.track || rawTrack;

  let title = safeString(
    track.title ||
    track.name ||
    track.song?.title
  );

  let artist = normalizeArtist(track);

  if (!artist && title.includes(" - ")) {
    const parts = title.split(" - ");

    artist = parts.shift().trim();
    title = parts.join(" - ").trim();
  }

  const id = safeString(
    track.id ||
    track.trackId ||
    track.songId ||
    track.uuid ||
    track._id
  );

  const duration = Number(
    track.duration ??
    track.durationSeconds ??
    track.length ??
    (track.durationMs ? track.durationMs / 1000 : 0)
  );

  return {
    id,
    displayTitle: title || text("unknownTrack"),
    displayArtist: artist || text("unknownArtist"),
    lookupTitle: cleanMetadataForLookup(title),
    lookupArtist: cleanMetadataForLookup(artist),
    artwork: normalizeArtwork(track),
    duration: Number.isFinite(duration) ? duration : 0,
    raw: track
  };
}

function trackKey(track) {
  const normalized = normalizeTrack(track);

  if (!normalized) {
    return "";
  }

  if (normalized.id) {
    return `id:${normalized.id}`;
  }

  return `${normalized.lookupArtist}::${normalized.lookupTitle}`.toLowerCase();
}

// HTTP

async function fetchJson(url, options = {}) {
  try {
    // Nuclear's Tauri HTTP bridge rejects the AbortSignal option,
    // so strip it for host fetches (stale-request guards still apply).
    const { signal: _signal, ...rest } = options;
    const response = await api.Http.fetch(url, rest);

    if (!response.ok) {
      return null;
    }

    return await response.json();
  } catch (error) {
    if (options.signal?.aborted) {
      throw error;
    }

    log("HTTP request failed", url, error);
    return null;
  }
}

// artwork

async function resolveArtwork(track) {
  if (!track) {
    return "";
  }

  if (track.artwork) {
    return track.artwork;
  }

  const key = trackKey(track);
  const cached = artworkCache.get(key);

  if (cached) {
    return cached;
  }

  if (!track.lookupArtist && !track.lookupTitle) {
    return "";
  }

  const term = encodeURIComponent(
    `${track.lookupArtist} ${track.lookupTitle}`
  );

  const data = await fetchJson(
    `https://itunes.apple.com/search?term=${term}&entity=song&limit=1`
  );

  const artwork = data?.results?.[0]?.artworkUrl100
  ?.replace("100x100", "600x600");

  if (artwork) {
    artworkCache.set(key, artwork);
  }

  return artwork || "";
}

function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;

  if (max === min) {
    return { h: 0, s: 0, l };
  }

  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

  let h = 0;

  switch (max) {
    case r:
      h = (g - b) / d + (g < b ? 6 : 0);
      break;
    case g:
      h = (b - r) / d + 2;
      break;
    default:
      h = (r - g) / d + 4;
      break;
  }

  return {
    h: h * 60,
    s,
    l
  };
}

async function extractArtworkColors(url) {
  if (!url) {
    return [];
  }

  const cached = ambienceColorCache.get(url);

  if (cached) {
    return cached;
  }

  try {
    const image = await new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.decoding = "async";
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = url;
    });

    const size = 24;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;

    const context = canvas.getContext("2d", { willReadFrequently: true });

    if (!context) {
      return [];
    }

    context.drawImage(image, 0, 0, size, size);

    const { data } = context.getImageData(0, 0, size, size);
    const buckets = new Map();

    for (let i = 0; i < data.length; i += 4) {
      const alpha = data[i + 3];

      if (alpha < 200) {
        continue;
      }

      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const { h, s, l } = rgbToHsl(r, g, b);

      if (s < 0.18 || l < 0.12 || l > 0.88) {
        continue;
      }

      const hueBucket = Math.floor(h / 30) * 30;
      const lightBucket = l < 0.45 ? "d" : l > 0.7 ? "l" : "m";
      const key = `${hueBucket}:${lightBucket}`;
      const existing = buckets.get(key) || {
        count: 0,
        r: 0,
        g: 0,
        b: 0,
        s: 0,
        l: 0
      };

      existing.count += 1;
      existing.r += r;
      existing.g += g;
      existing.b += b;
      existing.s += s;
      existing.l += l;
      buckets.set(key, existing);
    }

    const colors = [...buckets.values()]
    .sort((a, b) => (b.count * b.s) - (a.count * a.s))
    .slice(0, 4)
    .map((bucket) => {
      const r = Math.round(bucket.r / bucket.count);
      const g = Math.round(bucket.g / bucket.count);
      const b = Math.round(bucket.b / bucket.count);
      return `rgb(${r}, ${g}, ${b})`;
    });

    const result = colors.length ? colors : [];
    ambienceColorCache.set(url, result);
    return result;
  } catch (error) {
    ambienceColorCache.set(url, []);
    return [];
  }
}

function renderAmbience(colors) {
  const container = document.getElementById("nuke-mp-ambience");

  if (!container) {
    return;
  }

  try {
    if (!state.settings.ambientGlow) {
      container.style.backgroundImage = "";
      container.replaceChildren();
      return;
    }

    const palette = colors.length
    ? colors
    : (state.artwork.url ? [state.accent || "#1ed760", "rgba(255,255,255,.18)"] : []);

    if (!palette.length) {
      container.style.backgroundImage = "";
      container.replaceChildren();
      return;
    }

    const width = 256;
    const height = 144;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext("2d");

    if (!context) {
      return;
    }

    context.clearRect(0, 0, width, height);

    const blobs = [
      { x: 0.18, y: 0.22, r: 0.46, a: 0.72 },
      { x: 0.78, y: 0.28, r: 0.38, a: 0.62 },
      { x: 0.32, y: 0.76, r: 0.42, a: 0.58 },
      { x: 0.74, y: 0.72, r: 0.34, a: 0.5 }
    ];

    blobs.forEach((blob, index) => {
      const color = palette[index % palette.length];
      const radius = blob.r * Math.max(width, height);
      const gradient = context.createRadialGradient(
        blob.x * width,
        blob.y * height,
        radius * 0.05,
        blob.x * width,
        blob.y * height,
        radius
      );

      gradient.addColorStop(0, color);
      gradient.addColorStop(1, "rgba(0,0,0,0)");
      context.globalAlpha = blob.a;
      context.fillStyle = gradient;
      context.beginPath();
      context.arc(blob.x * width, blob.y * height, radius, 0, Math.PI * 2);
      context.fill();
    });

    context.globalAlpha = 1;
    container.replaceChildren();

    let dataUrl = "";
    try {
      dataUrl = canvas.toDataURL("image/png");
    } catch (_) {
      dataUrl = "";
    }

    container.style.backgroundImage = dataUrl ? `url(${dataUrl})` : "";
    container.style.backgroundSize = "cover";
    container.style.backgroundPosition = "center";
  } catch (error) {
    log("ambience render failed", error);
  }
}

async function updateAmbience(artworkUrl) {
  const container = document.getElementById("nuke-mp-ambience");

  if (!container) {
    return;
  }

  const requestId = ++state.ambience.requestId;

  if (!state.settings.ambientGlow || !artworkUrl) {
    state.ambience.url = "";
    state.ambience.colors = [];
    renderAmbience([]);
    return;
  }

  if (state.ambience.url === artworkUrl && state.ambience.colors.length) {
    renderAmbience(state.ambience.colors);
    return;
  }

  const colors = await extractArtworkColors(artworkUrl);

  if (requestId !== state.ambience.requestId) {
    return;
  }

  if (state.artwork.url !== artworkUrl) {
    return;
  }

  state.ambience.url = artworkUrl;
  state.ambience.colors = colors;
  renderAmbience(colors);
}

async function updateArtwork(track) {
  const requestId = ++state.artwork.requestId;
  const artwork = await resolveArtwork(track);

  if (requestId !== state.artwork.requestId) {
    return;
  }

  if (!state.track || !sameTrack(state.track, track)) {
    return;
  }

  state.artwork.url = artwork;

  const image = document.getElementById(
    "nuke-mp-art-image"
  );

  if (image) {
    if (artwork) {
      image.src = artwork;
      image.hidden = false;
    } else {
      image.removeAttribute("src");
      image.hidden = true;
    }
  }

  updateBackgroundArtwork();
  void updateAmbience(artwork);
  updateMediaSession();
  syncDetachedPlayer();
}

function updateBackgroundArtwork() {
  if (!panel) {
    return;
  }

  if (
    state.settings.ambientGlow &&
    state.settings.showBgColor &&
    state.artwork.url
  ) {
    panel.style.setProperty(
      "--nuke-mp-cover",
      `url(${JSON.stringify(state.artwork.url)})`
    );
  } else {
    panel.style.removeProperty("--nuke-mp-cover");
  }

  const artwork = document.getElementById(
    "nuke-mp-artwork"
  );

  if (!artwork) {
    return;
  }

  if (
    state.settings.showBgColor &&
    state.artwork.url
  ) {
    artwork.style.backgroundImage =
    `url(${JSON.stringify(state.artwork.url)})`;
  } else {
    artwork.style.backgroundImage = "none";
  }
}

// theme

function readAccentColor() {
  const computed = getComputedStyle(
    document.documentElement
  );

  const candidates = [
    computed.getPropertyValue("--primary-color").trim(),
    computed.getPropertyValue("--color-primary").trim(),
    computed.getPropertyValue("--accent-color").trim()
  ];

  return candidates.find(Boolean) || "#1ed760";
}

function updateTheme() {
  if (!state.settings.themeSync || !panel) {
    return;
  }

  const accent = readAccentColor();

  if (accent === state.accent) {
    return;
  }

  state.accent = accent;

  panel.style.setProperty(
    "--nuke-mp-accent",
    accent
  );

  if (queuePanel) {
    queuePanel.style.setProperty(
      "--nuke-mp-accent",
      accent
    );
  }

  syncDetachedPlayer();
}

function startThemeWatcher() {
  const observer = new MutationObserver(() => {
    updateTheme();
  });

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "style"]
  });

  addCleanup(() => observer.disconnect());

  updateTheme();
}

// lyrics

function cleanLyricsText(value) {
  let result = safeString(value)
  .replace(/\r/g, "");

  if (!state.settings.cleanLyrics) {
    return result.trim();
  }

  result = result
  .replace(
    /^\s*\[(?:verse|chorus|bridge|intro|outro|hook|pre-chorus|post-chorus|refrain|couplet|куплет|припев|प्रस्तावना|verso|coro)\][ \t]*$/gim,
           ""
  )
  .replace(
    /^\s*(?:lyrics by|written by|paroles par|letra de|текст:?).*$/gim,
           ""
  );

  return result
  .replace(/\n{3,}/g, "\n\n")
  .trim();
}

function parseLrc(rawText) {
  const textValue = cleanLyricsText(rawText);

  if (!textValue) {
    return [];
  }

  const result = [];
  const timePattern =
  /\[(\d{1,3}):(\d{2})(?:[.:](\d{1,3}))?\]/g;

  const metadataPattern =
  /^\[(?:ar|ti|al|au|by|length|offset|re|ve):/i;

  for (const rawLine of textValue.split("\n")) {
    const line = rawLine.trim();

    if (!line) {
      continue;
    }

    if (metadataPattern.test(line)) {
      continue;
    }

    const matches = [...line.matchAll(timePattern)];

    if (!matches.length) {
      result.push({
        time: -1,
        text: line
      });

      continue;
    }

    const lyricText = line
    .replace(timePattern, "")
    .trim();

    if (!lyricText) {
      continue;
    }

    for (const match of matches) {
      const minutes = Number(match[1]);
      const seconds = Number(match[2]);
      const fractionText = match[3] || "0";

      let fraction = 0;

      if (fractionText.length === 1) {
        fraction = Number(fractionText) / 10;
      } else if (fractionText.length === 2) {
        fraction = Number(fractionText) / 100;
      } else {
        fraction =
        Number(fractionText.slice(0, 3)) / 1000;
      }

      result.push({
        time:
        minutes * 60 +
        seconds +
        fraction,
        text: lyricText
      });
    }
  }

  return result.sort(
    (a, b) => a.time - b.time
  );
}

function findCurrentLyric(lines, currentTime) {
  let low = 0;
  let high = lines.length - 1;
  let result = -1;

  while (low <= high) {
    const middle = Math.floor(
      (low + high) / 2
    );

    const time = lines[middle]?.time ?? -1;

    if (time < 0) {
      low = middle + 1;
      continue;
    }

    if (time <= currentTime) {
      result = middle;
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }

  return result;
}

function decodeBase64Utf8(value) {
  const bytes = Uint8Array.from(
    atob(value),
    (char) => char.charCodeAt(0)
  );

  return new TextDecoder().decode(bytes);
}

async function fetchHostLyrics(track, signal) {
  if (!api?.Lyrics?.getLyricsForTrack) {
    return null;
  }

  try {
    const attributed = await api.Lyrics.getLyricsForTrack(track.raw || track);

    if (signal?.aborted) {
      return null;
    }

    if (!Array.isArray(attributed)) {
      return null;
    }

    let instrumental = false;
    let firstPlain = null;

    for (const entry of attributed) {
      const lyr = entry?.lyrics;

      if (!lyr) {
        continue;
      }

      if (lyr.type === "instrumental") {
        instrumental = true;
        continue;
      }

      if (lyr.type === "lineSynced" || lyr.type === "wordSynced") {
        const sections = Array.isArray(lyr.sections) ? lyr.sections : [];

        const lines = sections
        .flatMap((section) =>
          Array.isArray(section?.lines) ? section.lines : []
        )
        .map((line) => {
          const startMs = Number(line?.startMs);
          const time = startMs / 1000;
          const text = Array.isArray(line?.segments)
          ? line.segments
          .map((segment) => segment?.text ?? "")
          .join("")
          .trim()
          : safeString(line?.text);

          return {
            time,
            text
          };
        })
        .filter(
          (line) =>
          Number.isFinite(line.time) &&
          line.time >= 0 &&
          line.text
        )
        .sort((a, b) => a.time - b.time);

        if (lines.length) {
          const lrcText = lines
          .map((line) => {
            const minutes = Math.floor(line.time / 60);
            const seconds = Math.floor(line.time % 60);
            const centiseconds = Math.floor(
              (line.time % 1) * 100
            );

            return `[${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(centiseconds).padStart(2, "0")}] ${line.text}`;
          })
          .join("\n");

          return {
            source: entry?.source || "Nuclear",
            text: lrcText,
            synced: true,
            instrumental: false
          };
        }
      }

      if (!firstPlain && (lyr.type === "plain" || lyr.type === "unsynced")) {
        const sections = Array.isArray(lyr.sections) ? lyr.sections : [];

        const plain = sections
        .flatMap((section) =>
          Array.isArray(section?.lines) ? section.lines : []
        )
        .map((line) =>
          Array.isArray(line?.segments)
          ? line.segments
          .map((segment) => segment?.text ?? "")
          .join("")
          .trim()
          : safeString(line?.text)
        )
        .filter(Boolean)
        .join("\n")
        .trim();

        if (plain) {
          firstPlain = {
            source: entry?.source || "Nuclear",
            text: plain,
            synced: false,
            instrumental: false
          };
        }
      }
    }

    if (instrumental) {
      return {
        source: "Nuclear",
        text: "",
        synced: false,
        instrumental: true
      };
    }

    return firstPlain;
  } catch (error) {
    if (error?.name === "AbortError" || signal?.aborted) {
      throw error;
    }

    log("host lyrics lookup failed", error);
    return null;
  }
}

async function fetchLyricsProvider(
  provider,
  target,
  signal
) {
  const { artist, title } = target;

  if (provider === "lrclib") {
    if (Date.now() < lrclibCooldownUntil) {
      return null;
    }

    // exact lookups miss most YouTube uploads; search and pick instead
    const searches = [
      { track_name: title, artist_name: artist },
      { q: `${artist} ${title}` }
    ];

    const items = [];
    let best = null;

    for (const query of searches) {
      const url =
      `https://lrclib.net/api/search?${new URLSearchParams(query).toString()}`;

      let results = null;

      try {
        const response = await api.Http.fetch(url);

        if (response.status === 429 || response.status >= 500) {
          lrclibFailures++;
          lrclibCooldownUntil =
          Date.now() +
          Math.min(
            10 * 60 * 1000,
            15000 * Math.pow(2, lrclibFailures - 1)
          );

          return null;
        }

        if (response.ok) {
          lrclibFailures = 0;
          results = await response.json();
        }
      } catch (error) {
        if (error?.name === "AbortError" || signal?.aborted) {
          throw error;
        }

        log("LRCLIB request failed", url, error);
      }

      if (Array.isArray(results)) {
        results.forEach((result) => {
          items.push({
            title: result.trackName,
            artist: result.artistName,
            duration: Number(result.duration) || 0,
            hasSynced: Boolean(result.syncedLyrics),
            result
          });
        });
      }

      best = pickBestMatch(items, target);

      if (best?.syncFits) {
        break;
      }
    }

    if (!best) {
      return null;
    }

    return {
      source: "LRCLIB",
      synced: best.syncFits
      ? best.item.result.syncedLyrics
      : "",
      plain:
      best.item.result.plainLyrics ||
      stripLrcTimestamps(best.item.result.syncedLyrics)
    };
  }

  if (provider === "netease") {
    const params = new URLSearchParams({
      s: `${artist} ${title}`,
      type: "1",
      limit: "10"
    });

    const search = await fetchJson(
      `https://music.163.com/api/cloudsearch/pc?${params.toString()}`,
      { signal }
    );

    const songs = Array.isArray(search?.result?.songs)
    ? search.result.songs
    : [];

    const best = pickBestMatch(
      songs.map((song) => ({
        title: song.name,
        artist: (song.ar || [])
        .map((entry) => entry?.name)
        .join(" "),
        duration: (Number(song.dt) || 0) / 1000,
        hasSynced: true,
        song
      })),
      target
    );

    if (!best) {
      return null;
    }

    const data = await fetchJson(
      `https://music.163.com/api/song/lyric?id=${best.item.song.id}&lv=-1&kv=-1&tv=-1`,
      { signal }
    );

    const lyric = data?.lrc?.lyric || "";

    return lyric
    ? {
      source: "Netease",
      synced: best.syncFits ? lyric : "",
      plain: stripLrcTimestamps(lyric)
    }
    : null;
  }

  if (provider === "kugou") {
    const params = new URLSearchParams({
      ver: "1",
      man: "yes",
      client: "mobi",
      keyword: `${artist} - ${title}`,
      duration: String(
        Math.round(target.duration * 1000)
      ),
      hash: ""
    });

    const search = await fetchJson(
      `https://krcs.kugou.com/search?${params.toString()}`,
      { signal }
    );

    const candidates = Array.isArray(search?.candidates)
    ? search.candidates
    : [];

    const best = pickBestMatch(
      candidates.map((candidate) => ({
        title: candidate.song,
        artist: candidate.singer,
        duration: (Number(candidate.duration) || 0) / 1000,
        hasSynced: true,
        candidate
      })),
      target
    );

    if (!best) {
      return null;
    }

    const download = new URLSearchParams({
      ver: "1",
      client: "pc",
      id: String(best.item.candidate.id),
      accesskey: String(best.item.candidate.accesskey),
      fmt: "lrc",
      charset: "utf8"
    });

    const data = await fetchJson(
      `https://lyrics.kugou.com/download?${download.toString()}`,
      { signal }
    );

    const lyric = data?.content
    ? decodeBase64Utf8(data.content)
    : "";

    return lyric
    ? {
      source: "Kugou",
      synced: best.syncFits ? lyric : "",
      plain: stripLrcTimestamps(lyric)
    }
    : null;
  }

  if (provider === "genius") {
    const artistPart =
    encodeURIComponent(artist);

    const titlePart =
    encodeURIComponent(title);

    const data = await fetchJson(
      `https://lyrist.vercel.app/api/${artistPart}/${titlePart}`,
      { signal }
    );

    const lyric = data?.lyrics || "";

    return lyric
    ? {
      source: "Genius",
      synced: "",
      plain: lyric
    }
    : null;
  }

  if (provider === "ovh") {
    const data = await fetchJson(
      `https://api.lyrics.ovh/v1/${encodeURIComponent(artist)}/${encodeURIComponent(title)}`,
                                 { signal }
    );

    const lyric = data?.lyrics || "";

    return lyric
    ? {
      source: "Lyrics.ovh",
      synced: "",
      plain: lyric
    }
    : null;
  }

  return null;
}

function clearLyricsState() {
  if (state.lyrics.controller) {
    state.lyrics.controller.abort();
  }

  state.lyrics.controller = null;
  state.lyrics.raw = "";
  state.lyrics.source = "";
  state.lyrics.synced = false;
  state.lyrics.lines = [];
  state.lyrics.activeIndex = -1;
  state.lyrics.loading = false;
  state.lyrics.error = false;
}

async function loadLyrics(track, force = false) {
  if (!track) {
    clearLyricsState();
    renderLyrics();
    return;
  }

  const target =
  buildLyricsTarget(track);

  const key =
  `${target.artist}::${target.title}`.toLowerCase();

  if (!force && state.lyrics.key === key) {
    return;
  }

  const cached = !force
  ? lyricsCache.get(key)
  : null;

  if (cached) {
    state.lyrics.key = key;
    state.lyrics.raw = cached.text;
    state.lyrics.source = cached.source;
    state.lyrics.synced = cached.synced;
    state.lyrics.lines = parseLrc(
      cached.text
    );
    state.lyrics.activeIndex = -1;
    state.lyrics.loading = false;
    state.lyrics.error = false;

    renderLyrics();
    return;
  }

  if (state.lyrics.controller) {
    state.lyrics.controller.abort();
  }

  const requestId =
  ++state.lyrics.requestId;

  const controller =
  new AbortController();

  state.lyrics.controller = controller;
  state.lyrics.key = key;
  state.lyrics.raw = "";
  state.lyrics.source = "";
  state.lyrics.synced = false;
  state.lyrics.lines = [];
  state.lyrics.activeIndex = -1;
  state.lyrics.loading = true;
  state.lyrics.error = false;

  renderLyrics();

  let selected = null;
  let firstPlain = null;

  const mainProvider =
  state.settings.lyricsMainProvider || DEFAULT_SETTINGS.lyricsMainProvider;
  const fallbackProvider =
  state.settings.lyricsFallbackProvider || DEFAULT_SETTINGS.lyricsFallbackProvider;

  const orderedProviders = [];
  for (const id of [mainProvider, fallbackProvider, "nuclear", ...PROVIDER_ORDER]) {
    if (!id || id === "none" || orderedProviders.includes(id)) {
      continue;
    }

    orderedProviders.push(id);
  }

  try {
    for (const provider of orderedProviders) {
      if (
        controller.signal.aborted ||
        requestId !== state.lyrics.requestId
      ) {
        return;
      }

      try {
        let result = null;

        if (provider === "nuclear") {
          const hostResult = await fetchHostLyrics(track, controller.signal);

          if (
            requestId !== state.lyrics.requestId ||
            controller.signal.aborted
          ) {
            return;
          }

          if (hostResult?.instrumental) {
            state.lyrics.controller = null;
            state.lyrics.loading = false;
            state.lyrics.error = false;
            state.lyrics.raw = "";
            state.lyrics.source = hostResult.source || "Nuclear";
            state.lyrics.synced = false;
            state.lyrics.lines = [];

            renderLyrics();
            return;
          }

          if (hostResult?.text) {
            const hostHasSynced = Boolean(
              hostResult.synced &&
              parseLrc(hostResult.text).some(
                (line) => line.time >= 0
              )
            );

            result = {
              source: hostResult.source || "Nuclear",
              synced: hostHasSynced ? hostResult.text : "",
              plain: hostHasSynced
              ? stripLrcTimestamps(hostResult.text)
              : hostResult.text
            };
          }
        } else {
          result = await fetchLyricsProvider(
            provider,
            target,
            controller.signal
          );
        }

        if (!result) {
          continue;
        }

        const hasSynced =
        Boolean(
          result.synced &&
          parseLrc(result.synced).some(
            (line) => line.time >= 0
          )
        );

        if (!selected) {
          const preferred =
          state.settings.preferSynced
          ? result.synced || result.plain
          : result.plain || result.synced;

          if (preferred) {
            selected = {
              source: result.source,
              text: preferred,
              synced: hasSynced &&
              preferred === result.synced
            };
          }
        }

        if (!firstPlain && result.plain) {
          firstPlain = {
            source: result.source,
            text: result.plain,
            synced: false
          };
        }

        if (
          state.settings.preferSynced &&
          hasSynced
        ) {
          selected = {
            source: result.source,
            text: result.synced,
            synced: true
          };

          break;
        }

        if (
          !state.settings.preferSynced &&
          result.plain
        ) {
          selected = {
            source: result.source,
            text: result.plain,
            synced: false
          };

          break;
        }
      } catch (error) {
        if (
          error?.name === "AbortError" ||
          controller.signal.aborted
        ) {
          return;
        }

        log(
          `lyrics provider failed: ${provider}`,
          error
        );
      }
    }
  } catch (error) {
    if (error?.name === "AbortError") {
      return;
    }

    log("lyrics request failed", error);
  }

  if (
    requestId !== state.lyrics.requestId ||
    controller.signal.aborted
  ) {
    return;
  }

  state.lyrics.controller = null;
  state.lyrics.loading = false;

  if (!selected) {
    selected = firstPlain;
  }

  if (!selected) {
    state.lyrics.error = false;
    state.lyrics.raw = "";
    state.lyrics.source = "";
    state.lyrics.lines = [];

    renderLyrics();
    return;
  }

  state.lyrics.raw = selected.text;
  state.lyrics.source = selected.source;
  state.lyrics.synced = Boolean(
    selected.synced
  );
  state.lyrics.lines = parseLrc(
    selected.text
  );
  state.lyrics.activeIndex = -1;
  state.lyrics.error = false;

  lyricsCache.set(key, selected);

  renderLyrics();
}

// settings

async function registerSettings() {
  if (!api?.Settings?.register) {
    throw new Error(
      "Nuclear Settings API is unavailable."
    );
  }

  await api.Settings.register([
    {
      id: SETTINGS_IDS.AMBIENT_GLOW,
      title: "Ambient artwork glow",
      description:
      "Use the current artwork behind the mini player.",
      category: "Mini Player",
      kind: "boolean",
      default: true,
        widget: {
          type: "toggle"
        }
    },

    {
      id: SETTINGS_IDS.CLEAN_LYRICS,
      title: "Clean lyric headers",
      description:
      "Remove common lyric section and credit headers.",
      category: "Lyrics",
      kind: "boolean",
      default: true,
        widget: {
          type: "toggle"
        }
    },

    {
      id: SETTINGS_IDS.SHOW_BG_COLOR,
      title: "Show artwork background",
      description:
      "Use the current artwork inside the player background.",
      category: "Mini Player",
      kind: "boolean",
      default: true,
        widget: {
          type: "toggle"
        }
    },

    {
      id: SETTINGS_IDS.SHOW_QUEUE,
      title: "Show queue button",
      description:
      "Show access to the queue and playlist panel.",
      category: "Mini Player",
      kind: "boolean",
      default: true,
        widget: {
          type: "toggle"
        }
    },

    {
      id: SETTINGS_IDS.AUTOSCROLL,
      title: "Auto-scroll lyrics",
      description:
      "Keep the active synced lyric line in view.",
      category: "Lyrics",
      kind: "boolean",
      default: true,
        widget: {
          type: "toggle"
        }
    },

    {
      id: SETTINGS_IDS.PREFER_SYNCED,
      title: "Prefer synced lyrics",
      description:
      "Prefer timestamped lyrics when available.",
      category: "Lyrics",
      kind: "boolean",
      default: true,
        widget: {
          type: "toggle"
        }
    },

    {
      id: SETTINGS_IDS.LYRICS_MAIN_PROVIDER,
      title: "Main lyrics provider",
      description:
      "Primary source for lyrics. Nuclear uses installed lyrics plugins/providers.",
      category: "Mini Player",
      kind: "enum",
      options: LYRICS_PROVIDER_OPTIONS,
      default: "nuclear",
        widget: {
          type: "select"
        }
    },

    {
      id: SETTINGS_IDS.LYRICS_FALLBACK_PROVIDER,
      title: "Fallback lyrics provider",
      description:
      "Used when the main provider does not return usable lyrics.",
      category: "Mini Player",
      kind: "enum",
      options: LYRICS_FALLBACK_PROVIDER_OPTIONS,
      default: "lrclib",
        widget: {
          type: "select"
        }
    },

    {
      id: SETTINGS_IDS.THEME_SYNC,
      title: "Sync theme accent",
      description:
      "Match the mini player accent to Nuclear.",
      category: "Mini Player",
      kind: "boolean",
      default: true,
        widget: {
          type: "toggle"
        }
    },

    {
      id: SETTINGS_IDS.FONT_SIZE,
      title: "Lyrics font size",
      description:
      "Set the default size used for lyrics.",
      category: "Lyrics",
      kind: "number",
      default: 16,
        min: 12,
        max: 28,
        step: 1,
        unit: "px",
        widget: {
          type: "slider",
          min: 12,
          max: 28,
          step: 1,
          unit: "px",
          startLabel: "Small",
          endLabel: "Large"
        }
    },

    {
      id: SETTINGS_IDS.LANGUAGE,
      title: "Language",
      description:
      "Change the Mini Player interface language.",
      category: "Mini Player",
      kind: "enum",
      options: LANGUAGE_OPTIONS,
      default: "en",
        widget: {
          type: "select"
        }
    },

    {
      id: SETTINGS_IDS.NUCLEAR_MOBILE_ENABLED,
      title: "Enable Nuclear Mobile handoff",
      description:
      "Show the Nuclear Mobile button and allow sending the current queue/track.",
      category: "Mini Player",
      kind: "boolean",
      default: true,
        widget: {
          type: "toggle"
        }
    },

    {
      id: SETTINGS_IDS.NUCLEAR_MOBILE_PEER,
      title: "Nuclear Mobile peer",
      description:
      "Nuclear Mobile P2P address (host:port) for handoff.",
      category: "Mini Player",
      kind: "string",
      default: "",
        widget: {
          type: "text"
        }
    },

    {
      id: SETTINGS_IDS.NUCLEAR_MOBILE_PIN,
      title: "Nuclear Mobile PIN",
      description:
      "PIN for Nuclear Mobile P2P handoff/remote control.",
      category: "Mini Player",
      kind: "string",
      default: "424242",
        widget: {
          type: "text"
        }
    }
  ]);
}

async function getSetting(id, fallback) {
  try {
    const value =
    await api.Settings.get(id);

    if (
      value === undefined ||
      value === null
    ) {
      return fallback;
    }

    return value;
  } catch (error) {
    log(`failed to read setting ${id}`, error);
    return fallback;
  }
}

async function loadSettings() {
  state.settings.ambientGlow =
  Boolean(
    await getSetting(
      SETTINGS_IDS.AMBIENT_GLOW,
      DEFAULT_SETTINGS.ambientGlow
    )
  );

  state.settings.cleanLyrics =
  Boolean(
    await getSetting(
      SETTINGS_IDS.CLEAN_LYRICS,
      DEFAULT_SETTINGS.cleanLyrics
    )
  );

  state.settings.showBgColor =
  Boolean(
    await getSetting(
      SETTINGS_IDS.SHOW_BG_COLOR,
      DEFAULT_SETTINGS.showBgColor
    )
  );

  state.settings.showQueue =
  Boolean(
    await getSetting(
      SETTINGS_IDS.SHOW_QUEUE,
      DEFAULT_SETTINGS.showQueue
    )
  );

  state.settings.autoscroll =
  Boolean(
    await getSetting(
      SETTINGS_IDS.AUTOSCROLL,
      DEFAULT_SETTINGS.autoscroll
    )
  );

  state.settings.preferSynced =
  Boolean(
    await getSetting(
      SETTINGS_IDS.PREFER_SYNCED,
      DEFAULT_SETTINGS.preferSynced
    )
  );

  state.settings.themeSync =
  Boolean(
    await getSetting(
      SETTINGS_IDS.THEME_SYNC,
      DEFAULT_SETTINGS.themeSync
    )
  );

  state.settings.fontSize = clamp(
    Number(
      await getSetting(
        SETTINGS_IDS.FONT_SIZE,
        DEFAULT_SETTINGS.fontSize
      )
    ) || DEFAULT_SETTINGS.fontSize,
    12,
    28
  );

  const language =
  await getSetting(
    SETTINGS_IDS.LANGUAGE,
    DEFAULT_SETTINGS.language
  );

  state.settings.language =
  TEXT[language]
  ? language
  : DEFAULT_SETTINGS.language;

  state.settings.nuclearMobileEnabled =
  Boolean(
    await getSetting(
      SETTINGS_IDS.NUCLEAR_MOBILE_ENABLED,
      DEFAULT_SETTINGS.nuclearMobileEnabled
    )
  );

  state.settings.nuclearMobilePeer =
  String(
    await getSetting(
      SETTINGS_IDS.NUCLEAR_MOBILE_PEER,
      DEFAULT_SETTINGS.nuclearMobilePeer
    ) || ""
  ).trim();

  state.settings.nuclearMobilePin =
  String(
    await getSetting(
      SETTINGS_IDS.NUCLEAR_MOBILE_PIN,
      DEFAULT_SETTINGS.nuclearMobilePin
    ) || DEFAULT_SETTINGS.nuclearMobilePin
  ).trim() || DEFAULT_SETTINGS.nuclearMobilePin;

  const allowedMainProviders =
  new Set(LYRICS_PROVIDER_OPTIONS.map((option) => option.value));

  const allowedFallbackProviders =
  new Set(LYRICS_FALLBACK_PROVIDER_OPTIONS.map((option) => option.value));

  const mainProvider =
  await getSetting(
    SETTINGS_IDS.LYRICS_MAIN_PROVIDER,
    DEFAULT_SETTINGS.lyricsMainProvider
  );

  state.settings.lyricsMainProvider =
  allowedMainProviders.has(mainProvider)
  ? mainProvider
  : DEFAULT_SETTINGS.lyricsMainProvider;

  const fallbackProvider =
  await getSetting(
    SETTINGS_IDS.LYRICS_FALLBACK_PROVIDER,
    DEFAULT_SETTINGS.lyricsFallbackProvider
  );

  state.settings.lyricsFallbackProvider =
  allowedFallbackProviders.has(fallbackProvider)
  ? fallbackProvider
  : DEFAULT_SETTINGS.lyricsFallbackProvider;
}

function subscribeSetting(id, callback) {
  if (!api?.Settings?.subscribe) {
    return;
  }

  const unsubscribe =
  api.Settings.subscribe(
    id,
    callback
  );

  addCleanup(unsubscribe);
}

function setupSettingSubscriptions() {
  subscribeSetting(
    SETTINGS_IDS.AMBIENT_GLOW,
    (value) => {
      state.settings.ambientGlow =
      Boolean(value);

      applySettings();
    }
  );

  subscribeSetting(
    SETTINGS_IDS.CLEAN_LYRICS,
    (value) => {
      state.settings.cleanLyrics =
      Boolean(value);

      if (state.lyrics.raw) {
        state.lyrics.lines =
        parseLrc(state.lyrics.raw);

        renderLyrics();
      }
    }
  );

  subscribeSetting(
    SETTINGS_IDS.SHOW_BG_COLOR,
    (value) => {
      state.settings.showBgColor =
      Boolean(value);

      applySettings();
    }
  );

  subscribeSetting(
    SETTINGS_IDS.SHOW_QUEUE,
    (value) => {
      state.settings.showQueue =
      Boolean(value);

      if (!state.settings.showQueue) {
        closeQueue();
      }

      applySettings();
    }
  );

  subscribeSetting(
    SETTINGS_IDS.AUTOSCROLL,
    (value) => {
      state.settings.autoscroll =
      Boolean(value);
    }
  );

  subscribeSetting(
    SETTINGS_IDS.PREFER_SYNCED,
    (value) => {
      const changed =
      state.settings.preferSynced !==
      Boolean(value);

      state.settings.preferSynced =
      Boolean(value);

      if (changed && state.track) {
        loadLyrics(
          state.track,
          true
        );
      }
    }
  );

  subscribeSetting(
    SETTINGS_IDS.THEME_SYNC,
    (value) => {
      state.settings.themeSync =
      Boolean(value);

      applySettings();

      if (state.settings.themeSync) {
        updateTheme();
      }
    }
  );

  subscribeSetting(
    SETTINGS_IDS.FONT_SIZE,
    (value) => {
      state.settings.fontSize = clamp(
        Number(value) || 16,
                                      12,
                                      28
      );

      applySettings();
      renderLyrics();
    }
  );

  subscribeSetting(
    SETTINGS_IDS.LANGUAGE,
    (value) => {
      if (!TEXT[value]) {
        return;
      }

      state.settings.language = value;

      renderInterfaceText();
      renderQueuePanel();
      renderLyrics();
      syncDetachedPlayer();
    }
  );

  subscribeSetting(
    SETTINGS_IDS.NUCLEAR_MOBILE_ENABLED,
    (value) => {
      state.settings.nuclearMobileEnabled = Boolean(value);
      applySettings();
    }
  );

  subscribeSetting(
    SETTINGS_IDS.NUCLEAR_MOBILE_PEER,
    (value) => {
      state.settings.nuclearMobilePeer = String(value || "").trim();
    }
  );

  subscribeSetting(
    SETTINGS_IDS.NUCLEAR_MOBILE_PIN,
    (value) => {
      state.settings.nuclearMobilePin = String(value || "").trim() || DEFAULT_SETTINGS.nuclearMobilePin;
    }
  );

  subscribeSetting(
    SETTINGS_IDS.LYRICS_MAIN_PROVIDER,
    (value) => {
      const allowed =
      new Set(LYRICS_PROVIDER_OPTIONS.map((option) => option.value));

      if (!allowed.has(value)) {
        return;
      }

      const changed =
      state.settings.lyricsMainProvider !== value;

      state.settings.lyricsMainProvider = value;

      if (changed && state.track) {
        loadLyrics(state.track, true);
      }
    }
  );

  subscribeSetting(
    SETTINGS_IDS.LYRICS_FALLBACK_PROVIDER,
    (value) => {
      const allowed =
      new Set(LYRICS_FALLBACK_PROVIDER_OPTIONS.map((option) => option.value));

      if (!allowed.has(value)) {
        return;
      }

      const changed =
      state.settings.lyricsFallbackProvider !== value;

      state.settings.lyricsFallbackProvider = value;

      if (changed && state.track) {
        loadLyrics(state.track, true);
      }
    }
  );
}

function applySettings() {
  if (!panel) {
    return;
  }

  panel.classList.toggle(
    "nuke-mp-no-glow",
    !state.settings.ambientGlow
  );

  panel.classList.toggle(
    "nuke-mp-no-background",
    !state.settings.showBgColor
  );

  panel.style.setProperty(
    "--nuke-mp-lyrics-size",
    `${state.settings.fontSize}px`
  );

  panel.style.setProperty(
    "--nuke-mp-accent",
    state.accent
  );

  if (queuePanel) {
    queuePanel.style.setProperty(
      "--nuke-mp-accent",
      state.accent
    );
  }

  const queueButton =
  document.getElementById(
    "nuke-mp-queue-button"
  );

  if (queueButton) {
    queueButton.hidden =
    !state.settings.showQueue;
  }

  const mobileHandoffButton =
  document.getElementById(
    "nuke-mp-mobile-handoff-button"
  );

  if (mobileHandoffButton) {
    mobileHandoffButton.hidden =
    !state.settings.nuclearMobileEnabled;
  }

  updateBackgroundArtwork();
  void updateAmbience(state.artwork.url);
}

// player

const ICONS = {
  queue: `
  <svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="M8 6h13"/>
  <path d="M8 12h13"/>
  <path d="M8 18h13"/>
  <path d="M3 6h.01"/>
  <path d="M3 12h.01"/>
  <path d="M3 18h.01"/>
  </svg>
  `,

  lyrics: `
  <svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/>
  <path d="M14 2v6h6"/>
  <path d="M8 13h8"/>
  <path d="M8 17h6"/>
  </svg>
  `,

  copy: `
  <svg viewBox="0 0 24 24" aria-hidden="true">
  <rect x="9" y="9" width="12" height="12" rx="2"/>
  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
  </svg>
  `,

  refresh: `
  <svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="M21 12a9 9 0 1 1-3-6.7"/>
  <path d="M21 4v6h-6"/>
  </svg>
  `,

  fullscreen: `
  <svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="M8 3H5a2 2 0 0 0-2 2v3"/>
  <path d="M16 3h3a2 2 0 0 1 2 2v3"/>
  <path d="M21 16v3a2 2 0 0 1-2 2h-3"/>
  <path d="M3 16v3a2 2 0 0 0 2 2h3"/>
  </svg>
  `,

  exitFullscreen: `
  <svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="M8 3v3a2 2 0 0 1-2 2H3"/>
  <path d="M16 3v3a2 2 0 0 0 2 2h3"/>
  <path d="M21 16h-3a2 2 0 0 0-2 2v3"/>
  <path d="M3 16h3a2 2 0 0 1 2 2v3"/>
  </svg>
  `,

  close: `
  <svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="M18 6 6 18"/>
  <path d="m6 6 12 12"/>
  </svg>
  `,

  detach: `
  <svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="M14 5h5v5"/>
  <path d="m19 5-7 7"/>
  <path d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>
  </svg>
  `,

  attach: `
  <svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="M10 14 3 21"/>
  <path d="M3 16v5h5"/>
  <path d="M14 3h7v7"/>
  <path d="M21 10V4a1 1 0 0 0-1-1h-6"/>
  <path d="M10 21H4a1 1 0 0 1-1-1v-6"/>
  </svg>
  `,

  mobile: `
  <svg viewBox="0 0 24 24" aria-hidden="true">
  <rect x="7" y="2.5" width="10" height="19" rx="2"/>
  <path d="M10 18.5h4"/>
  <path d="M16 8h4"/>
  <path d="m18 6 2 2-2 2"/>
  </svg>
  `,

  play: `
  <svg viewBox="0 0 24 24" aria-hidden="true">
  <path
  d="m8 5 11 7-11 7V5Z"
  fill="currentColor"
  stroke="none"
  />
  </svg>
  `,

  pause: `
  <svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="M7 5v14"/>
  <path d="M17 5v14"/>
  </svg>
  `,

  previous: `
  <svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="m18 5-9 7 9 7V5Z"/>
  <path d="M5 5v14"/>
  </svg>
  `,

  next: `
  <svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="m6 5 9 7-9 7V5Z"/>
  <path d="M19 5v14"/>
  </svg>
  `,

  volume: `
  <svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="M3 10v4h4l5 4V6l-5 4H3Z"/>
  <path d="M16 9a5 5 0 0 1 0 6"/>
  <path d="M19 6a9 9 0 0 1 0 12"/>
  </svg>
  `,

  mute: `
  <svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="M3 10v4h4l5 4V6l-5 4H3Z"/>
  <path d="m17 9 4 4"/>
  <path d="m21 9-4 4"/>
  </svg>
  `,

  back: `
  <svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="m15 18-6-6 6-6"/>
  </svg>
  `,

  remove: `
  <svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="M5 7h14"/>
  <path d="M10 11v6"/>
  <path d="M14 11v6"/>
  <path d="m9 7 1-2h4l1 2"/>
  <path d="M7 7l1 14h8l1-14"/>
  </svg>
  `
};

function buildPlayer() {
  document.getElementById(
    "nuke-mp-panel"
  )?.remove();

  panel = createElement(
    "section",
    "nuke-mp-panel"
  );

  panel.id = "nuke-mp-panel";
  panel.setAttribute(
    "aria-label",
    "Nuclear Mini Player"
  );

  const ambience = createElement(
    "div",
    "nuke-mp-ambience"
  );

  ambience.id = "nuke-mp-ambience";
  ambience.setAttribute("aria-hidden", "true");

  const header = createElement(
    "div",
    "nuke-mp-header"
  );

  const brand = createElement(
    "div",
    "nuke-mp-brand"
  );

  const brandName = createElement(
    "span",
    "nuke-mp-brand-name",
    "nuclear"
  );

  const separator = createElement(
    "span",
    "nuke-mp-brand-separator",
    "|"
  );

  const brandMode = createElement(
    "span",
    "nuke-mp-brand-mode"
  );

  brandMode.id =
  "nuke-mp-brand-mode";

    brand.append(
      brandName,
      separator,
      brandMode
    );

    const headerActions = createElement(
      "div",
      "nuke-mp-header-actions"
    );

    const detach = createButton(
      "nuke-mp-icon-button",
      text("detach"),
                                ICONS.detach
    );

    detach.id =
    "nuke-mp-detach-button";

    const mobileHandoff = createButton(
      "nuke-mp-icon-button",
      text("sendToMobile"),
      ICONS.mobile
    );

    mobileHandoff.id =
    "nuke-mp-mobile-handoff-button";

      const fullscreen = createButton(
        "nuke-mp-icon-button",
        text("fullscreen"),
                                      ICONS.fullscreen
      );

      fullscreen.id =
      "nuke-mp-fullscreen-button";

        const close = createButton(
          "nuke-mp-icon-button",
          text("close"),
                                   ICONS.close
        );

        close.id =
        "nuke-mp-close-button";

          headerActions.append(
            mobileHandoff,
            detach,
            fullscreen,
            close
          );

          header.append(
            brand,
            headerActions
          );

          const body = createElement(
            "div",
            "nuke-mp-body"
          );

          const artwork = createElement(
            "div",
            "nuke-mp-artwork"
          );

          artwork.id =
          "nuke-mp-artwork";

            const image = createElement(
              "img",
              "nuke-mp-art-image"
            );

            image.id =
            "nuke-mp-art-image";

              image.alt = "";
              image.draggable = false;
              image.hidden = true;

              const placeholder = createElement(
                "div",
                "nuke-mp-art-placeholder",
                "N"
              );

              artwork.append(
                image,
                placeholder
              );

              const metadata = createElement(
                "div",
                "nuke-mp-metadata"
              );

              const title = createElement(
                "div",
                "nuke-mp-title"
              );

              title.id =
              "nuke-mp-title";

                const artist = createElement(
                  "div",
                  "nuke-mp-artist"
                );

                artist.id =
                "nuke-mp-artist";

                  metadata.append(
                    title,
                    artist
                  );

                  const controls = createElement(
                    "div",
                    "nuke-mp-controls"
                  );

                  const previous = createButton(
                    "nuke-mp-control-button",
                    text("previous"),
                                                ICONS.previous
                  );

                  previous.id =
                  "nuke-mp-previous-button";

                    const play = createButton(
                      "nuke-mp-play-button",
                      text("play"),
                                              ICONS.play
                    );

                    play.id =
                    "nuke-mp-play-button";

                      const next = createButton(
                        "nuke-mp-control-button",
                        text("next"),
                                                ICONS.next
                      );

                      next.id =
                      "nuke-mp-next-button";

                        controls.append(
                          previous,
                          play,
                          next
                        );

                        const progress = createElement(
                          "div",
                          "nuke-mp-progress"
                        );

                        const currentTime = createElement(
                          "span",
                          "nuke-mp-time",
                          "0:00"
                        );

                        currentTime.id =
                        "nuke-mp-current-time";

                          const seek = createElement(
                            "input",
                            "nuke-mp-seek"
                          );

                          seek.id =
                          "nuke-mp-seek";

                            seek.type = "range";
                            seek.min = "0";
                            seek.max = "0";
                            seek.value = "0";
                            seek.step = "0.01";
                            seek.setAttribute(
                              "aria-label",
                              "Seek"
                            );

                            const duration = createElement(
                              "span",
                              "nuke-mp-time",
                              "0:00"
                            );

                            duration.id =
                            "nuke-mp-duration";

                              progress.append(
                                currentTime,
                                seek,
                                duration
                              );

                              body.append(
                                artwork,
                                metadata,
                                controls,
                                progress
                              );

                              const footer = createElement(
                                "div",
                                "nuke-mp-footer"
                              );

                              const footerLeft = createElement(
                                "div",
                                "nuke-mp-footer-left"
                              );

                              const footerRight = createElement(
                                "div",
                                "nuke-mp-footer-right"
                              );

                              const volume = createButton(
                                "nuke-mp-icon-button",
                                text("mute"),
                                                          ICONS.volume
                              );

                              volume.id =
                              "nuke-mp-volume-button";

                              const volumeSlider = createElement(
                                "input",
                                "nuke-mp-volume-slider"
                              );

                              volumeSlider.type = "range";
                              volumeSlider.id = "nuke-mp-volume-slider";
                              volumeSlider.min = "0";
                              volumeSlider.max = "1";
                              volumeSlider.step = "0.01";
                              volumeSlider.value = String(state.lastVolume || 0.8);
                              volumeSlider.setAttribute("aria-label", "Volume");

                                const lyrics = createButton(
                                  "nuke-mp-icon-button",
                                  text("lyrics"),
                                                            ICONS.lyrics
                                );

                                lyrics.id =
                                "nuke-mp-lyrics-button";

                                  const queue = createButton(
                                    "nuke-mp-icon-button",
                                    text("queue"),
                                                             ICONS.queue
                                  );

                                  queue.id =
                                  "nuke-mp-queue-button";

                                    footerLeft.append(volume, volumeSlider);
                                    footerRight.append(
                                      lyrics,
                                      queue
                                    );

                                    footer.append(
                                      footerLeft,
                                      footerRight
                                    );

                                    const lyricsPanel =
                                    buildLyricsPanel();

                                    panel.append(
                                      ambience,
                                      header,
                                      body,
                                      footer,
                                      lyricsPanel
                                    );

                                    document.body.appendChild(panel);

                                    state.ui = {
                                    playing: null,
                                    muted: null,
                                    progress: ""
                                    };

                                    bindPlayerEvents();
                                    applySettings();
                                    renderInterfaceText();
}

function buildLyricsPanel() {
  const wrapper = createElement(
    "section",
    "nuke-mp-lyrics-panel"
  );

  wrapper.id =
  "nuke-mp-lyrics-panel";

    const toolbar = createElement(
      "div",
      "nuke-mp-lyrics-toolbar"
    );

    const heading = createElement(
      "div",
      "nuke-mp-lyrics-heading"
    );

    const title = createElement(
      "span",
      "nuke-mp-lyrics-title",
      text("lyrics")
    );

    title.id =
    "nuke-mp-lyrics-title";

      const source = createElement(
        "span",
        "nuke-mp-lyrics-source"
      );

      source.id =
      "nuke-mp-lyrics-source";

        heading.append(
          title,
          source
        );

        const actions = createElement(
          "div",
          "nuke-mp-lyrics-actions"
        );

        const decrease = createButton(
          "nuke-mp-icon-button",
          text("decreaseText"),
                                      `<span class="nuke-mp-text-button">A−</span>`
        );

        decrease.id =
        "nuke-mp-lyrics-decrease";

          const increase = createButton(
            "nuke-mp-icon-button",
            text("increaseText"),
                                        `<span class="nuke-mp-text-button">A+</span>`
          );

          increase.id =
          "nuke-mp-lyrics-increase";

            const copy = createButton(
              "nuke-mp-icon-button",
              text("copy"),
                                      ICONS.copy
            );

            copy.id =
            "nuke-mp-lyrics-copy";

              const refresh = createButton(
                "nuke-mp-icon-button",
                text("refresh"),
                                           ICONS.refresh
              );

              refresh.id =
              "nuke-mp-lyrics-refresh";

                const close = createButton(
                  "nuke-mp-icon-button",
                  text("close"),
                                           ICONS.close
                );

                close.id =
                "nuke-mp-lyrics-close";

                  actions.append(
                    decrease,
                    increase,
                    copy,
                    refresh,
                    close
                  );

                  toolbar.append(
                    heading,
                    actions
                  );

                  const body = createElement(
                    "div",
                    "nuke-mp-lyrics-body"
                  );

                  body.id =
                  "nuke-mp-lyrics-body";

                    wrapper.append(
                      toolbar,
                      body
                    );

                    return wrapper;
}

function bindPlayerEvents() {
  document
  .getElementById(
    "nuke-mp-previous-button"
  )
  ?.addEventListener(
    "click",
    playPrevious
  );

  document
  .getElementById(
    "nuke-mp-play-button"
  )
  ?.addEventListener(
    "click",
    togglePlayback
  );

  document
  .getElementById(
    "nuke-mp-next-button"
  )
  ?.addEventListener(
    "click",
    playNext
  );

  document
  .getElementById(
    "nuke-mp-volume-button"
  )
  ?.addEventListener(
    "click",
    toggleMute
  );

  const volumeSliderEl =
  document.getElementById(
    "nuke-mp-volume-slider"
  );

  volumeSliderEl?.addEventListener(
    "input",
    (event) => {
      setVolume(event.target?.value, { lightweight: true });
    }
  );

  volumeSliderEl?.addEventListener(
    "change",
    (event) => {
      setVolume(event.target?.value);
    }
  );

  document
  .getElementById(
    "nuke-mp-queue-button"
  )
  ?.addEventListener(
    "click",
    toggleQueue
  );

  document
  .getElementById(
    "nuke-mp-lyrics-button"
  )
  ?.addEventListener(
    "click",
    toggleLyrics
  );

  document
  .getElementById(
    "nuke-mp-close-button"
  )
  ?.addEventListener(
    "click",
    hidePlayer
  );

  document
  .getElementById(
    "nuke-mp-fullscreen-button"
  )
  ?.addEventListener(
    "click",
    toggleFullscreen
  );

  document
  .getElementById(
    "nuke-mp-detach-button"
  )
  ?.addEventListener(
    "click",
    toggleDetachedPlayer
  );

  document
  .getElementById(
    "nuke-mp-mobile-handoff-button"
  )
  ?.addEventListener(
    "click",
    sendToNuclearMobile
  );

  document
  .getElementById(
    "nuke-mp-lyrics-close"
  )
  ?.addEventListener(
    "click",
    closeLyrics
  );

  document
  .getElementById(
    "nuke-mp-lyrics-copy"
  )
  ?.addEventListener(
    "click",
    copyLyrics
  );

  document
  .getElementById(
    "nuke-mp-lyrics-refresh"
  )
  ?.addEventListener(
    "click",
    refreshLyrics
  );

  document
  .getElementById(
    "nuke-mp-lyrics-decrease"
  )
  ?.addEventListener(
    "click",
    () => changeFontSize(-1)
  );

  document
  .getElementById(
    "nuke-mp-lyrics-increase"
  )
  ?.addEventListener(
    "click",
    () => changeFontSize(1)
  );

  const seek =
  document.getElementById(
    "nuke-mp-seek"
  );

  seek?.addEventListener(
    "pointerdown",
    () => {
      seek.dataset.dragging = "true";
    }
  );

  // a pointercancel that never resets would leave the progress bar
  // frozen forever after a canceled touch or stylus grab
  seek?.addEventListener(
    "pointercancel",
    () => {
      seek.dataset.dragging = "false";
    }
  );

  seek?.addEventListener(
    "pointerup",
    () => {
      seek.dataset.dragging = "false";
    }
  );

  seek?.addEventListener(
    "change",
    () => {
      seek.dataset.dragging = "false";

      const value = Number(
        seek.value
      );

      if (!Number.isFinite(value)) {
        return;
      }

      seekTo(value);
    }
  );

  const header =
  panel?.querySelector(
    ".nuke-mp-header"
  );

  header?.addEventListener(
    "dblclick",
    (event) => {
      if (
        event.target.closest("button")
      ) {
        return;
      }

      toggleFullscreen();
    }
  );

  header?.addEventListener(
    "pointerdown",
    startDragging
  );

  header?.addEventListener(
    "pointermove",
    moveDragging
  );

  header?.addEventListener(
    "pointerup",
    stopDragging
  );

  header?.addEventListener(
    "pointercancel",
    stopDragging
  );

  const outsideClickHandler =
  (event) => {
    if (!state.queueOpen) {
      return;
    }

    if (
      queuePanel?.contains(event.target) ||
      panel?.contains(event.target)
    ) {
      return;
    }

    closeQueue();
  };

  document.addEventListener(
    "pointerdown",
    outsideClickHandler,
    true
  );

  addCleanup(() =>
  document.removeEventListener(
    "pointerdown",
    outsideClickHandler,
    true
  )
  );

  const keyboardHandler =
  (event) => {
    if (event.key !== "Escape") {
      return;
    }

    if (state.queueOpen) {
      closeQueue();
      return;
    }

    if (state.lyricsOpen) {
      closeLyrics();
      return;
    }

    if (state.fullscreen) {
      state.fullscreen = false;
      applyFullscreen();
    }
  };

  window.addEventListener(
    "keydown",
    keyboardHandler
  );

  addCleanup(() =>
  window.removeEventListener(
    "keydown",
    keyboardHandler
  )
  );
}

function startDragging(event) {
  if (
    event.button !== 0 ||
    event.target.closest("button") ||
    state.fullscreen ||
    state.hidden
  ) {
    return;
  }

  state.dragging = true;
  state.dragStartX =
  event.clientX -
  state.dragOffsetX;

  state.dragStartY =
  event.clientY -
  state.dragOffsetY;

  // drag clamping works from the rect at grab time; translate is
  // relative to the un-translated base, so keep the grab-time values
  state.dragRect =
  panel.getBoundingClientRect();

  state.dragGrabX =
  state.dragOffsetX;

  state.dragGrabY =
  state.dragOffsetY;

  try {
    event.currentTarget.setPointerCapture(
      event.pointerId
    );
  } catch (_) {}
}

function moveDragging(event) {
  if (!state.dragging) {
    return;
  }

  // translate is applied on top of the panel's fixed base, and the
  // grabbed rect already contains the grab-time translate - so clamp
  // the translate around the rect with a margin kept on screen
  const rect = state.dragRect;

  if (!rect) {
    return;
  }

  const width =
  rect.width ||
  panel.offsetWidth ||
  430;

  const height =
  rect.height ||
  panel.offsetHeight ||
  188;

  const offsetX = clamp(
    event.clientX - state.dragStartX,
    state.dragGrabX + 120 - width - rect.left,
    state.dragGrabX +
    window.innerWidth -
    120 -
    rect.left
  );

  const offsetY = clamp(
    event.clientY - state.dragStartY,
    state.dragGrabY + 60 - height - rect.top,
    state.dragGrabY +
    window.innerHeight -
    60 -
    rect.top
  );

  state.dragOffsetX = offsetX;

  state.dragOffsetY = offsetY;

  panel.style.translate =
  `${offsetX}px ${offsetY}px`;
}

function stopDragging(event) {
  if (!state.dragging) {
    return;
  }

  state.dragging = false;

  try {
    event.currentTarget.releasePointerCapture(
      event.pointerId
    );
  } catch (_) {}
}

function updateTrackUI() {
  const title =
  document.getElementById(
    "nuke-mp-title"
  );

  const artist =
  document.getElementById(
    "nuke-mp-artist"
  );

  if (!title || !artist) {
    return;
  }

  const hasTrack =
  Boolean(state.track);

  title.textContent =
  hasTrack
  ? state.track.displayTitle
  : text("nothingPlaying");

  artist.textContent =
  hasTrack
  ? state.track.displayArtist
  : text("pickTrack");

  panel?.classList.toggle(
    "nuke-mp-idle",
    !hasTrack
  );

  const image =
  document.getElementById(
    "nuke-mp-art-image"
  );

  if (image) {
    image.alt =
    state.track?.displayTitle || "";
  }

  updateBackgroundArtwork();
}

function updatePlaybackUI() {
  const play =
  document.getElementById(
    "nuke-mp-play-button"
  );

  if (play) {
    const playing =
    state.playback.status === "playing";

    if (state.ui.playing !== playing) {
      state.ui.playing =
      playing;

      play.innerHTML =
      playing
      ? ICONS.pause
      : ICONS.play;

      play.setAttribute(
        "aria-label",
        playing
        ? text("pause")
        : text("play")
      );

      play.title =
      playing
      ? text("pause")
      : text("play");
    }
  }

  updateProgressUI();

  const volume =
  document.getElementById(
    "nuke-mp-volume-button"
  );

  if (!volume) {
    return;
  }

  const audio =
  getAudioElement();

  if (audio && state.audioVolumeBoundEl !== audio) {
    if (state.audioVolumeBoundEl && state.audioVolumeHandler) {
      try {
        state.audioVolumeBoundEl.removeEventListener(
          "volumechange",
          state.audioVolumeHandler
        );
      } catch (_) {}
    }

    state.audioVolumeHandler = () => {
      updatePlaybackUI();
    };

    state.audioVolumeBoundEl = audio;

    try {
      audio.addEventListener(
        "volumechange",
        state.audioVolumeHandler
      );
    } catch (_) {}
  }

  const muted =
  Boolean(
    audio?.muted ||
    audio?.volume === 0
  );

  if (state.ui.muted !== muted) {
    state.ui.muted =
    muted;

    volume.innerHTML =
    muted
    ? ICONS.mute
    : ICONS.volume;

    volume.setAttribute(
      "aria-label",
      muted
      ? text("unmute")
      : text("mute")
    );

    volume.title =
    muted
    ? text("unmute")
    : text("mute");
  }

  const volumeSlider =
  document.getElementById(
    "nuke-mp-volume-slider"
  );

  if (volumeSlider && !volumeSyncTimer) {
    const effectiveVolume = muted ? 0 : clamp(Number(audio?.volume), 0, 1);
    const sliderValue = String(Number.isFinite(effectiveVolume) ? effectiveVolume : 0);

    if (volumeSlider.value !== sliderValue) {
      volumeSlider.value = sliderValue;
    }

    const pct = `${(Number(sliderValue) * 100).toFixed(2)}%`;
    volumeSlider.style.setProperty("--nuke-mp-volume-progress", pct);
  }

  // lockscreen and media keys read this; staying silent makes
  // Windows show the wrong play state
  if ("mediaSession" in navigator) {
    try {
      navigator.mediaSession.playbackState =
      state.playback.status === "playing"
      ? "playing"
      : "paused";
    } catch (_) {}
  }
}

function updateProgressUI() {
  const seek =
  document.getElementById(
    "nuke-mp-seek"
  );

  const current =
  document.getElementById(
    "nuke-mp-current-time"
  );

  const duration =
  document.getElementById(
    "nuke-mp-duration"
  );

  if (!seek || !current || !duration) {
    return;
  }

  const total =
  state.playback.duration ||
  state.track?.duration ||
  0;

  const max =
  String(total);

  if (seek.max !== max) {
    seek.max = max;
  }

  if (
    seek.dataset.dragging !== "true"
  ) {
    const value =
    String(
      clamp(
        state.playback.seek,
        0,
        total || state.playback.seek
      )
    );

    if (seek.value !== value) {
      seek.value = value;
    }
  }

  const currentText =
  formatTime(state.playback.seek);

  if (current.textContent !== currentText) {
    current.textContent =
    currentText;
  }

  const durationText =
  formatTime(total);

  if (duration.textContent !== durationText) {
    duration.textContent =
    durationText;
  }

  const percentage =
  total > 0
  ? clamp(
    (state.playback.seek / total) * 100,
          0,
          100
  )
  : 0;

  const progress =
  `${percentage}%`;

  if (state.ui.progress !== progress) {
    state.ui.progress =
    progress;

    seek.style.setProperty(
      "--nuke-mp-progress",
      progress
    );
  }

  syncDetachedPlayer();
}

function renderInterfaceText() {
  if (!panel) {
    return;
  }

  // labels that depend on live playback state must recompute here so
  // a language switch actually translates them
  const audio =
  getAudioElement();

  const muted =
  Boolean(audio?.muted || audio?.volume === 0);

  const playing =
  state.playback.status === "playing";

  const mapping = [
    [
      "nuke-mp-detach-button",
      isDetachedPlayerOpen()
      ? text("attach")
      : text("detach")
    ],
    [
      "nuke-mp-fullscreen-button",
      state.fullscreen
      ? text("exitFullscreen")
      : text("fullscreen")
    ],
    [
      "nuke-mp-close-button",
      text("close")
    ],
    [
      "nuke-mp-previous-button",
      text("previous")
    ],
    [
      "nuke-mp-play-button",
      playing
      ? text("pause")
      : text("play")
    ],
    [
      "nuke-mp-next-button",
      text("next")
    ],
    [
      "nuke-mp-volume-button",
      muted
      ? text("unmute")
      : text("mute")
    ],
    [
      "nuke-mp-lyrics-button",
      text("lyrics")
    ],
    [
      "nuke-mp-queue-button",
      text("queue")
    ],
    [
      "nuke-mp-lyrics-decrease",
      text("decreaseText")
    ],
    [
      "nuke-mp-lyrics-increase",
      text("increaseText")
    ],
    [
      "nuke-mp-lyrics-copy",
      text("copy")
    ],
    [
      "nuke-mp-lyrics-refresh",
      text("refresh")
    ],
    [
      "nuke-mp-lyrics-close",
      text("close")
    ],
    [
      "nuke-mp-mobile-handoff-button",
      text("sendToMobile")
    ]
  ];

  for (const [id, label] of mapping) {
    const element =
    document.getElementById(id);

    if (!element) {
      continue;
    }

    element.setAttribute(
      "aria-label",
      label
    );

    element.title = label;
  }

  const detachButton = document.getElementById("nuke-mp-detach-button");
  if (detachButton) {
    const detachedOpen = isDetachedPlayerOpen();
    detachButton.setAttribute("aria-pressed", detachedOpen ? "true" : "false");
    detachButton.innerHTML = detachedOpen ? ICONS.attach : ICONS.detach;
  }

  const mode =
  document.getElementById(
    "nuke-mp-brand-mode"
  );

  if (mode) {
    mode.textContent =
    text("player");
  }

  const lyricsTitle =
  document.getElementById(
    "nuke-mp-lyrics-title"
  );

  if (lyricsTitle) {
    lyricsTitle.textContent =
    text("lyrics");
  }

  renderInterfaceSource();

  // forget the cached states: updatePlaybackUI rebuilds icon and
  // labels in the fresh language instead of skipping as unchanged
  state.ui.playing = null;

  state.ui.muted = null;

  updatePlaybackUI();
}

function renderInterfaceSource() {
  const source =
  document.getElementById(
    "nuke-mp-lyrics-source"
  );

  if (!source) {
    return;
  }

  source.textContent =
  state.lyrics.source
  ? `${text("source")}: ${state.lyrics.source}`
  : "";
}

function hidePlayer() {
  state.hidden = true;
  state.fullscreen = false;
  applyFullscreen();
  panel?.classList.add(
    "nuke-mp-hidden"
  );
  closeQueue();
  closeLyrics();

  if (state.animationFrame) {
    cancelAnimationFrame(
      state.animationFrame
    );

    state.animationFrame =
    null;
  }
}

function showPlayer() {
  state.hidden = false;
  panel?.classList.remove(
    "nuke-mp-hidden"
  );

  updatePlaybackUI();
  updateActiveLyric();

  if (
    state.playback.status ===
    "playing" &&
    !state.animationFrame
  ) {
    startPlaybackAnimation();
  }
}

function toggleFullscreen() {
  state.fullscreen =
  !state.fullscreen;

  applyFullscreen();
}

function applyFullscreen() {
  panel?.classList.toggle(
    "nuke-mp-fullscreen",
    state.fullscreen
  );

  queuePanel?.classList.toggle(
    "nuke-mp-queue-fullscreen",
    state.fullscreen
  );

  // a drag offset or a pasted-around position would fight the mode
  // switch: hand the position back to the class rules every time
  if (panel) {
    panel.style.translate = "";

    state.dragging = false;

    state.dragOffsetX = 0;

    state.dragOffsetY = 0;
  }

  if (queuePanel) {
    queuePanel.style.left = "";

    queuePanel.style.top = "";

    queuePanel.style.right = "";
  }

  const fullscreen =
  document.getElementById(
    "nuke-mp-fullscreen-button"
  );

  if (fullscreen) {
    const label =
    state.fullscreen
    ? text("exitFullscreen")
    : text("fullscreen");

    fullscreen.setAttribute(
      "aria-label",
      label
    );

    fullscreen.title =
    label;

    fullscreen.innerHTML =
    state.fullscreen
    ? ICONS.exitFullscreen
    : ICONS.fullscreen;
  }
}

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function readPlaybackState() {
  try {
    return await api?.Playback?.getState?.();
  } catch (error) {
    log(
      "playback state read failed",
      error
    );

    return null;
  }
}

/*
 * Nuclear 1.51.x silently ignores Playback.toggle() when the current queue
 * item has no mounted audio source. This happens, for example, after a
 * restart or after a queue item is selected without resolving its stream.
 *
 * Re-selecting the current index is a no-op in the host, so insert a fresh
 * copy of the current track right after it, jump to that copy (which makes
 * the host resolve and mount it), then drop the stale original. This works
 * for a queue of any length without touching the other tracks.
 */
async function restartCurrentItem() {
  try {
    const queue =
    await api?.Queue?.getQueue?.();

    const items =
    Array.isArray(queue?.items)
    ? queue.items
    : [];

    const index =
    Number.isInteger(
      queue?.currentIndex
    )
    ? queue.currentIndex
    : -1;

    const item =
    items[index];

    if (
      !item?.track ||
      index < 0
    ) {
      return false;
    }

    await api.Queue.addNext(
      [item.track.raw || item.track]
    );

    await api.Queue.goToIndex(
      index + 1
    );

    await wait(220);

    try {
      if (api.Queue.removeByIds) {
        await api.Queue.removeByIds(
          [item.id]
        );
      } else if (api.Queue.removeByIndices) {
        await api.Queue.removeByIndices(
          [index]
        );
      }
    } catch (error) {
      log(
        "could not drop the stale queue item",
        error
      );
    }

    return true;
  } catch (error) {
    log(
      "playback restart failed",
      error
    );

    return false;
  }
}

async function sendToNuclearMobile() {
  if (!state.settings.nuclearMobileEnabled) {
    return;
  }

  const peer = String(state.settings.nuclearMobilePeer || "").trim();
  const pin = String(state.settings.nuclearMobilePin || "").trim() || "424242";
  if (!peer) {
    setToast(text("handoffNoPeer"));
    return;
  }

  const queue = state.queue || { items: [], currentIndex: -1 };
  const items = Array.isArray(queue.items) ? queue.items : [];
  const idx = Number.isInteger(queue.currentIndex) ? queue.currentIndex : -1;
  const current = idx >= 0 ? items[idx] : null;
  if (!current) {
    setToast(text("handoffNoTrack"));
    return;
  }

  const start = Math.max(0, idx - 5);
  const slice = items.slice(start, start + 35);
  const tracks = slice.map((item) => item?.track || item).filter(Boolean);
  const relIndex = Math.max(0, idx - start);
  const seekSec = Math.max(0, Number(state.playback?.seek) || 0);
  const isPlaying = state.playback?.status === "playing";

  const base = peer.replace(/\/+$/, "");
  const url = /^https?:\/\//i.test(base)
    ? `${base}/api/p2p/handoff`
    : `http://${base}/api/p2p/handoff`;

  try {
    const res = await fetchJson(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-nuclear-pin": pin
      },
      body: JSON.stringify({ tracks, currentIndex: relIndex, seekSec, isPlaying })
    });

    if (!res) {
      throw new Error("handoff failed");
    }

    if (api?.Playback?.pause) {
      try { await api.Playback.pause(); } catch (_) {}
    } else if (isPlaying) {
      await togglePlayback();
    }
    setToast(text("handoffSent"));
  } catch (error) {
    log("nuclear-mobile handoff failed", error);
    setToast(text("handoffFailed"));
  }
}

async function togglePlayback() {
  const playback =
  api?.Playback;

  if (!playback?.toggle) {
    const audio =
    getAudioElement();

    if (audio) {
      try {
        if (audio.paused) {
          await audio.play();
        } else {
          audio.pause();
        }
      } catch (_) {}

      state.playback.status =
      audio.paused
      ? "paused"
      : "playing";

      updatePlaybackUI();
    }

    return;
  }

  const canReadState =
  typeof playback.getState ===
  "function";

  const before =
  canReadState
  ? await readPlaybackState()
  : null;

  const shouldPause =
  (before?.status ??
  state.playback.status) ===
  "playing";

  let toggleFailed = false;

  try {
    await playback.toggle();
  } catch (error) {
    toggleFailed = true;

    log(
      "playback toggle failed",
      error
    );
  }

  if (shouldPause) {
    updatePlaybackUI();
    syncDetachedPlayer();

    return;
  }

  if (!canReadState) {
    if (toggleFailed) {
      const audio =
      getAudioElement();

      if (audio) {
        try {
          if (audio.paused) {
            await audio.play();
          } else {
            audio.pause();
          }
        } catch (_) {}

        state.playback.status =
        audio.paused
        ? "paused"
        : "playing";
      }
    }

    updatePlaybackUI();
    syncDetachedPlayer();

    return;
  }

  let after =
  await readPlaybackState();

  if (after?.status === "playing") {
    updatePlaybackUI();
    syncDetachedPlayer();

    return;
  }

  if (
    await restartCurrentItem()
  ) {
    // give the host a moment to resolve and mount the source
    await wait(180);

    try {
      await playback.play?.();
    } catch (_) {}

    after =
    await readPlaybackState();
  }

  if (after?.status !== "playing") {
    const audio =
    getAudioElement();

    if (audio?.paused) {
      try {
        await audio.play();
      } catch (_) {}
    }
  }

  updatePlaybackUI();
  updateProgressUI();
  syncDetachedPlayer();

  after =
  await readPlaybackState();

  const audio =
  getAudioElement();

  if (
    after?.status !== "playing" &&
    (!audio || audio.paused)
  ) {
    log(
      "playback could not be started",
      after?.status ||
      "unknown state"
    );

    showToast(
      text("nothingPlaying")
    );
  }
}

async function playPrevious() {
  if (api?.Queue?.goToPrevious) {
    try {
      await api.Queue.goToPrevious();
      return;
    } catch (error) {
      log(
        "previous track failed",
        error
      );
    }
  }

  if (api?.Playback?.previousTrack) {
    try {
      await api.Playback.previousTrack();
      return;
    } catch (error) {
      log(
        "previous track fallback failed",
        error
      );
    }
  }

  log(
    "Queue.goToPrevious is unavailable"
  );
}

async function playNext() {
  if (api?.Queue?.goToNext) {
    try {
      await api.Queue.goToNext();
      return;
    } catch (error) {
      log(
        "next track failed",
        error
      );
    }
  }

  if (api?.Playback?.nextTrack) {
    try {
      await api.Playback.nextTrack();
      return;
    } catch (error) {
      log(
        "next track fallback failed",
        error
      );
    }
  }

  log(
    "Queue.goToNext is unavailable"
  );
}

function toggleMute() {
  const audio =
  getAudioElement();

  if (!audio) {
    return;
  }

  if (
    audio.muted ||
    audio.volume === 0
  ) {
    audio.muted = false;

    if (audio.volume === 0) {
      audio.volume =
      state.lastVolume || 0.8;
    }

    // without this the icon keeps saying muted until the next
    // playback tick, which never comes while paused
    updatePlaybackUI();

    return;
  }

  state.lastVolume =
  audio.volume || 0.8;

  audio.muted = true;

  updatePlaybackUI();
}

let volumeSyncTimer = null;

function setVolume(value, options = {}) {
  const audio = getAudioElement();

  if (!audio) {
    return;
  }

  const next = clamp(Number(value), 0, 1);

  if (!Number.isFinite(next)) {
    return;
  }

  audio.volume = next;

  if (next > 0) {
    audio.muted = false;
    state.lastVolume = next;
  } else {
    audio.muted = true;
  }

  if (options.lightweight) {
    const volume =
    document.getElementById(
      "nuke-mp-volume-button"
    );

    const muted = Boolean(audio.muted || audio.volume === 0);

    if (volume && state.ui.muted !== muted) {
      state.ui.muted = muted;
      volume.innerHTML = muted ? ICONS.mute : ICONS.volume;
      const label = muted ? text("unmute") : text("mute");
      volume.setAttribute("aria-label", label);
      volume.title = label;
    }

    const volumeSlider =
    document.getElementById(
      "nuke-mp-volume-slider"
    );

    if (volumeSlider) {
      const pct = `${(next * 100).toFixed(2)}%`;
      volumeSlider.style.setProperty("--nuke-mp-volume-progress", pct);
    }

    if (volumeSyncTimer) {
      clearTimeout(volumeSyncTimer);
    }

    volumeSyncTimer = setTimeout(() => {
      volumeSyncTimer = null;
      updatePlaybackUI();
    }, 120);

    return;
  }

  if (volumeSyncTimer) {
    clearTimeout(volumeSyncTimer);
    volumeSyncTimer = null;
  }

  updatePlaybackUI();
}

async function refreshLyrics() {
  if (!state.track) {
    return;
  }

  await loadLyrics(
    state.track,
    true
  );
}

async function changeFontSize(delta) {
  const next = clamp(
    state.settings.fontSize + delta,
    12,
    28
  );

  try {
    await api.Settings.set(
      SETTINGS_IDS.FONT_SIZE,
      next
    );
  } catch (error) {
    log(
      "font size update failed",
      error
    );
  }
}

// lyrics UI

function toggleLyrics() {
  state.lyricsOpen =
  !state.lyricsOpen;

  if (state.lyricsOpen) {
    closeQueue();
  }

  panel?.classList.toggle(
    "nuke-mp-lyrics-open",
    state.lyricsOpen
  );

  renderLyrics();
}

function closeLyrics() {
  state.lyricsOpen = false;

  panel?.classList.remove(
    "nuke-mp-lyrics-open"
  );

  renderLyrics();
}

async function copyLyrics() {
  if (!state.lyrics.raw) {
    return;
  }

  try {
    await navigator.clipboard.writeText(
      state.lyrics.raw.trim()
    );

    showToast(
      text("copied")
    );
  } catch (error) {
    log(
      "clipboard failed",
      error
    );
  }
}

function renderLyricsStatus(message) {
  const body =
  document.getElementById(
    "nuke-mp-lyrics-body"
  );

  if (!body) {
    return;
  }

  body.replaceChildren();

  const status = createElement(
    "div",
    "nuke-mp-lyrics-status",
    message
  );

  body.appendChild(status);
}

function renderLyrics() {
  const lyricsPanel =
  document.getElementById(
    "nuke-mp-lyrics-panel"
  );

  const body =
  document.getElementById(
    "nuke-mp-lyrics-body"
  );

  if (!lyricsPanel || !body) {
    return;
  }

  lyricsPanel.hidden =
  !state.lyricsOpen;

  renderInterfaceSource();

  body.replaceChildren();

  if (!state.track) {
    renderLyricsStatus(
      text("waitingPlayback")
    );

    return;
  }

  if (state.lyrics.loading) {
    renderLyricsStatus(
      text("searchingLyrics")
    );

    return;
  }

  if (state.lyrics.error) {
    renderLyricsStatus(
      text("lyricsUnavailable")
    );

    return;
  }

  if (
    !state.lyrics.raw &&
    !state.lyrics.lines.length
  ) {
    renderLyricsStatus(
      text("noLyrics")
    );

    return;
  }

  if (!state.lyrics.lines.length) {
    const plain = createElement(
      "div",
      "nuke-mp-lyrics-plain",
      state.lyrics.raw
    );

    body.appendChild(plain);
    return;
  }

  const list = createElement(
    "div",
    "nuke-mp-lyrics-list"
  );

  list.style.setProperty(
    "--nuke-mp-lyrics-size",
    `${state.settings.fontSize}px`
  );

  state.lyrics.lines.forEach(
    (line, index) => {
      const element =
      createElement(
        state.lyrics.synced
        ? "button"
        : "div",
        "nuke-mp-lyric-line"
      );

      if (state.lyrics.synced) {
        element.type = "button";
      }

      element.dataset.index =
      String(index);

      element.textContent =
      line.text;

      if (
        index ===
        state.lyrics.activeIndex
      ) {
        element.classList.add(
          "active"
        );
      }

      if (
        state.lyrics.synced &&
        line.time >= 0
      ) {
        element.classList.add(
          "clickable"
        );

        element.addEventListener(
          "click",
          () => {
            seekTo(line.time);
          }
        );
      }

      list.appendChild(
        element
      );
    }
  );

  body.appendChild(list);

  if (
    state.lyrics.synced &&
    state.lyrics.activeIndex >= 0 &&
    state.settings.autoscroll
  ) {
    requestAnimationFrame(
      () => {
        const active =
        list.querySelector(
          ".nuke-mp-lyric-line.active"
        );

        scrollLyricIntoView(active);
      }
    );
  }
}

// Scroll only the lyrics box. scrollIntoView would also scroll the
// panel itself (overflow: hidden still scrolls) and push the header out.
function scrollLyricIntoView(line) {
  const body =
  line?.closest(".nuke-mp-lyrics-body");

  if (!body) {
    return;
  }

  const lineBox = line.getBoundingClientRect();
  const bodyBox = body.getBoundingClientRect();

  body.scrollTo({
    top:
    body.scrollTop +
    (lineBox.top - bodyBox.top) -
    (body.clientHeight - lineBox.height) / 2,
    behavior: "smooth"
  });
}

function updateActiveLyric() {
  if (
    !state.lyrics.synced ||
    !state.lyrics.lines.length
  ) {
    return;
  }

  const nextIndex =
  findCurrentLyric(
    state.lyrics.lines,
    state.playback.seek
  );

  if (
    nextIndex ===
    state.lyrics.activeIndex
  ) {
    return;
  }

  state.lyrics.activeIndex =
  nextIndex;

  const lines =
  panel?.querySelectorAll(
    ".nuke-mp-lyric-line"
  );

  lines?.forEach(
    (element) => {
      element.classList.toggle(
        "active",
        Number(element.dataset.index) ===
        nextIndex
      );
    }
  );

  if (
    !state.lyricsOpen ||
    !state.settings.autoscroll ||
    nextIndex < 0
  ) {
    return;
  }

  const active =
  panel?.querySelector(
    `.nuke-mp-lyric-line[data-index="${nextIndex}"]`
  );

  scrollLyricIntoView(active);
}

async function seekTo(seconds) {
  const target = Number(
    seconds
  );

  if (!Number.isFinite(target)) {
    return;
  }

  const duration =
  state.playback.duration ||
  state.track?.duration ||
  0;

  const value = clamp(
    target,
    0,
    duration || target
  );

  state.playback.seek =
  value;

  state.playback.updatedAt =
  performance.now();

  let seekDone = false;

  try {
    if (api?.Playback?.seekTo) {
      await api.Playback.seekTo(
        value
      );

      seekDone = true;
    }
  } catch (error) {
    log(
      "seek failed",
      error
    );
  }

  if (!seekDone) {
    const audio =
    getAudioElement();

    if (
      audio &&
      Number.isFinite(audio.duration)
    ) {
      audio.currentTime = clamp(
        value,
        0,
        audio.duration
      );
    }
  }

  updateProgressUI();
  updateActiveLyric();
  syncDetachedPlayer();
}

// queue

function normalizeQueue(queue) {
  if (!queue) {
    return {
      items: [],
      currentIndex: -1
    };
  }

  return {
    items: Array.isArray(queue.items)
    ? queue.items
    : [],
    currentIndex:
    Number.isInteger(
      queue.currentIndex
    )
    ? queue.currentIndex
    : -1
  };
}

let queuePanelRenderQueued = false;

function scheduleQueuePanelRender() {
  if (queuePanelRenderQueued) {
    return;
  }

  queuePanelRenderQueued = true;
  requestAnimationFrame(() => {
    queuePanelRenderQueued = false;
    renderQueuePanel();
  });
}

function renderQueuePanel() {
  if (!queuePanel) {
    return;
  }

  queuePanel.hidden =
  !state.queueOpen;

  if (!state.queueOpen) {
    return;
  }

  const title =
  queuePanel.querySelector(
    ".nuke-mp-queue-title"
  );

  if (title) {
    title.textContent =
    state.queueView === "queue"
    ? text("queue")
    : state.selectedPlaylist
    ? state.selectedPlaylist.name
    : text("playlists");
  }

  const queueTab =
  queuePanel.querySelector(
    '[data-nuke-mp-tab="queue"]'
  );

  const playlistTab =
  queuePanel.querySelector(
    '[data-nuke-mp-tab="playlists"]'
  );

  queueTab?.classList.toggle(
    "active",
    state.queueView === "queue"
  );

  playlistTab?.classList.toggle(
    "active",
    state.queueView === "playlists"
  );

  const content =
  queuePanel.querySelector(
    ".nuke-mp-queue-content"
  );

  if (!content) {
    return;
  }

  const nextView =
  state.queueView === "playlists"
  ? (
    state.selectedPlaylist
    ? `playlist:${state.selectedPlaylist.id || state.selectedPlaylist.name || "detail"}`
    : "playlists"
  )
  : "queue";

  const previousView = content.dataset.view || "";
  const savedScrollTop =
  previousView === nextView
  ? content.scrollTop
  : 0;
  content.dataset.view = nextView;
  content._nukeMpRestoreScrollTop = savedScrollTop > 0 ? savedScrollTop : 0;

  if (
    state.queueView === "playlists"
  ) {
    if (state.selectedPlaylist) {
      renderPlaylistDetails(
        content
      );
    } else {
      renderPlaylistList(
        content
      );
    }
  } else {
    renderQueueItems(content);
  }

  if (previousView === nextView && savedScrollTop > 0) {
    requestAnimationFrame(() => {
      if (content.dataset.view === nextView && content._nukeMpRestoreScrollTop) {
        const maxScroll = Math.max(0, content.scrollHeight - content.clientHeight);
        content.scrollTop = Math.min(savedScrollTop, maxScroll);
        content._nukeMpRestoreScrollTop = 0;
      }
    });
  }
}

function createTrackThumb(track, index) {
  const thumb = createElement(
    "span",
    "nuke-mp-list-thumb"
  );

  const number = createElement(
    "span",
    "nuke-mp-list-thumb-number",
    String(index + 1).padStart(2, "0")
  );

  thumb.appendChild(number);

  const artwork =
  typeof track?.artwork === "string"
  ? track.artwork.trim()
  : "";

  if (artwork) {
    const image = createElement(
      "img",
      "nuke-mp-list-thumb-image"
    );

    image.src = artwork;
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";
    image.draggable = false;
    image.addEventListener(
      "error",
      () => image.remove()
    );

    thumb.appendChild(image);
  }

  return thumb;
}

function renderQueueItems(content) {
  content.replaceChildren();

  if (!state.queue.items.length) {
    renderQueueEmpty(
      content,
      text("noQueue")
    );

    return;
  }

  const list = createElement(
    "div",
    "nuke-mp-list"
  );

  const renderRow = (item, index) => {
    const track =
    normalizeTrack(
      item.track
    );

    if (!track) {
      return null;
    }

    const row = createElement(
      "div",
      "nuke-mp-queue-row"
    );

    const main = createElement(
      "button",
      "nuke-mp-queue-main"
    );

    main.type = "button";

    const thumb = createTrackThumb(
      track,
      index
    );

    const info = createElement(
      "span",
      "nuke-mp-list-info"
    );

    const title = createElement(
      "span",
      "nuke-mp-list-title",
      track.displayTitle
    );

    const artist = createElement(
      "span",
      "nuke-mp-list-artist",
      track.displayArtist
    );

    info.append(
      title,
      artist
    );

    if (
      index ===
      state.queue.currentIndex
    ) {
      row.classList.add(
        "current"
      );

      const current =
      createElement(
        "span",
        "nuke-mp-current-badge",
        text("current")
      );

      info.appendChild(
        current
      );
    }

    main.append(
      thumb,
      info
    );

    main.addEventListener(
      "click",
      async () => {
        try {
          await api.Queue.goToIndex(
            index
          );

          closeQueue();
        } catch (error) {
          log(
            "queue navigation failed",
            error
          );
        }
      }
    );

    const remove =
    createButton(
      "nuke-mp-remove-button",
      text("remove"),
                 ICONS.remove
    );

    remove.addEventListener(
      "click",
      async (event) => {
        event.stopPropagation();

        // the row's index was true when it rendered; the queue may
        // have changed since - look the item up again or the
        // removeByIndices fallback could delete a different song
        let currentIndex = item?.id
        ? state.queue.items.findIndex(
          (queueItem) =>
          queueItem?.id === item.id
        )
        : state.queue.items.indexOf(item);

        if (currentIndex < 0) {
          return;
        }

        try {
          if (
            item?.id &&
            api.Queue.removeByIds
          ) {
            await api.Queue.removeByIds(
              [item.id]
            );
          } else if (
            api.Queue.removeByIndices
          ) {
            await api.Queue.removeByIndices(
              [currentIndex]
            );
          }
        } catch (error) {
          log(
            "queue removal failed",
            error
          );
        }
      }
    );

    row.append(
      main,
      remove
    );

    return row;
  };

  content.appendChild(list);

  const footer = createElement(
    "div",
    "nuke-mp-queue-footer"
  );

  const clear = createElement(
    "button",
    "nuke-mp-clear-button",
    text("clearQueue")
  );

  clear.type = "button";

  clear.addEventListener(
    "click",
    async () => {
      try {
        await api.Queue.clearQueue();
      } catch (error) {
        log(
          "clear queue failed",
          error
        );
      }
    }
  );

  footer.appendChild(clear);
  content.appendChild(footer);

  // Render queue rows in chunks to avoid freezing the UI on large queues,
  // especially when opening the queue panel in fullscreen.
  content._nukeMpCancelQueueRender?.();

  const CHUNK_SIZE = 50;
  let rendered = 0;
  let cancelled = false;
  let scrollHandler = null;

  content._nukeMpCancelQueueRender = () => {
    cancelled = true;
    if (scrollHandler) {
      content.removeEventListener("scroll", scrollHandler);
      scrollHandler = null;
    }
  };

  const renderChunk = () => {
    if (cancelled || !content.isConnected) {
      return;
    }

    const fragment = document.createDocumentFragment();
    const limit = Math.min(
      rendered + CHUNK_SIZE,
      state.queue.items.length
    );

    for (let index = rendered; index < limit; index += 1) {
      const row = renderRow(
        state.queue.items[index],
        index
      );

      if (row) {
        fragment.appendChild(row);
      }
    }

    list.appendChild(fragment);
    rendered = limit;

    const restoreTop = Number(content._nukeMpRestoreScrollTop) || 0;
    if (restoreTop > 0) {
      const maxScroll = Math.max(0, content.scrollHeight - content.clientHeight);
      if (maxScroll >= restoreTop || rendered >= state.queue.items.length) {
        content.scrollTop = Math.min(restoreTop, maxScroll);
        content._nukeMpRestoreScrollTop = 0;
      } else {
        requestAnimationFrame(renderChunk);
        return;
      }
    }

    if (rendered < state.queue.items.length) {
      scheduleNextChunk();
    }
  };

  const scheduleNextChunk = () => {
    const remaining = state.queue.items.length - rendered;
    const nearBottom =
      content.scrollTop + content.clientHeight >= content.scrollHeight - 240;

    if (nearBottom || remaining <= CHUNK_SIZE) {
      requestAnimationFrame(renderChunk);
      return;
    }

    scrollHandler = () => {
      if (cancelled || !content.isConnected) {
        content.removeEventListener("scroll", scrollHandler);
        scrollHandler = null;
        return;
      }

      if (
        content.scrollTop + content.clientHeight >=
        content.scrollHeight - 240
      ) {
        content.removeEventListener("scroll", scrollHandler);
        scrollHandler = null;
        requestAnimationFrame(renderChunk);
      }
    };

    content.addEventListener("scroll", scrollHandler, { passive: true });
  };

  requestAnimationFrame(renderChunk);
}

function renderQueueEmpty(
  content,
  message
) {
  const empty = createElement(
    "div",
    "nuke-mp-queue-empty",
    message
  );

  content.appendChild(empty);
}

function renderPlaylistList(content) {
  content.replaceChildren();

  if (state.playlistsLoading) {
    renderQueueEmpty(
      content,
      text("loading")
    );

    return;
  }

  if (!state.playlists.length) {
    renderQueueEmpty(
      content,
      text("noPlaylists")
    );

    return;
  }

  const list = createElement(
    "div",
    "nuke-mp-list"
  );

  state.playlists.forEach(
    (playlist) => {
      const button =
      createElement(
        "button",
        "nuke-mp-playlist-row"
      );

      button.type =
      "button";

    const artwork =
    createElement(
      "div",
      "nuke-mp-playlist-art"
    );

    const artworkLabel =
    createElement(
      "span",
      "nuke-mp-playlist-art-label",
      (playlist.name || "?").trim().charAt(0).toUpperCase() || "?"
    );

    artwork.appendChild(artworkLabel);

    if (
      typeof playlist.artwork ===
      "string" &&
      playlist.artwork
    ) {
      const artworkImage =
      createElement(
        "img",
        "nuke-mp-playlist-art-image"
      );

      artworkImage.src = playlist.artwork;
      artworkImage.alt = "";
      artworkImage.loading = "lazy";
      artworkImage.decoding = "async";
      artworkImage.draggable = false;
      artworkImage.addEventListener(
        "error",
        () => artworkImage.remove()
      );

      artwork.appendChild(artworkImage);
    }

    const info =
    createElement(
      "span",
      "nuke-mp-playlist-info"
    );

    const name =
    createElement(
      "span",
      "nuke-mp-playlist-name",
      playlist.name ||
      "Untitled"
    );

    const count =
    createElement(
      "span",
      "nuke-mp-playlist-count",
      String(
        playlist.itemCount ??
        playlist.items?.length ??
        ""
      )
    );

    info.append(
      name,
      count
    );

    button.append(
      artwork,
      info
    );

    button.addEventListener(
      "click",
      () =>
      openPlaylist(
        playlist.id
      )
    );

    list.appendChild(
      button
    );
    }
  );

  content.appendChild(list);
}

async function loadPlaylists() {
  if (
    !api?.Playlists?.getIndex
  ) {
    return;
  }

  state.playlistsLoading =
  true;

  renderQueuePanel();

  try {
    const index =
    await api.Playlists.getIndex();

    state.playlists =
    Array.isArray(index)
    ? index
    : [];
  } catch (error) {
    log(
      "playlist index failed",
      error
    );

    state.playlists = [];
  } finally {
    state.playlistsLoading =
    false;

    renderQueuePanel();
  }
}

async function openPlaylist(
  playlistId
) {
  if (
    !api?.Playlists?.getPlaylist
  ) {
    return;
  }

  state.playlistsLoading =
  true;

  renderQueuePanel();

  try {
    const playlist =
    await api.Playlists.getPlaylist(
      playlistId
    );

    state.selectedPlaylist =
    playlist;
  } catch (error) {
    log(
      "playlist load failed",
      error
    );

    state.selectedPlaylist =
    null;
  } finally {
    state.playlistsLoading =
    false;

    renderQueuePanel();
  }
}

function renderPlaylistDetails(
  content
) {
  content.replaceChildren();

  if (!state.selectedPlaylist) {
    return;
  }

  const header =
  createElement(
    "div",
    "nuke-mp-playlist-header"
  );

  const back =
  createButton(
    "nuke-mp-back-button",
    text("back"),
               ICONS.back
  );

  const name =
  createElement(
    "span",
    "nuke-mp-playlist-detail-name",
    state.selectedPlaylist.name ||
    "Untitled"
  );

  back.addEventListener(
    "click",
    () => {
      state.selectedPlaylist =
      null;

      renderQueuePanel();
    }
  );

  header.append(
    back,
    name
  );

  content.appendChild(
    header
  );

  const items =
  Array.isArray(
    state.selectedPlaylist.items
  )
  ? state.selectedPlaylist.items
  : [];

  if (!items.length) {
    renderQueueEmpty(
      content,
      text("playlistEmpty")
    );

    return;
  }

  const list =
  createElement(
    "div",
    "nuke-mp-list"
  );

  content.appendChild(list);

  content._nukeMpCancelQueueRender?.();

  const CHUNK_SIZE = 50;
  let rendered = 0;
  let cancelled = false;
  let scrollHandler = null;

  content._nukeMpCancelQueueRender = () => {
    cancelled = true;
    if (scrollHandler) {
      content.removeEventListener("scroll", scrollHandler);
      scrollHandler = null;
    }
  };

  const renderChunk = () => {
    if (cancelled || !content.isConnected) {
      return;
    }

    const fragment = document.createDocumentFragment();
    const limit = Math.min(
      rendered + CHUNK_SIZE,
      items.length
    );

    for (let index = rendered; index < limit; index += 1) {
      const item = items[index];
      const track =
      normalizeTrack(
        item?.track || item
      );

      if (!track) {
        continue;
      }

      const button =
      createElement(
        "button",
        "nuke-mp-playlist-track"
      );

      button.type =
      "button";

      const thumb =
      createTrackThumb(
        track,
        index
      );

      const info =
      createElement(
        "span",
        "nuke-mp-list-info"
      );

      const title =
      createElement(
        "span",
        "nuke-mp-list-title",
        track.displayTitle
      );

      const artist =
      createElement(
        "span",
        "nuke-mp-list-artist",
        track.displayArtist
      );

      info.append(
        title,
        artist
      );

      button.append(
        thumb,
        info
      );

      button.addEventListener(
        "click",
        async () => {
          try {
            await api.Queue.addNext(
              [track.raw]
            );

            showToast(
              text("added")
            );
          } catch (error) {
            log(
              "playlist add failed",
              error
            );
          }
        }
      );

      fragment.appendChild(button);
    }

    list.appendChild(fragment);
    rendered = limit;

    const restoreTop = Number(content._nukeMpRestoreScrollTop) || 0;
    if (restoreTop > 0) {
      const maxScroll = Math.max(0, content.scrollHeight - content.clientHeight);
      if (maxScroll >= restoreTop || rendered >= items.length) {
        content.scrollTop = Math.min(restoreTop, maxScroll);
        content._nukeMpRestoreScrollTop = 0;
      } else {
        requestAnimationFrame(renderChunk);
        return;
      }
    }

    if (rendered < items.length) {
      scheduleNextChunk();
    }
  };

  const scheduleNextChunk = () => {
    const remaining = items.length - rendered;
    const nearBottom =
      content.scrollTop + content.clientHeight >= content.scrollHeight - 240;

    if (nearBottom || remaining <= CHUNK_SIZE) {
      requestAnimationFrame(renderChunk);
      return;
    }

    scrollHandler = () => {
      if (cancelled || !content.isConnected) {
        content.removeEventListener("scroll", scrollHandler);
        scrollHandler = null;
        return;
      }

      if (
        content.scrollTop + content.clientHeight >=
        content.scrollHeight - 240
      ) {
        content.removeEventListener("scroll", scrollHandler);
        scrollHandler = null;
        requestAnimationFrame(renderChunk);
      }
    };

    content.addEventListener("scroll", scrollHandler, { passive: true });
  };

  requestAnimationFrame(renderChunk);
}

function buildQueuePanel() {
  document.getElementById(
    "nuke-mp-queue-panel"
  )?.remove();

  queuePanel =
  createElement(
    "aside",
    "nuke-mp-queue-panel"
  );

  queuePanel.id =
  "nuke-mp-queue-panel";

    queuePanel.hidden =
    true;

    const header =
    createElement(
      "div",
      "nuke-mp-queue-header"
    );

    const title =
    createElement(
      "span",
      "nuke-mp-queue-title",
      text("queue")
    );

    const close =
    createButton(
      "nuke-mp-icon-button",
      text("close"),
                 ICONS.close
    );

    close.addEventListener(
      "click",
      closeQueue
    );

    header.append(
      title,
      close
    );

    const tabs =
    createElement(
      "div",
      "nuke-mp-tabs"
    );

    const queueTab =
    createElement(
      "button",
      "nuke-mp-tab",
      text("queue")
    );

    queueTab.type =
    "button";

      queueTab.dataset.nukeMpTab =
      "queue";

    const playlistTab =
    createElement(
      "button",
      "nuke-mp-tab",
      text("playlists")
    );

    playlistTab.type =
    "button";

      playlistTab.dataset.nukeMpTab =
      "playlists";

    queueTab.addEventListener(
      "click",
      () => {
        state.queueView =
        "queue";

      state.selectedPlaylist =
      null;

      renderQueuePanel();
      }
    );

    playlistTab.addEventListener(
      "click",
      async () => {
        state.queueView =
        "playlists";

      state.selectedPlaylist =
      null;

      renderQueuePanel();

      if (
        !state.playlists.length
      ) {
        await loadPlaylists();
      }
      }
    );

    tabs.append(
      queueTab,
      playlistTab
    );

    const content =
    createElement(
      "div",
      "nuke-mp-queue-content"
    );

    queuePanel.append(
      header,
      tabs,
      content
    );

    queuePanel.style.setProperty(
      "--nuke-mp-accent",
      state.accent
    );

    document.body.appendChild(
      queuePanel
    );

    queuePanel.classList.toggle(
      "nuke-mp-queue-fullscreen",
      state.fullscreen
    );

    makeQueuePanelDraggable(
      queuePanel,
      header
    );
}

function openQueue(force = false) {
  if (!force && !state.settings.showQueue) {
    return;
  }

  closeLyrics();

  state.queueOpen =
  true;

  state.queueView =
  "queue";

  state.selectedPlaylist =
  null;

  panel?.classList.add(
    "nuke-mp-queue-active"
  );

  renderQueuePanel();
}

function toggleQueue() {
  if (!state.settings.showQueue) {
    return;
  }

  if (state.queueOpen) {
    closeQueue();
    return;
  }

  openQueue();
}

function closeQueue() {
  state.queueOpen =
  false;

  state.selectedPlaylist =
  null;

  panel?.classList.remove(
    "nuke-mp-queue-active"
  );

  renderQueuePanel();
}

// playback subscriptions

function handlePlaybackState(
  playback
) {
  if (!playback) {
    return;
  }

  state.playback = {
    status:
    playback.status ||
    "stopped",
    seek:
    Number(playback.seek) || 0,
    duration:
    Number(playback.duration) || 0,
    updatedAt:
    performance.now()
  };

  if (
    state.playback.status ===
    "playing" &&
    !state.hidden
  ) {
    if (!state.animationFrame) {
      startPlaybackAnimation();
    }
  } else if (state.animationFrame) {
    cancelAnimationFrame(
      state.animationFrame
    );

    state.animationFrame =
    null;
  }

  updatePlaybackUI();
  updateActiveLyric();
  syncDetachedPlayer();
}

function handleQueueState(
  queue
) {
  const normalized =
  normalizeQueue(queue);

  state.queue =
  normalized;

  const currentItem =
  state.queue.items[
    state.queue.currentIndex
  ];

  state.queue.currentItemId =
  currentItem?.id || "";

  if (currentItem?.track) {
    const track =
    normalizeTrack(
      currentItem.track
    );

    if (
      !state.track ||
      !sameTrack(
        state.track,
        track
      )
    ) {
      handleTrackChange(
        currentItem.track
      );
    }
  }

  scheduleQueuePanelRender();
}

async function handleCurrentItem(
  item
) {
  if (!item?.track) {
    return;
  }

  const track =
  normalizeTrack(
    item.track
  );

  if (!track) {
    return;
  }

  const currentIndex =
  state.queue.items.findIndex(
    (queueItem) =>
    queueItem?.id ===
    item.id
  );

  if (
    currentIndex >= 0
  ) {
    state.queue.currentIndex =
    currentIndex;
  }

  state.queue.currentItemId =
  item.id || "";

  if (
    state.track &&
    sameTrack(
      state.track,
      track
    )
  ) {
    return;
  }

  handleTrackChange(
    item.track
  );
}

function handleTrackChange(
  rawTrack
) {
  const track =
  normalizeTrack(
    rawTrack
  );

  if (!track) {
    return;
  }

  const oldKey =
  trackKey(state.track);

  const newKey =
  trackKey(track);

  state.track =
  track;

  state.hidden =
  false;

  showPlayer();

  updateTrackUI();
  renderLyrics();
  updateArtwork(track);

  if (oldKey !== newKey) {
    loadLyrics(track);
  }

  updateMediaSession();
  syncDetachedPlayer();
}

async function initializeCurrentState() {
  try {
    const queue =
    await api.Queue.getQueue();

    if (queue) {
      handleQueueState(
        queue
      );
    }
  } catch (error) {
    log(
      "initial queue read failed",
      error
    );
  }

  try {
    const currentItem =
    await api.Queue.getCurrentItem();

    if (currentItem) {
      await handleCurrentItem(
        currentItem
      );
    }
  } catch (error) {
    log(
      "initial current item failed",
      error
    );
  }

  try {
    const playback =
    await api.Playback.getState();

    if (playback) {
      handlePlaybackState(
        playback
      );
    }
  } catch (error) {
    log(
      "initial playback read failed",
      error
    );
  }
}

function setupSubscriptions() {
  if (api.Events?.on) {
    addCleanup(
      api.Events.on(
        "trackStarted",
        (track) => {
          handleTrackChange(track);
        }
      )
    );
  }

  if (api.Playback?.subscribe) {
    addCleanup(
      api.Playback.subscribe(
        (playback) => {
          handlePlaybackState(
            playback
          );
        }
      )
    );
  }

  if (api.Queue?.subscribe) {
    addCleanup(
      api.Queue.subscribe(
        (queue) => {
          handleQueueState(
            queue
          );
        }
      )
    );
  }

  if (
    api.Queue?.subscribeToCurrentItem
  ) {
    addCleanup(
      api.Queue.subscribeToCurrentItem(
        (item) => {
          handleCurrentItem(
            item
          );
        }
      )
    );
  }

  if (
    api.Playlists?.subscribe
  ) {
    addCleanup(
      api.Playlists.subscribe(
        () => {
          state.playlists = [];

          if (
            state.queueView ===
            "playlists" &&
            state.queueOpen
          ) {
            loadPlaylists();
          }
        }
      )
    );
  }
}

// media session

function updateMediaSession() {
  if (
    !("mediaSession" in navigator) ||
    !state.track
  ) {
    return;
  }

  try {
    navigator.mediaSession.metadata =
    new MediaMetadata({
      title:
      state.track.displayTitle,
      artist:
      state.track.displayArtist,
      album:
      "Nuclear",
      artwork:
      state.artwork.url
      ? [
        {
          src:
          state.artwork.url,
          sizes:
          "600x600",
          type:
          "image/jpeg"
        }
      ]
      : []
    });
  } catch (error) {
    log(
      "media session metadata failed",
      error
    );
  }
}

function setupMediaSession() {
  if (
    !("mediaSession" in navigator)
  ) {
    return;
  }

  const handlers = {
    play: () => {
      return api?.Playback?.play?.();
    },

    pause: () => {
      return api?.Playback?.pause?.();
    },

    previoustrack: () => {
      return playPrevious();
    },

    nexttrack: () => {
      return playNext();
    },

    seekbackward: async () => {
      await seekTo(
        state.playback.seek - 10
      );
    },

    seekforward: async () => {
      await seekTo(
        state.playback.seek + 10
      );
    },

    seekto: async (details) => {
      if (
        Number.isFinite(
          details?.seekTime
        )
      ) {
        await seekTo(
          details.seekTime
        );
      }
    }
  };

  for (
    const [action, handler]
    of Object.entries(handlers)
  ) {
    try {
      navigator.mediaSession.setActionHandler(
        action,
        handler
      );
    } catch (_) {}
  }

  addCleanup(() => {
    for (
      const action
      of Object.keys(handlers)
    ) {
      try {
        navigator.mediaSession.setActionHandler(
          action,
          null
        );
      } catch (_) {}
    }

    try {
      navigator.mediaSession.metadata =
      null;
    } catch (_) {}
  });
}

// detached player

function detachedWindowHtml() {
  return `<!doctype html>
  <html>
  <head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Nuclear Mini Player</title>
  <style>
  :root {
    color-scheme: dark;
    font-family:
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;
  }

  * {
    box-sizing: border-box;
  }

  html,
  body {
    width: 100%;
    height: 100%;
    margin: 0;
    background: #0c0c0e;
    color: #fff;
  }

  body {
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .player {
    width: 100%;
    height: 100%;
    min-height: 180px;
    padding: 16px;
    display: grid;
    grid-template-columns: 72px minmax(0, 1fr);
    grid-template-rows: auto auto auto auto;
    gap: 12px;
    border: 0;
    border-radius: 0;
    overflow: hidden;
    background:
    linear-gradient(
      145deg,
      rgba(30,30,34,.96),
                    rgba(10,10,12,.98)
    );
  }

  .cover {
    width: 72px;
    height: 72px;
    overflow: hidden;
    border-radius: 10px;
    background: rgba(255,255,255,.06);
    background-position: center;
    background-size: cover;
    box-shadow: inset 0 0 0 1px rgba(255,255,255,.06);
  }

  .cover img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
  }

  .meta {
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .title,
  .artist {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .title {
    font-size: 14px;
    font-weight: 700;
  }

  .artist {
    margin-top: 4px;
    color: rgba(255,255,255,.55);
    font-size: 12px;
  }

  .progress {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: 38px minmax(0,1fr) 38px;
    gap: 7px;
    align-items: center;
  }

  .time {
    color: rgba(255,255,255,.45);
    font-size: 9px;
    font-variant-numeric: tabular-nums;
  }

  .time:last-child {
    text-align: right;
  }

  input[type="range"] {
    width: 100%;
    height: 3px;
    margin: 0;
    appearance: none;
    -webkit-appearance: none;
    border: 0;
    border-radius: 100px;
    outline: none;
    background: rgba(255,255,255,.19);
    cursor: pointer;
  }

  input[type="range"]::-webkit-slider-thumb {
    appearance: none;
    -webkit-appearance: none;
    width: 9px;
    height: 9px;
    border: 0;
    border-radius: 50%;
    background: var(--accent, #1ed760);
  }

  input[type="range"]::-moz-range-thumb {
    width: 9px;
    height: 9px;
    border: 0;
    border-radius: 50%;
    background: var(--accent, #1ed760);
  }

  input[type="range"]:focus-visible {
    outline: 2px solid var(--accent, #1ed760);
    outline-offset: 4px;
  }

  .controls {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 22px;
  }

  .volume-row {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .volume-row button {
    width: 30px;
    height: 30px;
    flex: 0 0 auto;
  }

  .volume-row input[type="range"] {
    flex: 1;
    min-width: 0;
  }

  button {
    width: 34px;
    height: 34px;
    padding: 0;
    border: 0;
    border-radius: 9px;
    display: grid;
    place-items: center;
    color: #fff;
    background: transparent;
    cursor: pointer;
  }

  button:focus {
    outline: none;
  }

  button:hover {
    background: rgba(255,255,255,.07);
  }

  button:focus-visible {
    outline: 2px solid var(--accent, #1ed760);
    outline-offset: 2px;
  }

  button svg {
    width: 16px;
    height: 16px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2.1;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .play {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    color: #050505;
    background: var(--accent, #1ed760);
  }
  </style>
  </head>
  <body>
  <div class="player">
  <div class="cover">
  <img id="cover" alt="">
  </div>

  <div class="meta">
  <div id="title" class="title"></div>
  <div id="artist" class="artist"></div>
  </div>

  <div class="progress">
  <span id="current" class="time">0:00</span>
  <input id="seek" type="range" min="0" max="0" value="0" step="0.01">
  <span id="duration" class="time">0:00</span>
  </div>

  <div class="controls">
  <button id="previous" aria-label="Previous"></button>
  <button id="play" class="play" aria-label="Play"></button>
  <button id="next" aria-label="Next"></button>
  <button id="queue" aria-label="Queue"></button>
  </div>

  <div class="volume-row">
  <button id="volume-button" aria-label="Mute"></button>
  <input id="volume" type="range" min="0" max="1" value="0.8" step="0.01" aria-label="Volume">
  </div>
  </div>

  <script>
  const ICONS = {
    play:
    '<svg viewBox="0 0 24 24"><path d="m8 5 11 7-11 7V5Z" fill="currentColor" stroke="none"/></svg>',

    pause:
    '<svg viewBox="0 0 24 24"><path d="M7 5v14M17 5v14"/></svg>',

    previous:
    '<svg viewBox="0 0 24 24"><path d="m18 5-9 7 9 7V5Z"/><path d="M5 5v14"/></svg>',

    next:
    '<svg viewBox="0 0 24 24"><path d="m6 5 9 7-9 7V5Z"/><path d="M19 5v14"/></svg>',

    queue:
    '<svg viewBox="0 0 24 24"><path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/></svg>',

    volume:
    '<svg viewBox="0 0 24 24"><path d="M3 10v4h4l5 4V6l-5 4H3Z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19 6a9 9 0 0 1 0 12"/></svg>',

    mute:
    '<svg viewBox="0 0 24 24"><path d="M3 10v4h4l5 4V6l-5 4H3Z"/><path d="m17 9 4 4"/><path d="m21 9-4 4"/></svg>'
  };

  const channel =
  "BroadcastChannel" in window
  ? new BroadcastChannel("nuclear-mini-player-detached")
  : null;

  const title =
  document.getElementById("title");

  const artist =
  document.getElementById("artist");

  const cover =
  document.getElementById("cover");

  const current =
  document.getElementById("current");

  const duration =
  document.getElementById("duration");

  const seek =
  document.getElementById("seek");

  let seeking = false;

  const play =
  document.getElementById("play");

  const volumeButton =
  document.getElementById("volume-button");

  const volumeSlider =
  document.getElementById("volume");

  let volumeSeeking = false;

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) {
      return "0:00";
    }

    const value =
    Math.floor(seconds);

    const minutes =
    Math.floor(value / 60);

    const remainder =
    String(value % 60)
    .padStart(2, "0");

    return minutes + ":" + remainder;
  }

  function send(action, value) {
    const message = {
      type: "command",
      action,
      value
    };

    try {
      channel?.postMessage(message);
    } catch (_) {}

    // fallback for hosts without BroadcastChannel support
    try {
      if (window.opener) {
        window.opener.postMessage(message, "*");
      }
    } catch (_) {}
  }

  document.getElementById(
    "previous"
  ).innerHTML =
  ICONS.previous;

  play.innerHTML =
  ICONS.play;

  document.getElementById(
    "next"
  ).innerHTML =
  ICONS.next;

  document.getElementById(
    "previous"
  ).addEventListener(
    "click",
    () => send("previous")
  );

  play.addEventListener(
    "click",
    () => send("toggle")
  );

  document.getElementById(
    "next"
  ).addEventListener(
    "click",
    () => send("next")
  );

  document.getElementById(
    "queue"
  ).innerHTML =
  ICONS.queue;

  document.getElementById(
    "queue"
  ).addEventListener(
    "click",
    () => send("queue")
  );

  volumeButton.innerHTML =
  ICONS.volume;

  volumeButton.addEventListener(
    "click",
    () => send("mute")
  );

  volumeSlider.addEventListener(
    "input",
    () => {
      volumeSeeking = true;
      send("volume", Number(volumeSlider.value));
    }
  );

  volumeSlider.addEventListener(
    "change",
    () => {
      volumeSeeking = false;
      send("volume", Number(volumeSlider.value));
    }
  );

  seek.addEventListener(
    "pointerdown",
    () => {
      seeking = true;
    }
  );

  // one seek per drag, not one per pixel: unpaid seeks flood the
  // host api and that is what made the app feel choppy
  seek.addEventListener(
    "input",
    () => {
      seeking = true;
    }
  );

  seek.addEventListener(
    "pointercancel",
    () => {
      seeking = false;
    }
  );

  seek.addEventListener(
    "change",
    () => {
      send(
        "seek",
        Number(seek.value)
      );

      seeking = false;
    }
  );

  // hosts without BroadcastChannel (old webkit) still get updates
  // through opener.postMessage; route them through the same brain
  function applyState(data) {

      if (
        data.title !==
        undefined &&
        title.textContent !==
        data.title
      ) {
        title.textContent =
        data.title;
      }

      if (
        data.artist !==
        undefined &&
        artist.textContent !==
        data.artist
      ) {
        artist.textContent =
        data.artist;
      }

      if (data.artwork) {
        if (
          cover.getAttribute("src") !==
          data.artwork
        ) {
          cover.src =
          data.artwork;
        }
      } else if (
        cover.hasAttribute("src")
      ) {
        cover.removeAttribute(
          "src"
        );
      }

      if (
        data.accent &&
        document.documentElement.style
        .getPropertyValue(
          "--accent"
        ) !== data.accent
      ) {
        document.documentElement
        .style
        .setProperty(
          "--accent",
          data.accent
        );
      }

      if (
        Number.isFinite(
          data.duration
        )
      ) {
        const max =
        String(data.duration);

        if (seek.max !== max) {
          seek.max =
          max;
        }

        const durationText =
        formatTime(
          data.duration
        );

        if (
          duration.textContent !==
          durationText
        ) {
          duration.textContent =
          durationText;
        }
      }

      if (
        Number.isFinite(
          data.seek
        )
      ) {
        const value =
        String(data.seek);

        if (
          !seeking &&
          seek.value !== value
        ) {
          seek.value =
          value;
        }

        const currentText =
        formatTime(
          data.seek
        );

        if (
          current.textContent !==
          currentText
        ) {
          current.textContent =
          currentText;
        }
      }

      if (
        Number.isFinite(
          data.volume
        )
      ) {
        const value =
        String(
          Math.max(0, Math.min(1, data.volume))
        );

        if (
          !volumeSeeking &&
          volumeSlider.value !== value
        ) {
          volumeSlider.value = value;
        }
      }

      if (typeof data.muted === "boolean") {
        volumeButton.innerHTML =
        data.muted
        ? ICONS.mute
        : ICONS.volume;
      }

      const status =
      data.status === "playing"
      ? "playing"
      : "paused";

      if (play.dataset.status !== status) {
        play.dataset.status =
        status;

        play.innerHTML =
        status === "playing"
        ? ICONS.pause
        : ICONS.play;
      }
    }

  channel?.addEventListener(
    "message",
    (event) => {
      if (event.data?.type === "state") {
        applyState(event.data.state);
      }
    }
  );

  window.addEventListener(
    "message",
    (event) => {
      if (event.data?.type === "state") {
        applyState(event.data.state);
      }
    }
  );

  send("ready");
  </script>
  </body>
  </html>`;
}

function getDetachedState() {
  const audio = getAudioElement();
  const volume = clamp(
    Number(audio?.volume),
    0,
    1
  );
  const muted = Boolean(audio?.muted || volume === 0);

  return {
    title:
    state.track?.displayTitle ||
    text("waitingPlayback"),

    artist:
    state.track?.displayArtist ||
    "",

    artwork:
    state.artwork.url || "",

    seek:
    state.playback.seek,

    duration:
    state.playback.duration ||
    state.track?.duration ||
    0,

    status:
    state.playback.status,

    accent:
    state.accent,

    volume: Number.isFinite(volume) ? volume : (state.lastVolume || 0.8),
    muted
  };
}

function syncDetachedPlayer() {
  const popup =
  state.detachedWindow &&
  !state.detachedWindow.closed
  ? state.detachedWindow
  : null;

  if (state.detachedWindow && !popup) {
    state.detachedWindow = null;
  }

  const pip =
  state.detachedPip &&
  !state.detachedPip.closed
  ? state.detachedPip
  : null;

  if (state.detachedPip && !pip) {
    state.detachedPip = null;
  }

  const data = getDetachedState();

  if (state.detachedOverlay) {
    renderDetachedOverlayState(
      data
    );
  }

  const detachButton =
  document.getElementById(
    "nuke-mp-detach-button"
  );

  if (detachButton) {
    const label = isDetachedPlayerOpen()
    ? text("attach")
    : text("detach");

    if (detachButton.getAttribute("aria-label") !== label) {
      detachButton.setAttribute("aria-label", label);
      detachButton.title = label;
    }
  }

  if (!popup && !pip) {
    return;
  }

  const message = {
    type: "state",
    state: data
  };

  try {
    if (popup && !popup.closed) {
      popup.postMessage(
        message,
        "*"
      );
    }
  } catch (_) {}

  try {
    if (pip && !pip.closed) {
      pip.postMessage(
        message,
        "*"
      );
    }
  } catch (_) {}

  try {
    state.detachedChannel?.postMessage(
      message
    );
  } catch (_) {}
}

function isDetachedPlayerOpen() {
  return Boolean(
    (state.detachedWindow &&
    !state.detachedWindow.closed) ||
    (state.detachedPip &&
    !state.detachedPip.closed) ||
    (state.detachedOverlay &&
    state.detachedOverlay.isConnected)
  );
}

function isKnownDetachedSource(source) {
  if (!source) {
    return false;
  }

  return (
    (state.detachedWindow &&
    !state.detachedWindow.closed &&
    source === state.detachedWindow) ||
    (state.detachedPip &&
    !state.detachedPip.closed &&
    source === state.detachedPip)
  );
}

async function handleDetachedCommand(
  event
) {
  if (
    event.data?.type !==
    "command"
  ) {
    return;
  }

  switch (event.data.action) {
    case "ready":
      syncDetachedPlayer();
      break;

    case "previous":
      await playPrevious();
      break;

    case "next":
      await playNext();
      break;

    case "toggle":
      await togglePlayback();
      break;

    case "seek":
      await seekTo(
        Number(
          event.data.value
        )
      );
      break;

    case "queue":
      openQueue(true);

      try {
        window.focus();
      } catch (_) {}
      break;

    case "mute":
      toggleMute();
      break;

    case "volume":
      setVolume(Number(event.data.value));
      break;
  }
}

function handleDetachedWindowMessage(event) {
  if (!isKnownDetachedSource(event.source)) {
    return;
  }

  void handleDetachedCommand(event);
}

function ensureDetachedBridge() {
  if (!state.detachedMessageHandler) {
    state.detachedMessageHandler = handleDetachedWindowMessage;

    window.addEventListener(
      "message",
      state.detachedMessageHandler
    );
  }

  if (!("BroadcastChannel" in window)) {
    return null;
  }

  if (!state.detachedChannel) {
    state.detachedChannel =
    new BroadcastChannel(
      "nuclear-mini-player-detached"
    );

    state.detachedChannel.addEventListener(
      "message",
      handleDetachedCommand
    );
  }

  return state.detachedChannel;
}

function attachDetachedSurface(
  target
) {
  try {
    target.document.open();
    target.document.write(
      detachedWindowHtml()
    );
    target.document.close();
  } catch (error) {
    log(
      "detached surface render failed",
      error
    );

    return false;
  }

  ensureDetachedBridge();

  try {
    target.addEventListener(
      "beforeunload",
      () => {
        if (
          state.detachedWindow ===
          target
        ) {
          state.detachedWindow =
          null;
        }

        if (
          state.detachedPip ===
          target
        ) {
          state.detachedPip =
          null;
        }

        // update UI label/state without messaging a closing surface
        syncDetachedPlayer();
      }
    );
  } catch (_) {}

  syncDetachedPlayer();

  return true;
}

async function requestPictureInPicturePlayer() {
  const pipApi =
  window.documentPictureInPicture;

  if (!pipApi?.requestWindow) {
    return null;
  }

  try {
    return await pipApi.requestWindow({
      width: 430,
      height: 230
    });
  } catch (error) {
    log(
      "picture-in-picture window failed",
      error
    );

    return null;
  }
}

function makeQueuePanelDraggable(
  root,
  handle
) {
  // the queue panel opens as a fixed overlay next to the player;
  // grabbing its header moves it out of the way and it stays where
  // you put it while the app runs. in fullscreen the class rules
  // dock it to the right edge, so dragging stays off there.
  let dragging = false;

  let startX = 0;
  let startY = 0;

  let grabLeft = 0;
  let grabTop = 0;

  const stop = (event) => {
    if (!dragging) {
      return;
    }

    dragging = false;

    try {
      handle.releasePointerCapture(
        event.pointerId
      );
    } catch (_) {}
  };

  handle.addEventListener(
    "pointerdown",
    (event) => {
      if (
        event.button !== 0 ||
        state.fullscreen ||
        event.target.closest("button")
      ) {
        return;
      }

      const rect =
      root.getBoundingClientRect();

      dragging = true;
      startX = event.clientX;
      startY = event.clientY;
      grabLeft = rect.left;
      grabTop = rect.top;

      root.style.left =
      `${rect.left}px`;

      root.style.top =
      `${rect.top}px`;

      root.style.right =
      "auto";

      root.style.bottom =
      "auto";

      try {
        handle.setPointerCapture(
          event.pointerId
        );
      } catch (_) {}
    }
  );

  handle.addEventListener(
    "pointermove",
    (event) => {
      if (!dragging) {
        return;
      }

      const width =
      root.offsetWidth ||
      390;

      const height =
      root.offsetHeight ||
      300;

      root.style.left =
      `${clamp(
        grabLeft + event.clientX - startX,
        -width + 120,
        Math.max(
          -width + 120,
          window.innerWidth - 120
        )
      )}px`;

      root.style.top =
      `${clamp(
        grabTop + event.clientY - startY,
        -height + 60,
        Math.max(
          -height + 60,
          window.innerHeight - 60
        )
      )}px`;
    }
  );

  handle.addEventListener(
    "pointerup",
    stop
  );

  handle.addEventListener(
    "pointercancel",
    stop
  );
}

function makeDetachedOverlayDraggable(
  root,
  handle
) {
  let dragging = false;

  let startX = 0;
  let startY = 0;
  let originX = 0;
  let originY = 0;

  const stop = (event) => {
    if (!dragging) {
      return;
    }

    dragging = false;

    try {
      handle.releasePointerCapture(
        event.pointerId
      );
    } catch (_) {}
  };

  handle.addEventListener(
    "pointerdown",
    (event) => {
      if (
        event.button !== 0 ||
        event.target.closest(
          "button"
        )
      ) {
        return;
      }

      const rect =
      root.getBoundingClientRect();

      dragging = true;
      startX = event.clientX;
      startY = event.clientY;
      originX = rect.left;
      originY = rect.top;

      root.style.left =
      `${rect.left}px`;

      root.style.top =
      `${rect.top}px`;

      root.style.right =
      "auto";

      root.style.bottom =
      "auto";

      try {
        handle.setPointerCapture(
          event.pointerId
        );
      } catch (_) {}
    }
  );

  handle.addEventListener(
    "pointermove",
    (event) => {
      if (!dragging) {
        return;
      }

      const x =
      originX +
      event.clientX -
      startX;

      const y =
      originY +
      event.clientY -
      startY;

      root.style.left =
      `${clamp(
        x,
        0,
        Math.max(
          0,
          window.innerWidth - 120
        )
      )}px`;

      root.style.top =
      `${clamp(
        y,
        0,
        Math.max(
          0,
          window.innerHeight - 80
        )
      )}px`;
    }
  );

  handle.addEventListener(
    "pointerup",
    stop
  );

  handle.addEventListener(
    "pointercancel",
    stop
  );
}

function renderDetachedOverlayState(
  data
) {
  const root =
  state.detachedOverlay;

  if (
    !root ||
    !root.isConnected
  ) {
    state.detachedOverlay =
    null;

    return;
  }

  root.style.setProperty(
    "--nuke-mp-accent",
    data.accent || "#1ed760"
  );

  const title =
  root.querySelector(
    "#nuke-mp-detached-title"
  );

  const artist =
  root.querySelector(
    "#nuke-mp-detached-artist"
  );

  const cover =
  root.querySelector(
    "#nuke-mp-detached-art"
  );

  const current =
  root.querySelector(
    "#nuke-mp-detached-current"
  );

  const duration =
  root.querySelector(
    "#nuke-mp-detached-duration"
  );

  const seek =
  root.querySelector(
    "#nuke-mp-detached-seek"
  );

  const play =
  root.querySelector(
    "#nuke-mp-detached-play"
  );

  if (
    title &&
    title.textContent !== data.title
  ) {
    title.textContent =
    data.title;
  }

  if (
    artist &&
    artist.textContent !== data.artist
  ) {
    artist.textContent =
    data.artist;
  }

  if (cover) {
    if (data.artwork) {
      if (
        cover.getAttribute(
          "src"
        ) !== data.artwork
      ) {
        cover.src =
        data.artwork;
      }

      cover.hidden =
      false;
    } else {
      cover.removeAttribute(
        "src"
      );

      cover.hidden =
      true;
    }
  }

  if (current) {
    current.textContent =
    formatTime(data.seek);
  }

  if (duration) {
    duration.textContent =
    formatTime(data.duration);
  }

  if (
    seek &&
    seek.dataset.seeking !==
    "true"
  ) {
    const max =
    String(data.duration || 0);

    if (seek.max !== max) {
      seek.max =
      max;
    }

    seek.value =
    String(data.seek || 0);

    seek.style.setProperty(
      "--nuke-mp-progress",
      `${
        data.duration > 0
        ? clamp(
          (data.seek / data.duration) *
          100,
          0,
          100
        )
        : 0
      }%`
    );
  }

  if (play) {
    const playing =
    data.status === "playing";

    if (
      play.dataset.status !==
      String(playing)
    ) {
      play.dataset.status =
      String(playing);

      play.innerHTML =
      playing
      ? ICONS.pause
      : ICONS.play;

      play.setAttribute(
        "aria-label",
        playing
        ? text("pause")
        : text("play")
      );

      play.title =
      playing
      ? text("pause")
      : text("play");
    }
  }
}

function openDetachedOverlay() {
  if (
    state.detachedOverlay &&
    state.detachedOverlay.isConnected
  ) {
    return;
  }

  const root = createElement(
    "section",
    "nuke-mp-detached"
  );

  root.id =
  "nuke-mp-detached-overlay";

  root.setAttribute(
    "aria-label",
    text("detached")
  );

  const header = createElement(
    "div",
    "nuke-mp-detached-header"
  );

  const brand = createElement(
    "span",
    "nuke-mp-detached-brand",
    "nuclear | player"
  );

  const headerActions = createElement(
    "div",
    "nuke-mp-detached-actions"
  );

  const queue = createButton(
    "nuke-mp-detached-close",
    text("queue"),
    ICONS.queue
  );

  queue.id =
  "nuke-mp-detached-queue";

  const close = createButton(
    "nuke-mp-detached-close",
    text("close"),
    ICONS.close
  );

  headerActions.append(
    queue,
    close
  );

  header.append(
    brand,
    headerActions
  );

  const body = createElement(
    "div",
    "nuke-mp-detached-body"
  );

  const artwork = createElement(
    "div",
    "nuke-mp-detached-artwork"
  );

  const image =
  document.createElement("img");

  image.id =
  "nuke-mp-detached-art";

  image.alt = "";
  image.draggable = false;
  image.hidden = true;

  const placeholder = createElement(
    "div",
    "nuke-mp-detached-placeholder",
    "N"
  );

  artwork.append(
    image,
    placeholder
  );

  const metadata = createElement(
    "div",
    "nuke-mp-detached-metadata"
  );

  const title = createElement(
    "div",
    "nuke-mp-detached-title"
  );

  title.id =
  "nuke-mp-detached-title";

  const artist = createElement(
    "div",
    "nuke-mp-detached-artist"
  );

  artist.id =
  "nuke-mp-detached-artist";

  metadata.append(
    title,
    artist
  );

  body.append(
    artwork,
    metadata
  );

  const progress = createElement(
    "div",
    "nuke-mp-detached-progress"
  );

  const current = createElement(
    "span",
    "nuke-mp-detached-time",
    "0:00"
  );

  current.id =
  "nuke-mp-detached-current";

  const seek =
  document.createElement("input");

  seek.type = "range";
  seek.min = "0";
  seek.max = "0";
  seek.value = "0";
  seek.step = "0.01";

  seek.className =
  "nuke-mp-detached-seek";

  seek.id =
  "nuke-mp-detached-seek";

  seek.setAttribute(
    "aria-label",
    "Seek"
  );

  const duration = createElement(
    "span",
    "nuke-mp-detached-time",
    "0:00"
  );

  duration.id =
  "nuke-mp-detached-duration";

  progress.append(
    current,
    seek,
    duration
  );

  const controls = createElement(
    "div",
    "nuke-mp-detached-controls"
  );

  const previous = createButton(
    "nuke-mp-detached-button",
    text("previous"),
    ICONS.previous
  );

  const play = createButton(
    "nuke-mp-detached-button nuke-mp-detached-play",
    text("play"),
    ICONS.play
  );

  play.id =
  "nuke-mp-detached-play";

  const next = createButton(
    "nuke-mp-detached-button",
    text("next"),
    ICONS.next
  );

  controls.append(
    previous,
    play,
    next
  );

  root.append(
    header,
    body,
    progress,
    controls
  );

  previous.addEventListener(
    "click",
    () => {
      void playPrevious();
    }
  );

  play.addEventListener(
    "click",
    () => {
      void togglePlayback();
    }
  );

  next.addEventListener(
    "click",
    () => {
      void playNext();
    }
  );

  queue.addEventListener(
    "click",
    () => {
      openQueue(true);

      try {
        window.focus();
      } catch (_) {}
    }
  );

  close.addEventListener(
    "click",
    () => {
      closeDetachedPlayer();
    }
  );

  const startSeeking = () => {
    seek.dataset.seeking =
    "true";
  };

  const stopSeeking = () => {
    seek.dataset.seeking =
    "false";
  };

  seek.addEventListener(
    "pointerdown",
    startSeeking
  );

  seek.addEventListener(
    "input",
    startSeeking
  );

  seek.addEventListener(
    "pointerup",
    stopSeeking
  );

  seek.addEventListener(
    "pointercancel",
    stopSeeking
  );

  seek.addEventListener(
    "blur",
    stopSeeking
  );

  seek.addEventListener(
    "change",
    async () => {
      stopSeeking();

      await seekTo(
        Number(seek.value)
      );
    }
  );

  makeDetachedOverlayDraggable(
    root,
    header
  );

  document.body.appendChild(
    root
  );

  state.detachedOverlay =
  root;

  renderDetachedOverlayState(
    getDetachedState()
  );

  syncDetachedPlayer();
}

async function openDetachedPlayer() {
  if (isDetachedPlayerOpen()) {
    try {
      state.detachedWindow?.focus();
      state.detachedPip?.focus?.();
    } catch (_) {}

    syncDetachedPlayer();

    return;
  }

  let detachedWindow = null;

  try {
    detachedWindow =
    window.open(
      "",
      "nuclear-mini-player",
      "popup=yes,width=430,height=230,resizable=yes,menubar=no,toolbar=no,location=no,status=no,scrollbars=no"
    );
  } catch (error) {
    log(
      "detached window failed",
      error
    );
  }

  if (detachedWindow) {
    state.detachedWindow =
    detachedWindow;

    if (
      attachDetachedSurface(
        detachedWindow
      )
    ) {
      return;
    }

    state.detachedWindow =
    null;

    try {
      detachedWindow.close();
    } catch (_) {}
  }

  const pipWindow =
  await requestPictureInPicturePlayer();

  if (pipWindow) {
    state.detachedPip =
    pipWindow;

    if (
      attachDetachedSurface(
        pipWindow
      )
    ) {
      return;
    }

    state.detachedPip =
    null;

    try {
      pipWindow.close();
    } catch (_) {}
  }

  // Tauri/WebKitGTK does not implement window.open or document
  // picture-in-picture. Fall back to a floating in-app window so the
  // detach button always does something useful.
  openDetachedOverlay();
}

function closeDetachedPlayer() {
  const popup = state.detachedWindow;
  const pip = state.detachedPip;

  state.detachedWindow = null;
  state.detachedPip = null;

  if (state.detachedChannel) {
    try {
      state.detachedChannel.removeEventListener(
        "message",
        handleDetachedCommand
      );
    } catch (_) {}

    try {
      state.detachedChannel.close();
    } catch (_) {}

    state.detachedChannel = null;
  }

  if (state.detachedMessageHandler) {
    try {
      window.removeEventListener(
        "message",
        state.detachedMessageHandler
      );
    } catch (_) {}

    state.detachedMessageHandler = null;
  }

  if (state.detachedOverlay) {
    try {
      state.detachedOverlay.remove();
    } catch (_) {}

    state.detachedOverlay = null;
  }

  try {
    if (popup && !popup.closed) {
      popup.close();
    }
  } catch (_) {}

  try {
    if (pip && !pip.closed) {
      pip.close();
    }
  } catch (_) {}

  // refresh detach button/UI state without targeting closed surfaces
  syncDetachedPlayer();
}

function toggleDetachedPlayer() {
  if (isDetachedPlayerOpen()) {
    closeDetachedPlayer();
    return;
  }

  void openDetachedPlayer();
}

// queue + playback animation

function startPlaybackAnimation() {
  if (state.animationFrame) {
    cancelAnimationFrame(
      state.animationFrame
    );
  }

  let lastPaint = 0;
  let lastDetachedSync = 0;

  const tick = (now) => {
    if (
      state.playback.status !==
      "playing"
    ) {
      state.animationFrame =
      null;

      return;
    }

    const elapsed =
    Math.max(
      0,
      (now -
      state.playback.updatedAt) /
      1000
    );

    let estimated =
    state.playback.seek +
    elapsed;

    if (
      state.playback.duration >
      0
    ) {
      estimated =
      clamp(
        estimated,
        0,
        state.playback.duration
      );
    }

    state.playback.seek =
    estimated;

    state.playback.updatedAt =
    now;

    // paint the panel at ~10fps; the display can run at 200fps,
    // and the seek estimate above stays exact in state
    if (
      now - lastPaint <
      100
    ) {
      state.animationFrame =
      requestAnimationFrame(
        tick
      );

      return;
    }

    lastPaint = now;

    updateProgressUI();
    updateActiveLyric();
    updatePlaybackUI();

    state.animationFrame =
    requestAnimationFrame(
      tick
    );
  };

  state.animationFrame =
  requestAnimationFrame(
    tick
  );
}

// toast

function showToast(message) {
  const toast =
  document.getElementById(
    "nuke-mp-toast"
  );

  if (!toast) {
    return;
  }

  toast.textContent =
  message;

  toast.classList.add(
    "visible"
  );

  clearTimeout(
    state.toastTimer
  );

  state.toastTimer =
  setTimeout(
    () => {
      toast.classList.remove(
        "visible"
      );
    },
    1600
  );
}

// CSS

const CSS = `
#nuke-mp-panel {
--nuke-mp-accent: #1ed760;
--nuke-mp-lyrics-size: 16px;

position: fixed;
right: 25px;
bottom: 96px;

z-index: 99999;

box-sizing:
border-box;

width: min(
  430px,
  calc(100vw - 28px)
);

min-height: 188px;

color: #fff;

border:
1px solid
rgba(255,255,255,.08);

border-radius: 16px;

overflow: hidden;

background:
linear-gradient(
  135deg,
  rgba(27,27,30,.96),
                rgba(10,10,12,.99)
);

background-clip:
padding-box;

box-shadow:
0 22px 65px
rgba(0,0,0,.68);

user-select: none;

transition:
opacity .18s ease,
transform .18s ease;
}

#nuke-mp-panel::before {
content: "";

position: absolute;
inset: -40px;

z-index: -1;

pointer-events: none;

background:
var(--nuke-mp-cover, none)
center /
cover
no-repeat;

/* big blur + will-change is brutal on flatpak (software GL):
   a modest blur looks the same at this brightness and buys back
   the frames the panel's repaints were eating */
filter:
blur(36px)
brightness(.28)
saturate(1.2);

opacity: .55;
}

#nuke-mp-panel.nuke-mp-no-glow::before {
display: none;
}

#nuke-mp-panel.nuke-mp-no-glow .nuke-mp-ambience {
display: none;
}

.nuke-mp-ambience {
position: absolute;
inset: 0;
z-index: 0;
pointer-events: none;
overflow: hidden;
}

#nuke-mp-panel > .nuke-mp-header,
#nuke-mp-panel > .nuke-mp-body,
#nuke-mp-panel > .nuke-mp-footer,
#nuke-mp-panel > .nuke-mp-lyrics-panel {
position: relative;
z-index: 1;
}

#nuke-mp-panel.nuke-mp-fullscreen.nuke-mp-no-glow {
  background:
  linear-gradient(
    180deg,
    rgba(24,24,28,.995),
    rgba(10,10,13,.995) 55%,
    rgba(7,7,9,.995)
  );
}

#nuke-mp-panel.nuke-mp-no-background {
background:
linear-gradient(
  135deg,
  rgba(27,27,30,.97),
                rgba(10,10,12,.99)
);
}

#nuke-mp-panel.nuke-mp-hidden {
opacity: 0;
transform:
translateY(10px);
pointer-events: none;
}

#nuke-mp-panel.nuke-mp-fullscreen,
#nuke-mp-panel.nuke-mp-fullscreen.nuke-mp-lyrics-open {
top: 0;
left: 0;
right: auto;
bottom: auto;

width: 100vw;
height: 100vh;

min-height: 0;
max-width: none;
max-height: none;

display: flex;
flex-direction: column;

border: 0;
border-radius: 0;

box-shadow: none;

background:
radial-gradient(
  ellipse 80% 60% at 50% 0%,
  color-mix(in srgb, var(--nuke-mp-accent) 18%, transparent),
  transparent 70%
),
linear-gradient(
  180deg,
  rgba(18,18,22,.58),
  rgba(10,10,13,.74) 55%,
  rgba(7,7,9,.84)
);
}

#nuke-mp-panel.nuke-mp-fullscreen::before {
  inset: -40px;
  filter:
  blur(34px)
  brightness(.28)
  saturate(1.15);
  opacity: .38;
}

#nuke-mp-panel.nuke-mp-fullscreen .nuke-mp-header {
  flex: 0 0 auto;

  padding: 14px 18px 10px 20px;

  opacity: 1;
}

#nuke-mp-panel.nuke-mp-fullscreen .nuke-mp-brand {
  font-size: 12px;
}

#nuke-mp-panel.nuke-mp-fullscreen .nuke-mp-icon-button {
  width: 34px;
  height: 34px;

  border-radius: 10px;
}

#nuke-mp-panel.nuke-mp-fullscreen .nuke-mp-icon-button svg {
  width: 17px;
  height: 17px;
}

#nuke-mp-panel.nuke-mp-fullscreen .nuke-mp-footer {
  flex: 0 0 auto;

  padding: 0 12px 12px;
}

#nuke-mp-panel.nuke-mp-fullscreen .nuke-mp-body {
  width: 100%;

  flex: 1 1 auto;

  min-height: 0;

  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  gap: 22px;

  margin: 0 auto;

  padding: 12px 24px 20px;
}

#nuke-mp-panel.nuke-mp-fullscreen .nuke-mp-artwork {
  flex: 0 0 auto;

  width: clamp(130px, 40vh, 420px);
  height: clamp(130px, 40vh, 420px);

  border-radius: 18px;

  box-shadow:
  0 34px 90px rgba(0,0,0,.55),
  inset 0 0 0 1px rgba(255,255,255,.07);
}

#nuke-mp-panel.nuke-mp-fullscreen .nuke-mp-metadata {
  max-width: min(760px, 86%);

  text-align: center;
}

#nuke-mp-panel.nuke-mp-fullscreen .nuke-mp-title {
  font-size: clamp(17px, 2.4vh, 28px);
}

#nuke-mp-panel.nuke-mp-fullscreen .nuke-mp-artist {
  margin-top: 4px;

  font-size: clamp(11px, 1.5vh, 15px);
}

#nuke-mp-panel.nuke-mp-fullscreen .nuke-mp-controls {
  gap: 26px;

  padding-top: 0;
}

#nuke-mp-panel.nuke-mp-fullscreen .nuke-mp-control-button {
  width: 48px;
  height: 48px;

  border-radius: 12px;
}

#nuke-mp-panel.nuke-mp-fullscreen .nuke-mp-play-button {
  width: 58px;
  height: 58px;
}

#nuke-mp-panel.nuke-mp-fullscreen .nuke-mp-control-button svg {
  width: 20px;
  height: 20px;
}

#nuke-mp-panel.nuke-mp-fullscreen .nuke-mp-play-button svg {
  width: 24px;
  height: 24px;
}

#nuke-mp-panel.nuke-mp-fullscreen .nuke-mp-progress {
  width: min(680px, 88%);

  grid-template-columns:
  42px minmax(0,1fr) 42px;

  gap: 10px;

  padding-top: 0;
}

#nuke-mp-panel.nuke-mp-fullscreen .nuke-mp-time {
  font-size: 11px;
}

#nuke-mp-panel.nuke-mp-fullscreen .nuke-mp-seek {
  height: 4px;
}

#nuke-mp-panel.nuke-mp-fullscreen .nuke-mp-seek::-webkit-slider-thumb {
  width: 12px;
  height: 12px;
}

#nuke-mp-panel.nuke-mp-fullscreen.nuke-mp-lyrics-open {
  display: grid;

  grid-template-columns:
  minmax(0,1fr)
  minmax(320px, 34vw);

  grid-template-rows:
  auto minmax(0,1fr) auto;

  grid-template-areas:
  "mp-header mp-header"
  "mp-body mp-lyrics"
  "mp-footer mp-footer";
}

#nuke-mp-panel.nuke-mp-fullscreen.nuke-mp-lyrics-open .nuke-mp-header {
  grid-area: mp-header;
}

#nuke-mp-panel.nuke-mp-fullscreen.nuke-mp-lyrics-open .nuke-mp-body {
  grid-area: mp-body;
}

#nuke-mp-panel.nuke-mp-fullscreen.nuke-mp-lyrics-open .nuke-mp-footer {
  grid-area: mp-footer;
}

#nuke-mp-panel.nuke-mp-fullscreen.nuke-mp-lyrics-open .nuke-mp-lyrics-panel {
  grid-area: mp-lyrics;

  display: flex;
  flex-direction: column;

  min-height: 0;
  max-height: none;

  overflow: hidden;

  opacity: 1;

  border-top: 0;
  border-left: 1px solid rgba(255,255,255,.06);
}

#nuke-mp-panel.nuke-mp-fullscreen.nuke-mp-lyrics-open .nuke-mp-lyrics-body {
  flex: 1 1 auto;

  min-height: 0;
  max-height: none;
}

#nuke-mp-queue-panel.nuke-mp-queue-fullscreen {
  top: 0;
  right: 0;
  left: auto;
  bottom: 0;

  width: min(400px, 36vw);
  max-height: none;

  border: 0;
  border-left: 1px solid rgba(255,255,255,.08);
  border-radius: 0;

  background:
  linear-gradient(
    180deg,
    #17171b,
    #0b0b0e 60%,
    #08080a
  );

  box-shadow:
  -24px 0 60px rgba(0,0,0,.55);
}

.nuke-mp-header {
  position: relative;

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding:
  8px 10px
  7px 13px;

  opacity: .55;

  transform:
  translateY(0);

  transition:
  opacity .18s ease,
  transform .18s ease;
}

#nuke-mp-panel:hover
.nuke-mp-header,
#nuke-mp-panel.nuke-mp-queue-active
.nuke-mp-header,
#nuke-mp-panel.nuke-mp-lyrics-open
.nuke-mp-header {
  opacity: 1;

  transform:
  translateY(0);
}

.nuke-mp-brand {
  display: flex;
  align-items: center;
  gap: 5px;

  font-size: 10px;
}

.nuke-mp-brand-name {
  font-weight: 700;
  color:
  rgba(255,255,255,.88);
}

.nuke-mp-brand-separator {
  color:
  rgba(255,255,255,.28);
}

.nuke-mp-brand-mode {
  color:
  var(--nuke-mp-accent);

  font-weight: 700;
}

.nuke-mp-header-actions,
.nuke-mp-footer,
.nuke-mp-footer-left,
.nuke-mp-footer-right,
.nuke-mp-lyrics-actions {
  display: flex;
  align-items: center;
}

.nuke-mp-header-actions {
  gap: 2px;
}

.nuke-mp-footer {
  justify-content: space-between;
  padding:
  0 8px
  7px;
}

.nuke-mp-footer-left,
.nuke-mp-footer-right {
  gap: 2px;
}

.nuke-mp-volume-slider {
  width: 78px;
  height: 3px;
  margin: 0 4px;
  appearance: none;
  -webkit-appearance: none;
  border: 0;
  border-radius: 999px;
  outline: none;
  cursor: pointer;
  background:
    linear-gradient(
      to right,
      var(--nuke-mp-accent) 0%,
      var(--nuke-mp-accent) var(--nuke-mp-volume-progress, 80%),
      rgba(255,255,255,.2) var(--nuke-mp-volume-progress, 80%),
      rgba(255,255,255,.2) 100%
    );
}

.nuke-mp-volume-slider::-webkit-slider-thumb {
  appearance: none;
  -webkit-appearance: none;
  width: 10px;
  height: 10px;
  border: 0;
  border-radius: 50%;
  background: var(--nuke-mp-accent);
}

.nuke-mp-volume-slider::-moz-range-thumb {
  width: 10px;
  height: 10px;
  border: 0;
  border-radius: 50%;
  background: var(--nuke-mp-accent);
}

.nuke-mp-icon-button,
.nuke-mp-control-button,
.nuke-mp-play-button {
  border: 0;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  cursor: pointer;

  color:
  rgba(255,255,255,.62);

  background: transparent;

  transition:
  color .15s ease,
  background .15s ease,
  transform .15s ease;
}

.nuke-mp-icon-button {
  width: 28px;
  height: 28px;

  border-radius: 8px;
}

.nuke-mp-control-button {
  width: 38px;
  height: 38px;

  border-radius: 10px;
}

.nuke-mp-play-button {
  width: 34px;
  height: 34px;

  border-radius: 50%;

  color: #050505;
  background:
  var(--nuke-mp-accent);
}

.nuke-mp-icon-button:hover,
.nuke-mp-control-button:hover {
  color: #fff;

  background:
  rgba(255,255,255,.08);
}

.nuke-mp-play-button:hover {
  color: #050505;

  filter:
  brightness(1.06);
}

.nuke-mp-icon-button:active,
.nuke-mp-control-button:active,
.nuke-mp-play-button:active {
  transform:
  scale(.95);
}

#nuke-mp-panel.nuke-mp-idle .nuke-mp-control-button,
#nuke-mp-panel.nuke-mp-idle .nuke-mp-play-button {
  opacity: .45;
}

.nuke-mp-icon-button svg,
.nuke-mp-control-button svg,
.nuke-mp-play-button svg {
  width: 15px;
  height: 15px;

  fill: none;

  stroke:
  currentColor;

  stroke-width: 2.1;

  stroke-linecap:
  round;

  stroke-linejoin:
  round;
}

.nuke-mp-body {
  position: relative;

  display: grid;

  grid-template-columns:
  72px
  minmax(0,1fr);

  grid-template-rows:
  auto
  auto
  auto;

  column-gap: 12px;

  align-items: center;

  padding:
  2px 14px
  8px;
}

.nuke-mp-artwork {
  grid-row:
  1 / span 3;

  position: relative;

  width: 72px;
  height: 72px;

  overflow: hidden;

  border-radius: 10px;

  background:
  rgba(255,255,255,.05);

  background-position:
  center;

  background-size:
  cover;

  box-shadow:
  0 8px 24px
  rgba(0,0,0,.28),
  inset 0 0 0 1px
  rgba(255,255,255,.06);
}

.nuke-mp-art-image {
  position: relative;
  z-index: 1;

  display: block;

  width: 100%;
  height: 100%;

  border-radius: inherit;

  object-fit: cover;
}

.nuke-mp-art-image[hidden] {
  display: none;
}

.nuke-mp-art-placeholder {
  position: absolute;
  inset: 0;

  z-index: 0;

  display: grid;
  place-items: center;

  color:
  rgba(255,255,255,.35);

  font-size: 28px;
  font-weight: 800;
}

.nuke-mp-metadata {
  min-width: 0;
}

.nuke-mp-title,
.nuke-mp-artist {
  overflow: hidden;

  white-space: nowrap;

  text-overflow:
  ellipsis;
}

.nuke-mp-title {
  font-size: 14px;
  font-weight: 700;

  color:
  rgba(255,255,255,.96);
}

.nuke-mp-artist {
  margin-top: 2px;

  color:
  rgba(255,255,255,.53);

  font-size: 11px;
}

.nuke-mp-controls {
  display: flex;
  align-items: center;
  justify-content: center;

  gap: 16px;

  padding-top: 6px;
}

.nuke-mp-progress {
  display: grid;

  grid-template-columns:
  31px
  minmax(0,1fr)
  31px;

  gap: 7px;

  align-items:
  center;

  padding-top: 6px;
}

.nuke-mp-time {
  color:
  rgba(255,255,255,.43);

  font-size: 9px;

  font-variant-numeric:
  tabular-nums;
}

.nuke-mp-time:last-child {
  text-align: right;
}

.nuke-mp-seek {
  --nuke-mp-progress: 0%;

  width: 100%;
  height: 3px;

  margin: 0;

  appearance: none;

  border: 0;

  outline: none;

  border-radius: 100px;

  background:
  linear-gradient(
    to right,
    var(--nuke-mp-accent) 0%,
                  var(--nuke-mp-accent)
                  var(--nuke-mp-progress),
                  rgba(255,255,255,.19)
                  var(--nuke-mp-progress),
                  rgba(255,255,255,.19) 100%
  );

  cursor: pointer;
}

.nuke-mp-seek::-webkit-slider-thumb {
  appearance: none;

  width: 9px;
  height: 9px;

  border: 0;

  border-radius: 50%;

  background:
  var(--nuke-mp-accent);
}

.nuke-mp-seek::-moz-range-thumb {
  width: 9px;
  height: 9px;

  border: 0;

  border-radius: 50%;

  background:
  var(--nuke-mp-accent);
}

.nuke-mp-lyrics-panel {
  display: block;

  max-height: 0;

  overflow: hidden;

  opacity: 0;

  border-top:
  1px solid
  rgba(255,255,255,.05);

  transition:
  max-height .25s ease,
  opacity .18s ease;
}

#nuke-mp-panel.nuke-mp-lyrics-open {
width:
min(
  520px,
  calc(100vw - 28px)
);
}

#nuke-mp-panel.nuke-mp-lyrics-open
.nuke-mp-lyrics-panel {
  max-height: 550px;
  opacity: 1;
}

.nuke-mp-lyrics-toolbar {
  display: flex;

  align-items: center;
  justify-content: space-between;

  gap: 8px;

  padding:
  9px 10px
  8px 13px;

  border-bottom:
  1px solid
  rgba(255,255,255,.05);
}

.nuke-mp-lyrics-heading {
  min-width: 0;

  display: flex;
  align-items: baseline;

  gap: 7px;
}

.nuke-mp-lyrics-title {
  font-size: 11px;
  font-weight: 700;
}

.nuke-mp-lyrics-source {
  overflow: hidden;

  max-width: 130px;

  white-space: nowrap;

  text-overflow:
  ellipsis;

  color:
  var(--nuke-mp-accent);

  font-size: 8px;
  font-weight: 700;

  letter-spacing:
  .5px;

  text-transform:
  uppercase;
}

.nuke-mp-text-button {
  font-size: 10px;
  font-weight: 700;
}

.nuke-mp-lyrics-body {
  max-height: 390px;
  min-height: 0;

  overflow:
  auto;

  overscroll-behavior:
  contain;

  scrollbar-width:
  thin;

  padding:
  13px 14px
  20px;
}

.nuke-mp-lyrics-list {
  display: flex;

  flex-direction:
  column;

  align-items:
  stretch;

  gap: 3px;
}

.nuke-mp-lyric-line {
  width: 100%;

  padding:
  6px 7px;

  border: 0;

  border-radius: 7px;

  color:
  rgba(255,255,255,.43);

  background:
  transparent;

  font-size:
  var(--nuke-mp-lyrics-size);

  line-height:
  1.5;

  text-align:
  center;

  transition:
  color .16s ease,
  transform .16s ease,
  background .16s ease;
}

button.nuke-mp-lyric-line {
  cursor: pointer;
}

.nuke-mp-lyric-line.clickable:hover {
  color:
  rgba(255,255,255,.78);

  background:
  rgba(255,255,255,.045);
}

.nuke-mp-lyric-line.active {
  color: #fff;

  transform:
  scale(1.015);
}

.nuke-mp-lyrics-plain {
  color:
  rgba(255,255,255,.82);

  font-size:
  var(--nuke-mp-lyrics-size);

  line-height:
  1.6;

  text-align:
  center;

  white-space:
  pre-wrap;
}

.nuke-mp-lyrics-status,
.nuke-mp-queue-empty {
  min-height: 170px;

  display: grid;

  place-items: center;

  padding: 16px;

  color:
  rgba(255,255,255,.40);

  font-size: 11px;

  text-align:
  center;
}

.nuke-mp-lyrics-status {
  min-height: 120px;
}

#nuke-mp-queue-panel {
--nuke-mp-accent: #1ed760;

position: fixed;

right: 25px;

bottom: 300px;

z-index: 100000;

box-sizing:
border-box;

width:
min(
  390px,
  calc(100vw - 28px)
);

max-height:
min(
  550px,
  calc(100vh - 120px)
);

overflow: hidden;

display: flex;

flex-direction:
column;

color: #fff;

border:
1px solid
rgba(255,255,255,.08);

border-radius: 16px;

background:
linear-gradient(
  135deg,
  rgba(20,20,23,.96),
                rgba(9,9,11,.985)
);

background-clip:
padding-box;

box-shadow:
0 22px 60px
rgba(0,0,0,.65);
}

#nuke-mp-queue-panel[hidden] {
display: none;
}

.nuke-mp-queue-header {
  display: flex;

  align-items: center;
  justify-content: space-between;

  padding:
  11px 10px
  8px 14px;

  border-bottom:
  1px solid
  rgba(255,255,255,.05);
}

.nuke-mp-queue-title {
  max-width: 260px;

  overflow:
  hidden;

  white-space:
  nowrap;

  text-overflow:
  ellipsis;

  font-size:
  12px;

  font-weight:
  700;
}

.nuke-mp-tabs {
  display: grid;

  grid-template-columns:
  1fr 1fr;

  gap: 3px;

  padding: 7px;

  border-bottom:
  1px solid
  rgba(255,255,255,.05);
}

.nuke-mp-tab {
  border: 0;

  padding:
  7px 8px;

  border-radius: 8px;

  color:
  rgba(255,255,255,.43);

  background:
  transparent;

  font-size: 10px;

  font-weight: 700;

  cursor: pointer;
}

.nuke-mp-tab:hover {
  color: #fff;

  background:
  rgba(255,255,255,.05);
}

.nuke-mp-tab.active {
  color: #fff;

  background:
  rgba(255,255,255,.08);
}

.nuke-mp-queue-content {
  min-height: 100px;

  overflow:
  auto;

  scrollbar-width:
  thin;
}

.nuke-mp-list {
  display: flex;

  flex-direction:
  column;

  gap: 2px;

  padding: 5px;
}

.nuke-mp-queue-row {
  display: grid;

  grid-template-columns:
  minmax(0,1fr)
  30px;

  align-items:
  center;

  border-radius:
  9px;
}

.nuke-mp-queue-row.current {
  background:
  rgba(255,255,255,.05);
}

.nuke-mp-queue-main,
.nuke-mp-playlist-track,
.nuke-mp-playlist-row {
  min-width: 0;

  border: 0;

  background:
  transparent;

  color: #fff;

  cursor: pointer;

  text-align: left;
}

.nuke-mp-queue-main,
.nuke-mp-playlist-track {
  display: grid;

  grid-template-columns:
  31px
  minmax(0,1fr);

  gap: 3px;

  align-items:
  center;

  padding:
  8px 7px;

  border-radius:
  8px;
}

.nuke-mp-queue-main:hover,
.nuke-mp-playlist-track:hover,
.nuke-mp-playlist-row:hover {
  background:
  rgba(255,255,255,.045);
}

.nuke-mp-list-thumb {
  position: relative;

  width: 28px;
  height: 28px;

  display: grid;
  place-items: center;

  overflow: hidden;

  border-radius: 7px;

  color:
  rgba(255,255,255,.28);

  background:
  rgba(255,255,255,.055);

  box-shadow:
  inset 0 0 0 1px
  rgba(255,255,255,.06);

  font-size: 9px;

  font-variant-numeric:
  tabular-nums;
}

.nuke-mp-list-thumb-number {
  position: relative;
  z-index: 0;
}

.nuke-mp-list-thumb-image {
  position: absolute;
  inset: 0;

  z-index: 1;

  display: block;

  width: 100%;
  height: 100%;

  border-radius: inherit;

  object-fit: cover;
}

.nuke-mp-list-info {
  min-width: 0;

  display: flex;

  flex-direction:
  column;

  gap: 2px;
}

.nuke-mp-list-title,
.nuke-mp-list-artist,
.nuke-mp-playlist-name,
.nuke-mp-playlist-count,
.nuke-mp-playlist-detail-name {
  overflow:
  hidden;

  white-space:
  nowrap;

  text-overflow:
  ellipsis;
}

.nuke-mp-list-title {
  font-size: 10px;

  font-weight:
  650;
}

.nuke-mp-list-artist {
  color:
  rgba(255,255,255,.43);

  font-size: 9px;
}

.nuke-mp-current-badge {
  margin-top: 2px;

  color:
  var(--nuke-mp-accent);

  font-size: 7px;

  font-weight:
  700;

  letter-spacing:
  .5px;

  text-transform:
  uppercase;
}

.nuke-mp-remove-button {
  width: 26px;
  height: 26px;

  border: 0;

  border-radius: 7px;

  color:
  rgba(255,255,255,.30);

  background:
  transparent;

  cursor: pointer;
}

.nuke-mp-remove-button:hover {
  color:
  rgba(255,110,110,.95);

  background:
  rgba(255,255,255,.05);
}

.nuke-mp-remove-button svg {
  width: 13px;
  height: 13px;

  fill: none;

  stroke:
  currentColor;

  stroke-width:
  2;
}

.nuke-mp-queue-footer {
  padding: 6px;

  border-top:
  1px solid
  rgba(255,255,255,.05);
}

.nuke-mp-clear-button {
  width: 100%;

  padding: 8px;

  border: 0;

  border-radius: 8px;

  color:
  rgba(255,255,255,.66);

  background:
  rgba(255,255,255,.05);

  font-size: 9px;

  cursor: pointer;
}

.nuke-mp-clear-button:hover {
  color: #fff;

  background:
  rgba(255,255,255,.08);
}

.nuke-mp-playlist-row {
  width: 100%;

  display: grid;

  grid-template-columns:
  42px
  minmax(0,1fr);

  gap: 9px;

  align-items:
  center;

  padding: 8px;

  border-radius: 9px;
}

.nuke-mp-playlist-art {
  position: relative;

  width: 42px;
  height: 42px;

  display: grid;
  place-items: center;

  overflow: hidden;

  border-radius: 8px;

  color:
  rgba(255,255,255,.40);

  background:
  linear-gradient(
    135deg,
    rgba(255,255,255,.11),
                  rgba(255,255,255,.03)
  );

  background-position:
  center;

  background-size:
  cover;

  box-shadow:
  inset 0 0 0 1px
  rgba(255,255,255,.06);

  font-size: 15px;
  font-weight: 700;
}

.nuke-mp-playlist-art-label {
  position: relative;
  z-index: 0;
}

.nuke-mp-playlist-art-image {
  position: absolute;
  inset: 0;

  z-index: 1;

  display: block;

  width: 100%;
  height: 100%;

  border-radius: inherit;

  object-fit: cover;
}

.nuke-mp-playlist-info {
  min-width: 0;

  display: flex;

  flex-direction:
  column;

  gap: 3px;
}

.nuke-mp-playlist-name {
  font-size: 10px;

  font-weight:
  650;
}

.nuke-mp-playlist-count {
  color:
  rgba(255,255,255,.40);

  font-size: 8px;
}

.nuke-mp-playlist-header {
  display: flex;

  align-items:
  center;

  gap: 5px;

  padding: 5px;

  border-bottom:
  1px solid
  rgba(255,255,255,.05);
}

.nuke-mp-back-button {
  width: 28px;
  height: 28px;

  border: 0;

  border-radius: 8px;

  color:
  rgba(255,255,255,.62);

  background:
  transparent;

  cursor: pointer;
}

.nuke-mp-playlist-detail-name {
  min-width: 0;

  font-size: 10px;

  font-weight:
  700;
}

#nuke-mp-toast {
position: fixed;

left: 50%;
bottom: 25px;

z-index: 100001;

transform:
translate(
  -50%,
  12px
);

padding:
8px 11px;

border:
1px solid
rgba(255,255,255,.10);

border-radius:
9px;

color: #fff;

background:
rgba(12,12,14,.90);

font-size: 9px;

opacity: 0;

pointer-events: none;

transition:
opacity .18s ease,
transform .18s ease;
}

#nuke-mp-toast.visible {
opacity: 1;

transform:
translate(
  -50%,
  0
);
}

#nuke-mp-panel button:focus:not(:focus-visible),
#nuke-mp-queue-panel button:focus:not(:focus-visible) {
  outline: none;
}

#nuke-mp-panel button:focus-visible,
#nuke-mp-queue-panel button:focus-visible {
  outline:
  2px solid
  var(--nuke-mp-accent);

  outline-offset: 2px;
}

#nuke-mp-panel .nuke-mp-seek:focus-visible {
  outline:
  2px solid
  var(--nuke-mp-accent);

  outline-offset: 4px;
}

.nuke-mp-queue-content::-webkit-scrollbar,
.nuke-mp-lyrics-body::-webkit-scrollbar {
  width: 6px;
}

.nuke-mp-queue-content::-webkit-scrollbar-track,
.nuke-mp-lyrics-body::-webkit-scrollbar-track {
  background: transparent;
}

.nuke-mp-queue-content::-webkit-scrollbar-thumb,
.nuke-mp-lyrics-body::-webkit-scrollbar-thumb {
  border-radius: 100px;

  background:
  rgba(255,255,255,.16);
}

.nuke-mp-queue-content::-webkit-scrollbar-thumb:hover,
.nuke-mp-lyrics-body::-webkit-scrollbar-thumb:hover {
  background:
  rgba(255,255,255,.26);
}

@media (max-width: 600px) {
  #nuke-mp-panel {
  right: 14px;
  bottom: 96px;
  }

  #nuke-mp-queue-panel {
  right: 14px;
  bottom: 300px;
  }

  #nuke-mp-panel.nuke-mp-lyrics-open {
  width:
  calc(100vw - 28px);
  }
}

/* in-app fallback for hosts that block window.open (Tauri/WebKitGTK) */

#nuke-mp-detached-overlay {
--nuke-mp-accent: #1ed760;

position: fixed;
left: 60px;
top: 72px;
z-index: 100002;

box-sizing: border-box;

width: 390px;
min-width: 300px;
min-height: 196px;
max-width: calc(100vw - 24px);
max-height: calc(100vh - 24px);

display: flex;
flex-direction: column;
gap: 8px;

padding: 12px;

overflow: hidden;
resize: both;

border: 1px solid rgba(255,255,255,.10);
border-radius: 14px;

background:
linear-gradient(
  145deg,
  rgba(30,30,34,.97),
  rgba(10,10,12,.99)
);

box-shadow:
0 22px 65px rgba(0,0,0,.72);

color: #fff;

font-family:
-apple-system,
BlinkMacSystemFont,
"Segoe UI",
sans-serif;

user-select: none;
}

.nuke-mp-detached-header {
display: flex;
align-items: center;
justify-content: space-between;

padding: 0 0 2px;

cursor: grab;
}

.nuke-mp-detached-header:active {
cursor: grabbing;
}

.nuke-mp-detached-actions {
display: flex;
align-items: center;
gap: 2px;
}

.nuke-mp-detached-brand {
color: var(--nuke-mp-accent);

font-size: 10px;
font-weight: 700;
letter-spacing: .2px;
}

.nuke-mp-detached-close {
width: 24px;
height: 24px;

padding: 0;

display: grid;
place-items: center;

border: 0;
border-radius: 6px;

color: rgba(255,255,255,.55);
background: transparent;

cursor: pointer;
}

.nuke-mp-detached-close:hover {
color: #fff;
background: rgba(255,255,255,.08);
}

.nuke-mp-detached-close svg {
width: 13px;
height: 13px;

fill: none;
stroke: currentColor;
stroke-width: 2.2;
stroke-linecap: round;
}

.nuke-mp-detached-body {
display: grid;

grid-template-columns:
64px
minmax(0,1fr);

gap: 11px;

align-items: center;

min-width: 0;
}

.nuke-mp-detached-artwork {
position: relative;

width: 64px;
height: 64px;

overflow: hidden;

border-radius: 9px;

background: rgba(255,255,255,.05);

box-shadow:
inset 0 0 0 1px rgba(255,255,255,.06);
}

.nuke-mp-detached-artwork img {
position: relative;
z-index: 1;

width: 100%;
height: 100%;

display: block;

object-fit: cover;
}

.nuke-mp-detached-artwork img[hidden] {
display: none;
}

.nuke-mp-detached-placeholder {
position: absolute;
inset: 0;

display: grid;
place-items: center;

color: rgba(255,255,255,.30);

font-size: 23px;
font-weight: 800;
}

.nuke-mp-detached-metadata {
min-width: 0;
}

.nuke-mp-detached-title,
.nuke-mp-detached-artist {
overflow: hidden;

white-space: nowrap;
text-overflow: ellipsis;
}

.nuke-mp-detached-title {
font-size: 13px;
font-weight: 700;
}

.nuke-mp-detached-artist {
margin-top: 3px;

color: rgba(255,255,255,.52);

font-size: 11px;
}

.nuke-mp-detached-progress {
display: grid;

grid-template-columns:
31px
minmax(0,1fr)
31px;

gap: 7px;

align-items: center;
}

.nuke-mp-detached-time {
color: rgba(255,255,255,.43);

font-size: 9px;
font-variant-numeric: tabular-nums;
}

.nuke-mp-detached-time:last-child {
text-align: right;
}

.nuke-mp-detached-seek {
--nuke-mp-progress: 0%;

width: 100%;
height: 3px;

margin: 0;

appearance: none;
-webkit-appearance: none;

border: 0;
border-radius: 100px;

outline: none;

background:
linear-gradient(
  to right,
  var(--nuke-mp-accent) 0%,
  var(--nuke-mp-accent) var(--nuke-mp-progress),
  rgba(255,255,255,.19) var(--nuke-mp-progress),
  rgba(255,255,255,.19) 100%
);

cursor: pointer;
}

.nuke-mp-detached-seek::-webkit-slider-thumb {
appearance: none;
-webkit-appearance: none;

width: 9px;
height: 9px;

border: 0;
border-radius: 50%;

background: var(--nuke-mp-accent);
}

.nuke-mp-detached-seek::-moz-range-thumb {
width: 9px;
height: 9px;

border: 0;
border-radius: 50%;

background: var(--nuke-mp-accent);
}

.nuke-mp-detached-controls {
display: flex;
align-items: center;
justify-content: center;

gap: 18px;

padding-top: 1px;
}

.nuke-mp-detached-button {
width: 32px;
height: 32px;

padding: 0;

display: inline-flex;
align-items: center;
justify-content: center;

border: 0;
border-radius: 8px;

color: rgba(255,255,255,.68);
background: transparent;

cursor: pointer;

transition:
color .15s ease,
background .15s ease,
transform .15s ease;
}

.nuke-mp-detached-button:hover {
color: #fff;
background: rgba(255,255,255,.08);
}

.nuke-mp-detached-button:active {
transform: scale(.95);
}

.nuke-mp-detached-button svg {
width: 15px;
height: 15px;

fill: none;
stroke: currentColor;
stroke-width: 2.1;
stroke-linecap: round;
stroke-linejoin: round;
}

.nuke-mp-detached-play {
width: 36px;
height: 36px;

border-radius: 50%;

color: #050505;
background: var(--nuke-mp-accent);
}

.nuke-mp-detached-play:hover {
color: #050505;
background: var(--nuke-mp-accent);
filter: brightness(1.06);
}

@media (max-width: 900px) {
  #nuke-mp-panel.nuke-mp-fullscreen.nuke-mp-lyrics-open {
    grid-template-columns: minmax(0,1fr);
    grid-template-rows: auto minmax(0,1fr) minmax(160px,40vh) auto;
    grid-template-areas:
      "mp-header"
      "mp-body"
      "mp-lyrics"
      "mp-footer";
  }
}
`;

function installStyles() {
  styleNode?.remove();

  styleNode =
  document.createElement(
    "style"
  );

  styleNode.id =
  "nuke-mp-styles";

    styleNode.textContent =
    CSS;

    document.head.appendChild(
      styleNode
    );

    addCleanup(() =>
    styleNode?.remove()
    );
}

function buildToast() {
  document.getElementById(
    "nuke-mp-toast"
  )?.remove();

  const toast =
  createElement(
    "div",
    "nuke-mp-toast"
  );

  toast.id =
  "nuke-mp-toast";

    document.body.appendChild(
      toast
    );
}

// lifecycle

async function onLoad(pluginApi) {
  api = pluginApi;

  await registerSettings();
}

async function onEnable(pluginApi) {
  api = pluginApi;
  state.api = pluginApi;

  await loadSettings();

  installStyles();
  buildPlayer();
  buildQueuePanel();
  buildToast();

  setupSettingSubscriptions();
  setupSubscriptions();
  setupMediaSession();

  startThemeWatcher();
  startPlaybackAnimation();

  await initializeCurrentState();

  updateTrackUI();

  showPlayer();
  updateTheme();
  renderInterfaceText();
  renderLyrics();
  renderQueuePanel();
  syncDetachedPlayer();
}

async function onDisable() {
  for (
    const cleanup
    of state.cleanup.splice(0)
  ) {
    try {
      cleanup();
    } catch (error) {
      log(
        "cleanup failed",
        error
      );
    }
  }

  if (
    state.lyrics.controller
  ) {
    state.lyrics.controller.abort();
    state.lyrics.controller =
    null;
  }

  if (
    state.animationFrame
  ) {
    cancelAnimationFrame(
      state.animationFrame
    );

    state.animationFrame =
    null;
  }

  closeDetachedPlayer();

  document
  .getElementById(
    "nuke-mp-panel"
  )
  ?.remove();

  document
  .getElementById(
    "nuke-mp-queue-panel"
  )
  ?.remove();

  document
  .getElementById(
    "nuke-mp-toast"
  )
  ?.remove();

  styleNode?.remove();

  styleNode =
  null;

  panel =
  null;

  queuePanel =
  null;

  artworkCache.clear();
  lyricsCache.clear();

  state.track =
  null;

  state.queue = {
    items: [],
    currentIndex: -1,
    currentItemId: ""
  };

  state.playlists =
  [];

  state.selectedPlaylist =
  null;

  state.queueOpen =
  false;

  state.lyricsOpen =
  false;

  clearLyricsState();

  state.api =
  null;

  api =
  null;
}

module.exports = {
  onLoad,
  onEnable,
  onDisable
};
