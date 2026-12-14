// 1. Register Service Worker (supports ./js/sw.js or ./sw.js)
if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    const swPath = './js/sw.js';
    navigator.serviceWorker.register(swPath, { scope: './' }).catch(() => {
      navigator.serviceWorker.register('./sw.js').catch((err) => {
        console.warn('Service Worker registration failed:', err);
      });
    });
  });
}

// 2. Theme Mode Management (Dark, Light, Auto)
const THEME_STORAGE_KEY = 'pv_theme_mode';
const systemThemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
let currentThemeMode = localStorage.getItem(THEME_STORAGE_KEY) || 'dark';

function resolveEffectiveTheme(mode) {
  if (mode === 'auto') {
    return systemThemeQuery.matches ? 'dark' : 'light';
  }
  return mode === 'light' ? 'light' : 'dark';
}

function setClasses(el, addList = [], removeList = []) {
  if (!el) return;
  removeList.forEach((cls) => el.classList.remove(cls));
  addList.forEach((cls) => el.classList.add(cls));
}

function syncThemeSurfaceClasses(effectiveTheme) {
  const isDark = effectiveTheme === 'dark';
  const rootEl = document.documentElement;
  const bodyEl = document.body;

  rootEl.classList.toggle('dark', isDark);
  rootEl.setAttribute('data-theme', effectiveTheme);

  setClasses(
    bodyEl,
    isDark ? ['bg-zinc-950', 'text-zinc-100'] : ['bg-zinc-100', 'text-zinc-900'],
    isDark ? ['bg-zinc-100', 'text-zinc-900'] : ['bg-zinc-950', 'text-zinc-100']
  );

  setClasses(
    document.getElementById('appHeader'),
    isDark ? ['bg-zinc-950/90', 'border-zinc-800/80'] : ['bg-white/95', 'border-zinc-200'],
    isDark ? ['bg-white/95', 'border-zinc-200'] : ['bg-zinc-950/90', 'border-zinc-800/80']
  );

  setClasses(
    document.getElementById('brandTitleText'),
    isDark ? ['text-white'] : ['text-zinc-900'],
    isDark ? ['text-zinc-900'] : ['text-white']
  );

  setClasses(
    document.getElementById('folderStatus'),
    isDark ? ['text-zinc-400'] : ['text-zinc-500'],
    isDark ? ['text-zinc-500'] : ['text-zinc-400']
  );

  ['toggleSearchBtn', 'settingsDropdownBtn'].forEach((id) => {
    setClasses(
      document.getElementById(id),
      isDark
        ? ['bg-zinc-800', 'hover:bg-zinc-700', 'text-zinc-200', 'border-zinc-700']
        : ['bg-zinc-100', 'hover:bg-zinc-200', 'text-zinc-800', 'border-zinc-300'],
      isDark
        ? ['bg-zinc-100', 'hover:bg-zinc-200', 'text-zinc-800', 'border-zinc-300']
        : ['bg-zinc-800', 'hover:bg-zinc-700', 'text-zinc-200', 'border-zinc-700']
    );
  });

  setClasses(
    document.getElementById('navTabsContainer'),
    isDark ? ['bg-zinc-900', 'border-zinc-800'] : ['bg-zinc-200/80', 'border-zinc-300'],
    isDark ? ['bg-zinc-200/80', 'border-zinc-300'] : ['bg-zinc-900', 'border-zinc-800']
  );

  setClasses(
    document.getElementById('searchInput'),
    isDark ? ['bg-zinc-900', 'border-zinc-800', 'text-zinc-100'] : ['bg-white', 'border-zinc-300', 'text-zinc-900'],
    isDark ? ['bg-white', 'border-zinc-300', 'text-zinc-900'] : ['bg-zinc-900', 'border-zinc-800', 'text-zinc-100']
  );

  setClasses(
    document.getElementById('settingsDropdownMenu'),
    isDark ? ['bg-zinc-900', 'border-zinc-700', 'divide-zinc-800'] : ['bg-white', 'border-zinc-200', 'divide-zinc-200'],
    isDark ? ['bg-white', 'border-zinc-200', 'divide-zinc-200'] : ['bg-zinc-900', 'border-zinc-700', 'divide-zinc-800']
  );

  document.querySelectorAll('#settingsDropdownMenu button[type="button"]:not(.theme-mode-btn)').forEach((btn) => {
    setClasses(
      btn,
      isDark ? ['text-zinc-200', 'hover:bg-zinc-800'] : ['text-zinc-800', 'hover:bg-zinc-100'],
      isDark ? ['text-zinc-800', 'hover:bg-zinc-100'] : ['text-zinc-200', 'hover:bg-zinc-800']
    );
  });

  setClasses(
    document.getElementById('themeModeGroup'),
    isDark ? ['bg-zinc-950', 'border-zinc-800'] : ['bg-zinc-100', 'border-zinc-200'],
    isDark ? ['bg-zinc-100', 'border-zinc-200'] : ['bg-zinc-950', 'border-zinc-800']
  );

  setClasses(
    document.getElementById('emptyIconBox'),
    isDark ? ['bg-zinc-900', 'border-zinc-800'] : ['bg-white', 'border-zinc-200'],
    isDark ? ['bg-white', 'border-zinc-200'] : ['bg-zinc-900', 'border-zinc-800']
  );

  setClasses(
    document.getElementById('emptyHeading'),
    isDark ? ['text-white'] : ['text-zinc-900'],
    isDark ? ['text-zinc-900'] : ['text-white']
  );

  setClasses(
    document.getElementById('emptyDesc'),
    isDark ? ['text-zinc-400'] : ['text-zinc-600'],
    isDark ? ['text-zinc-600'] : ['text-zinc-400']
  );

  setClasses(
    document.getElementById('loadDemoBtn'),
    isDark
      ? ['bg-zinc-900', 'hover:bg-zinc-800', 'border-zinc-800', 'text-zinc-300']
      : ['bg-white', 'hover:bg-zinc-50', 'border-zinc-300', 'text-zinc-800'],
    isDark
      ? ['bg-white', 'hover:bg-zinc-50', 'border-zinc-300', 'text-zinc-800']
      : ['bg-zinc-900', 'hover:bg-zinc-800', 'border-zinc-800', 'text-zinc-300']
  );

  setClasses(
    document.getElementById('picturesActionBar'),
    isDark ? ['bg-zinc-900/95', 'border-zinc-800'] : ['bg-white/95', 'border-zinc-200'],
    isDark ? ['bg-white/95', 'border-zinc-200'] : ['bg-zinc-900/95', 'border-zinc-800']
  );

  setClasses(
    document.getElementById('activeContextTitle'),
    isDark ? ['text-white'] : ['text-zinc-900'],
    isDark ? ['text-zinc-900'] : ['text-white']
  );

  setClasses(
    document.getElementById('showAllBtn'),
    isDark ? ['bg-zinc-800', 'hover:bg-zinc-700', 'text-emerald-400'] : ['bg-zinc-100', 'hover:bg-zinc-200', 'text-emerald-600'],
    isDark ? ['bg-zinc-100', 'hover:bg-zinc-200', 'text-emerald-600'] : ['bg-zinc-800', 'hover:bg-zinc-700', 'text-emerald-400']
  );

  setClasses(
    document.getElementById('sortDropdownBtn'),
    isDark ? ['bg-zinc-800', 'hover:bg-zinc-700', 'text-zinc-200'] : ['bg-zinc-100', 'hover:bg-zinc-200', 'text-zinc-800'],
    isDark ? ['bg-zinc-100', 'hover:bg-zinc-200', 'text-zinc-800'] : ['bg-zinc-800', 'hover:bg-zinc-700', 'text-zinc-200']
  );

  setClasses(
    document.getElementById('sortDropdownMenu'),
    isDark
      ? ['bg-zinc-900', 'border-zinc-700', 'divide-zinc-800', 'text-zinc-200']
      : ['bg-white', 'border-zinc-200', 'divide-zinc-200', 'text-zinc-800'],
    isDark
      ? ['bg-white', 'border-zinc-200', 'divide-zinc-200', 'text-zinc-800']
      : ['bg-zinc-900', 'border-zinc-700', 'divide-zinc-800', 'text-zinc-200']
  );

  document.querySelectorAll('.sort-option, #toggleSortDirBtn').forEach((item) => {
    setClasses(
      item,
      isDark ? ['hover:bg-zinc-800'] : ['hover:bg-zinc-100'],
      isDark ? ['hover:bg-zinc-100'] : ['hover:bg-zinc-800']
    );
  });

  document.querySelectorAll('#picturesTimelineContainer h2').forEach((heading) => {
    setClasses(
      heading,
      isDark ? ['text-zinc-200'] : ['text-zinc-900'],
      isDark ? ['text-zinc-900'] : ['text-zinc-200']
    );
  });

  document.querySelectorAll('#albumsGrid > button').forEach((card) => {
    setClasses(
      card,
      isDark ? ['bg-zinc-900', 'border-zinc-800/90'] : ['bg-white', 'border-zinc-200'],
      isDark ? ['bg-white', 'border-zinc-200'] : ['bg-zinc-900', 'border-zinc-800/90']
    );
    const titleP = card.querySelector('p.text-xs');
    setClasses(
      titleP,
      isDark ? ['text-zinc-100'] : ['text-zinc-900'],
      isDark ? ['text-zinc-900'] : ['text-zinc-100']
    );
  });

  const inactiveTab = document.getElementById(activeTab === 'pictures' ? 'tabAlbums' : 'tabAllPictures');
  setClasses(
    inactiveTab,
    isDark ? ['text-zinc-400', 'hover:text-white'] : ['text-zinc-600', 'hover:text-zinc-900'],
    isDark ? ['text-zinc-600', 'hover:text-zinc-900'] : ['text-zinc-400', 'hover:text-white']
  );

  setClasses(
    document.getElementById('totalAlbumBadge'),
    isDark ? ['bg-zinc-800', 'text-zinc-300'] : ['bg-zinc-300', 'text-zinc-800'],
    isDark ? ['bg-zinc-300', 'text-zinc-800'] : ['bg-zinc-800', 'text-zinc-300']
  );
}

function applyThemeMode(mode, save = true) {
  currentThemeMode = ['dark', 'light', 'auto'].includes(mode) ? mode : 'dark';
  if (save) {
    localStorage.setItem(THEME_STORAGE_KEY, currentThemeMode);
  }

  const effective = resolveEffectiveTheme(currentThemeMode);
  const isDark = effective === 'dark';

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', isDark ? '#09090b' : '#ffffff');
  }

  document.querySelectorAll('.theme-mode-btn').forEach((btn) => {
    const btnMode = btn.getAttribute('data-theme-mode');
    const isActive = btnMode === currentThemeMode;
    btn.className = isActive
      ? 'theme-mode-btn flex flex-col items-center justify-center py-1.5 px-1 rounded-md text-[11px] font-bold bg-emerald-500 text-zinc-950 shadow-sm transition'
      : `theme-mode-btn flex flex-col items-center justify-center py-1.5 px-1 rounded-md text-[11px] font-semibold transition ${
          isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-600 hover:text-zinc-900'
        }`;
  });

  syncThemeSurfaceClasses(effective);
}

systemThemeQuery.addEventListener('change', () => {
  if (currentThemeMode === 'auto') {
    applyThemeMode('auto', false);
  }
});

// 3. PWA Install Prompt Handler (Consistent across file://, GitHub Pages, and Live Server)
let deferredPrompt = null;
const installPwaBtn = document.getElementById('installPwaBtn');
const INSTALLED_FLAG_KEY = 'pv_app_installed';

function isStandaloneMode() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    window.matchMedia('(display-mode: minimal-ui)').matches ||
    window.navigator.standalone === true
  );
}

function isAppAlreadyInstalled() {
  if (isStandaloneMode()) {
    try {
      localStorage.setItem(INSTALLED_FLAG_KEY, 'true');
    } catch (_) {}
    return true;
  }
  try {
    return localStorage.getItem(INSTALLED_FLAG_KEY) === 'true';
  } catch (_) {
    return false;
  }
}

function syncInstallButtonVisibility() {
  if (!installPwaBtn) return;
  if (isAppAlreadyInstalled()) {
    installPwaBtn.classList.add('hidden');
  } else {
    installPwaBtn.classList.remove('hidden');
  }
}

syncInstallButtonVisibility();

window.matchMedia('(display-mode: standalone)').addEventListener('change', syncInstallButtonVisibility);
window.matchMedia('(display-mode: fullscreen)').addEventListener('change', syncInstallButtonVisibility);

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  if (isStandaloneMode()) {
    deferredPrompt = null;
    syncInstallButtonVisibility();
    return;
  }
  try {
    localStorage.removeItem(INSTALLED_FLAG_KEY);
  } catch (_) {}
  deferredPrompt = e;
  syncInstallButtonVisibility();
});

window.addEventListener('appinstalled', () => {
  try {
    localStorage.setItem(INSTALLED_FLAG_KEY, 'true');
  } catch (_) {}
  deferredPrompt = null;
  syncInstallButtonVisibility();
});

if (installPwaBtn) {
  installPwaBtn.addEventListener('click', async () => {
    if (isAppAlreadyInstalled()) {
      syncInstallButtonVisibility();
      return;
    }
    if (!deferredPrompt) {
      if (folderStatus) {
        folderStatus.textContent = 'Use browser menu (⋮) -> Install / Add to Home Screen';
      }
      return;
    }
    deferredPrompt.prompt();
    const choiceResult = await deferredPrompt.userChoice;
    if (choiceResult && choiceResult.outcome === 'accepted') {
      try {
        localStorage.setItem(INSTALLED_FLAG_KEY, 'true');
      } catch (_) {}
    }
    deferredPrompt = null;
    syncInstallButtonVisibility();
  });
}

// 4. Application State & All Image Type Support
let allPhotos = [];
let filteredPhotos = [];
let activeTab = 'pictures'; // 'pictures' | 'albums'
let selectedAlbum = null;
let sortBy = 'date'; // 'date' | 'name' | 'path' | 'size'
let sortDesc = true;
let currentLightboxIndex = 0;
const favorites = new Set(JSON.parse(localStorage.getItem('pv_favorites') || '[]'));

const ALL_IMAGE_EXTENSIONS = new Set([
  'jpg', 'jpeg', 'jpe', 'jfif', 'pjpeg', 'pjp',
  'png', 'apng',
  'webp',
  'gif',
  'avif',
  'heic', 'heif', 'hif',
  'svg', 'svgz',
  'bmp', 'dib', 'wbmp',
  'ico', 'cur',
  'tif', 'tiff',
  'jxl',
  'raw', 'dng', 'cr2', 'cr3', 'crw', 'nef', 'nrw', 'arw', 'srf', 'sr2',
  'orf', 'rw2', 'rwl', 'pef', 'raf', 'srw', 'x3f', 'erf', 'kdc', 'dcr', 'mrw'
]);

const NON_IMAGE_EXTENSIONS = new Set([
  'mp4', 'mov', 'avi', 'mkv', 'webm', 'm4v', '3gp',
  'mp3', 'wav', 'ogg', 'm4a', 'aac', 'flac',
  'pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'txt', 'csv', 'json', 'xml', 'html', 'css', 'js',
  'zip', 'rar', '7z', 'tar', 'gz', 'apk', 'exe', 'iso'
]);

function getFileExtension(filename = '') {
  const parts = filename.split('.');
  return parts.length > 1 ? parts.pop().toLowerCase() : '';
}

function isSupportedImageFile(file) {
  if (!file) return false;
  if (file.type && file.type.startsWith('image/')) return true;
  const ext = getFileExtension(file.name);
  if (ALL_IMAGE_EXTENSIONS.has(ext)) return true;
  if (NON_IMAGE_EXTENSIONS.has(ext)) return false;
  return ext === '' || !file.type;
}

function formatDayDateLabel(timestamp) {
  const d = new Date(timestamp || Date.now());
  const now = new Date();

  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfTarget = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const oneDayMs = 86400000;
  const diffDays = Math.round((startOfToday - startOfTarget) / oneDayMs);

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = d.getDate();
  const month = months[d.getMonth()];
  const year2 = String(d.getFullYear()).slice(-2);
  return `${day} ${month} ${year2}`;
}

// DOM References
const emptyState = document.getElementById('emptyState');
const allPicturesView = document.getElementById('allPicturesView');
const albumsView = document.getElementById('albumsView');
const picturesTimelineContainer = document.getElementById('picturesTimelineContainer');
const albumsGrid = document.getElementById('albumsGrid');
const folderStatus = document.getElementById('folderStatus');
const totalPhotoBadge = document.getElementById('totalPhotoBadge');
const totalAlbumBadge = document.getElementById('totalAlbumBadge');
const folderInputFallback = document.getElementById('folderInputFallback');

const toggleSearchBtn = document.getElementById('toggleSearchBtn');
const searchBarContainer = document.getElementById('searchBarContainer');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');

const tabAllPictures = document.getElementById('tabAllPictures');
const tabAlbums = document.getElementById('tabAlbums');
const backToAllBtn = document.getElementById('backToAllBtn');
const activeContextTitle = document.getElementById('activeContextTitle');
const activeContextSubtitle = document.getElementById('activeContextSubtitle');

// Lightbox Elements
const lightboxModal = document.getElementById('lightboxModal');
const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
const lightboxFavBtn = document.getElementById('lightboxFavBtn');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxFallbackBadge = document.getElementById('lightboxFallbackBadge');
const lightboxExtLabel = document.getElementById('lightboxExtLabel');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxMeta = document.getElementById('lightboxMeta');
const lightboxPath = document.getElementById('lightboxPath');
const lightboxSize = document.getElementById('lightboxSize');
const lightboxFavIcon = document.getElementById('lightboxFavIcon');

// 5. Access Device Memory Folder
async function openMemoryFolder() {
  if ('showDirectoryPicker' in window) {
    try {
      const dirHandle = await window.showDirectoryPicker({ mode: 'read' });
      if (folderStatus) folderStatus.textContent = `Scanning "${dirHandle.name}"...`;
      clearObjectUrls();
      const collected = [];
      await scanDirectoryHandle(dirHandle, dirHandle.name, collected);
      setGalleryPhotos(collected, dirHandle.name);
      return;
    } catch (err) {
      if (err.name === 'AbortError') return;
    }
  }
  if (folderInputFallback) folderInputFallback.click();
}

async function scanDirectoryHandle(dirHandle, folderPath, resultList, depth = 0) {
  if (depth > 5) return;
  for await (const entry of dirHandle.values()) {
    if (entry.kind === 'file') {
      const file = await entry.getFile();
      if (isSupportedImageFile(file)) {
        const albumName = folderPath.split('/').pop() || 'Root';
        const fullPath = `${folderPath}/${entry.name}`;
        resultList.push({
          id: `${fullPath}-${file.lastModified}-${file.size}`,
          name: entry.name,
          path: fullPath,
          ext: getFileExtension(entry.name) || 'IMG',
          album: albumName,
          url: URL.createObjectURL(file),
          size: file.size,
          date: file.lastModified
        });
      }
    } else if (entry.kind === 'directory' && !entry.name.startsWith('.')) {
      await scanDirectoryHandle(entry, `${folderPath}/${entry.name}`, resultList, depth + 1);
    }
  }
}

if (folderInputFallback) {
  folderInputFallback.addEventListener('change', (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    clearObjectUrls();
    const rootName = files[0].webkitRelativePath
      ? files[0].webkitRelativePath.split('/')[0]
      : 'Device Folder';

    const collected = files
      .filter((f) => isSupportedImageFile(f))
      .map((file) => {
        const relPath = file.webkitRelativePath || `${rootName}/${file.name}`;
        const parts = relPath.split('/');
        const albumName = parts.length >= 2 ? parts[parts.length - 2] : rootName;
        return {
          id: `${relPath}-${file.lastModified}-${file.size}`,
          name: file.name,
          path: relPath,
          ext: getFileExtension(file.name) || 'IMG',
          album: albumName,
          url: URL.createObjectURL(file),
          size: file.size,
          date: file.lastModified
        };
      });

    setGalleryPhotos(collected, rootName);
  });
}

function clearObjectUrls() {
  allPhotos.forEach((p) => {
    if (p.url && p.url.startsWith('blob:')) URL.revokeObjectURL(p.url);
  });
}

function setGalleryPhotos(photos, sourceLabel) {
  allPhotos = photos;
  selectedAlbum = null;
  if (folderStatus) folderStatus.textContent = `${sourceLabel} (${allPhotos.length})`;
  switchTab('pictures');
  renderGallery();
}

// 6. Sorting Logic
function applySorting(list) {
  const dir = sortDesc ? -1 : 1;
  return [...list].sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }) * dir;
    }
    if (sortBy === 'path') {
      return a.path.localeCompare(b.path, undefined, { numeric: true, sensitivity: 'base' }) * dir;
    }
    if (sortBy === 'size') {
      return ((a.size || 0) - (b.size || 0)) * dir;
    }
    return ((a.date || 0) - (b.date || 0)) * dir;
  });
}

function updateSortUI() {
  ['date', 'name', 'path', 'size'].forEach((key) => {
    const checkEl = document.getElementById(`sortCheck-${key}`);
    if (checkEl) checkEl.classList.toggle('hidden', sortBy !== key);
  });
  const sortLabelMap = { date: 'Date', name: 'Name', path: 'Path', size: 'Size' };
  const dirText = sortDesc ? 'Desc' : 'Asc';
  const dirLabel = document.getElementById('sortDirLabel');
  if (dirLabel) dirLabel.textContent = dirText;
  if (activeContextSubtitle) activeContextSubtitle.textContent = `Sorted by ${sortLabelMap[sortBy]} (${dirText})`;
}

// 7. Render Day/Date Grouped Pictures & Albums
function renderGallery() {
  const query = (searchInput?.value || '').trim().toLowerCase();
  if (clearSearchBtn) clearSearchBtn.classList.toggle('hidden', !query);

  const matched = allPhotos.filter((photo) => {
    const matchesAlbum = !selectedAlbum
      || (selectedAlbum === '__FAVORITES__' ? favorites.has(photo.id) : photo.album === selectedAlbum);
    const matchesQuery = !query
      || photo.name.toLowerCase().includes(query)
      || photo.path.toLowerCase().includes(query)
      || photo.album.toLowerCase().includes(query)
      || photo.ext.toLowerCase().includes(query);
    return matchesAlbum && matchesQuery;
  });

  filteredPhotos = applySorting(matched);

  const albumsMap = buildAlbumsMap();
  if (totalPhotoBadge) totalPhotoBadge.textContent = allPhotos.length;
  if (totalAlbumBadge) totalAlbumBadge.textContent = albumsMap.length;

  if (selectedAlbum) {
    if (backToAllBtn) backToAllBtn.classList.remove('hidden');
    if (activeContextTitle) activeContextTitle.textContent = selectedAlbum === '__FAVORITES__' ? 'Favorites' : selectedAlbum;
  } else {
    if (backToAllBtn) backToAllBtn.classList.add('hidden');
    if (activeContextTitle) activeContextTitle.textContent = 'All Pictures';
  }
  updateSortUI();

  if (allPhotos.length === 0) {
    if (picturesTimelineContainer) picturesTimelineContainer.innerHTML = '';
    if (albumsGrid) albumsGrid.innerHTML = '';
    syncViewVisibility();
    applyThemeMode(currentThemeMode, false);
    return;
  }

  const groupsMap = new Map();
  filteredPhotos.forEach((photo, idx) => {
    const dateLabel = formatDayDateLabel(photo.date);
    if (!groupsMap.has(dateLabel)) {
      groupsMap.set(dateLabel, []);
    }
    groupsMap.get(dateLabel).push({ photo, index: idx });
  });

  if (picturesTimelineContainer) {
    picturesTimelineContainer.innerHTML = Array.from(groupsMap.entries())
      .map(([dateLabel, items]) => `
        <div class="pt-2 pb-1">
          <div class="flex items-center justify-between px-3 py-1.5">
            <h2 class="text-xs font-bold tracking-wide text-zinc-200">${dateLabel}</h2>
            <span class="text-[11px] text-zinc-500 font-medium">${items.length}</span>
          </div>
          <div class="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-0.5">
            ${items.map(({ photo, index }) => {
              const isFav = favorites.has(photo.id);
              return `
                <button type="button" onclick="openLightbox(${index})" class="group relative aspect-square bg-zinc-900 overflow-hidden focus:outline-none">
                  <img
                    src="${photo.url}"
                    alt="${photo.name}"
                    loading="lazy"
                    onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden'); this.nextElementSibling.classList.add('flex');"
                    class="w-full h-full object-cover group-hover:scale-105 transition duration-200"
                  />
                  <span class="hidden w-full h-full flex-col items-center justify-center bg-zinc-800 text-zinc-300 p-1">
                    <i class="bx bxs-file-image text-base text-emerald-400"></i>
                    <span class="text-[9px] font-bold uppercase mt-0.5">${photo.ext}</span>
                  </span>
                  ${isFav ? '<span class="absolute bottom-1 right-1 text-rose-500 drop-shadow"><i class="bx bxs-heart text-xs"></i></span>' : ''}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `)
      .join('');
  }

  if (albumsGrid) {
    albumsGrid.innerHTML = albumsMap
      .map((album) => `
        <button type="button" onclick="openAlbum('${album.key.replace(/'/g, "\\'")}')" class="group text-left bg-zinc-900 border border-zinc-800/90 rounded-xl overflow-hidden hover:border-emerald-500/60 transition animate__animated animate__fadeIn">
          <div class="relative aspect-square bg-zinc-800 overflow-hidden">
            <img
              src="${album.cover}"
              alt="${album.name}"
              loading="lazy"
              onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden'); this.nextElementSibling.classList.add('flex');"
              class="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
            <span class="hidden w-full h-full items-center justify-center bg-zinc-800 text-emerald-400">
              <i class="bx bxs-folder text-3xl"></i>
            </span>
            <span class="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-md bg-black/70 backdrop-blur-sm text-[10px] font-semibold text-white">
              ${album.count}
            </span>
          </div>
          <div class="p-2">
            <p class="text-xs font-semibold text-zinc-100 truncate">${album.name}</p>
            <p class="text-[10px] text-zinc-400">${album.count} items</p>
          </div>
        </button>
      `)
      .join('');
  }

  syncViewVisibility();
  applyThemeMode(currentThemeMode, false);
}

function buildAlbumsMap() {
  const map = new Map();
  const favList = allPhotos.filter((p) => favorites.has(p.id));
  if (favList.length > 0) {
    map.set('__FAVORITES__', {
      key: '__FAVORITES__',
      name: 'Favorites',
      count: favList.length,
      cover: favList[0].url
    });
  }
  for (const photo of allPhotos) {
    if (!map.has(photo.album)) {
      map.set(photo.album, {
        key: photo.album,
        name: photo.album,
        count: 0,
        cover: photo.url
      });
    }
    map.get(photo.album).count += 1;
  }
  return Array.from(map.values());
}

// 8. Navigation & Album Selection
function syncViewVisibility() {
  if (activeTab === 'pictures') {
    if (allPhotos.length === 0) {
      if (emptyState) emptyState.classList.remove('hidden');
      if (allPicturesView) allPicturesView.classList.add('hidden');
      if (albumsView) albumsView.classList.add('hidden');
    } else {
      if (emptyState) emptyState.classList.add('hidden');
      if (allPicturesView) allPicturesView.classList.remove('hidden');
      if (albumsView) albumsView.classList.add('hidden');
    }
  } else {
    if (emptyState) emptyState.classList.add('hidden');
    if (allPicturesView) allPicturesView.classList.add('hidden');
    if (albumsView) albumsView.classList.remove('hidden');
  }
}

function switchTab(tab) {
  activeTab = tab === 'albums' ? 'albums' : 'pictures';

  if (tabAllPictures) {
    tabAllPictures.setAttribute('aria-selected', activeTab === 'pictures' ? 'true' : 'false');
    tabAllPictures.className = activeTab === 'pictures'
      ? 'flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold rounded-lg bg-emerald-500 text-zinc-950 transition'
      : 'flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold rounded-lg text-zinc-400 hover:text-white transition';
  }

  if (tabAlbums) {
    tabAlbums.setAttribute('aria-selected', activeTab === 'albums' ? 'true' : 'false');
    tabAlbums.className = activeTab === 'albums'
      ? 'flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold rounded-lg bg-emerald-500 text-zinc-950 transition'
      : 'flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold rounded-lg text-zinc-400 hover:text-white transition';
  }

  syncViewVisibility();
  applyThemeMode(currentThemeMode, false);
}

window.openAlbum = function (albumKey) {
  selectedAlbum = albumKey;
  switchTab('pictures');
  renderGallery();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// 9. Lightbox Viewer
window.openLightbox = function (index) {
  currentLightboxIndex = index;
  updateLightbox();
  if (lightboxModal) {
    lightboxModal.classList.remove('hidden');
    lightboxModal.classList.add('flex');
  }
};

function closeLightbox() {
  if (lightboxModal) {
    lightboxModal.classList.add('hidden');
    lightboxModal.classList.remove('flex');
  }
  if (lightboxImg) {
    lightboxImg.src = '';
  }
}

function showPrevPhoto() {
  if (!filteredPhotos.length) return;
  currentLightboxIndex = (currentLightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
  updateLightbox();
}

function showNextPhoto() {
  if (!filteredPhotos.length) return;
  currentLightboxIndex = (currentLightboxIndex + 1) % filteredPhotos.length;
  updateLightbox();
}

function updateLightbox() {
  const photo = filteredPhotos[currentLightboxIndex];
  if (!photo) return;

  if (lightboxFallbackBadge) {
    lightboxFallbackBadge.classList.add('hidden');
    lightboxFallbackBadge.classList.remove('flex');
  }
  if (lightboxImg) {
    lightboxImg.classList.remove('hidden');
    lightboxImg.onerror = () => {
      lightboxImg.classList.add('hidden');
      if (lightboxExtLabel) lightboxExtLabel.textContent = `${photo.ext} FORMAT`;
      if (lightboxFallbackBadge) {
        lightboxFallbackBadge.classList.remove('hidden');
        lightboxFallbackBadge.classList.add('flex');
      }
    };
    lightboxImg.src = photo.url;
  }

  if (lightboxTitle) lightboxTitle.textContent = photo.name;
  if (lightboxMeta) lightboxMeta.textContent = `${photo.album} • ${photo.ext.toUpperCase()} • ${currentLightboxIndex + 1} / ${filteredPhotos.length}`;
  if (lightboxPath) lightboxPath.textContent = photo.path || photo.name;
  if (lightboxSize) lightboxSize.textContent = photo.size ? `${(photo.size / 1024).toFixed(1)} KB` : 'Sample Image';

  const isFav = favorites.has(photo.id);
  if (lightboxFavIcon) {
    lightboxFavIcon.className = isFav ? 'bx bxs-heart text-lg text-rose-500 pointer-events-none' : 'bx bx-heart text-lg pointer-events-none';
  }
}

let touchStartX = 0;
const lightboxStage = document.getElementById('lightboxStage');
if (lightboxStage) {
  lightboxStage.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  lightboxStage.addEventListener('touchend', (e) => {
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) showNextPhoto();
      else showPrevPhoto();
    }
  }, { passive: true });
}

function toggleFavoriteCurrent() {
  const photo = filteredPhotos[currentLightboxIndex];
  if (!photo) return;
  if (favorites.has(photo.id)) {
    favorites.delete(photo.id);
  } else {
    favorites.add(photo.id);
  }
  localStorage.setItem('pv_favorites', JSON.stringify(Array.from(favorites)));
  updateLightbox();
  renderGallery();
}

// 10. Sample Fallback Loader
function loadSampleGallery() {
  const sampleAlbums = ['Camera', 'Downloads', 'Travel', 'Screenshots', 'Wallpapers'];
  const sampleExts = ['jpg', 'png', 'webp', 'avif', 'gif'];
  const now = Date.now();
  const dayMs = 86400000;
  const dec11_26 = new Date(2026, 11, 11, 14, 30).getTime();
  const dec05_26 = new Date(2026, 11, 5, 10, 15).getTime();

  const datesPool = [
    now - 3600000,
    now - 7200000,
    now - dayMs - 3600000,
    now - dayMs - 9000000,
    dec11_26,
    dec11_26 - 1800000,
    dec05_26
  ];

  const samples = Array.from({ length: 18 }, (_, i) => {
    const album = sampleAlbums[i % sampleAlbums.length];
    const ext = sampleExts[i % sampleExts.length];
    const ts = datesPool[i % datesPool.length];
    return {
      id: `sample-${i + 1}`,
      name: `IMG_${202600 + i}.${ext}`,
      path: `Storage/${album}/IMG_${202600 + i}.${ext}`,
      ext,
      album,
      url: `https://picsum.photos/seed/pv${i + 25}/600/600`,
      size: 180000 + i * 35000,
      date: ts
    };
  });
  setGalleryPhotos(samples, 'Sample Storage');
}

// Event Listeners
applyThemeMode(currentThemeMode, false);
switchTab('pictures');

['openFolderBtn', 'settingsOpenFolderBtn', 'emptyOpenFolderBtn'].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', openMemoryFolder);
});

const loadDemoBtn = document.getElementById('loadDemoBtn');
if (loadDemoBtn) loadDemoBtn.addEventListener('click', loadSampleGallery);

document.querySelectorAll('.theme-mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.getAttribute('data-theme-mode');
    applyThemeMode(mode, true);
  });
});

if (toggleSearchBtn && searchBarContainer) {
  toggleSearchBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const isHidden = searchBarContainer.classList.contains('hidden');
    searchBarContainer.classList.toggle('hidden', !isHidden);
    if (isHidden && searchInput) {
      setTimeout(() => searchInput.focus(), 50);
    }
  });
}

if (clearSearchBtn && searchInput) {
  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    renderGallery();
    searchInput.focus();
  });
}

if (searchInput) {
  searchInput.addEventListener('input', renderGallery);
}

if (tabAllPictures) {
  tabAllPictures.addEventListener('click', () => {
    selectedAlbum = null;
    switchTab('pictures');
    renderGallery();
  });
}

if (tabAlbums) {
  tabAlbums.addEventListener('click', () => {
    switchTab('albums');
    renderGallery();
  });
}

if (backToAllBtn) {
  backToAllBtn.addEventListener('click', () => {
    selectedAlbum = null;
    switchTab('albums');
    renderGallery();
  });
}

const showAllBtn = document.getElementById('showAllBtn');
if (showAllBtn) {
  showAllBtn.addEventListener('click', () => {
    selectedAlbum = null;
    if (searchInput) searchInput.value = '';
    renderGallery();
  });
}

document.querySelectorAll('.sort-option').forEach((btn) => {
  btn.addEventListener('click', () => {
    sortBy = btn.getAttribute('data-sort-by') || 'date';
    renderGallery();
  });
});

const toggleSortDirBtn = document.getElementById('toggleSortDirBtn');
if (toggleSortDirBtn) {
  toggleSortDirBtn.addEventListener('click', () => {
    sortDesc = !sortDesc;
    renderGallery();
  });
}

if (lightboxCloseBtn) {
  lightboxCloseBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    closeLightbox();
  });
}

if (lightboxFavBtn) {
  lightboxFavBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavoriteCurrent();
  });
}

document.addEventListener('keydown', (e) => {
  if (!lightboxModal || lightboxModal.classList.contains('hidden')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showPrevPhoto();
  if (e.key === 'ArrowRight') showNextPhoto();
});