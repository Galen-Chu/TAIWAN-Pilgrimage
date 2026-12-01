// Taiwan Pilgrim Map - Map Module

/**
 * Map instance
 */
let map = null;

/**
 * Marker cluster group
 */
let markerCluster = null;

/**
 * D15 歷史遺構層:遺構節點獨立叢集與圖層開關(v6.9)
 */
let heritageCluster = null;

/**
 * All temple markers
 */
let markers = [];

/**
 * Current temple data
 */
let templeData = [];

/**
 * Initialize the Leaflet map
 * @returns {object} Leaflet map instance
 */
function initMap() {
  // Create map centered on Taiwan
  map = L.map('map', {
    center: [23.7, 120.9],
    zoom: 8,
    minZoom: 7,
    maxZoom: 18,
    zoomControl: true
  });

  // Add OpenStreetMap tile layer
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
  }).addTo(map);

  // Initialize marker cluster
  markerCluster = L.markerClusterGroup({
    showCoverageOnHover: false,
    maxClusterRadius: 50,
    spiderfyOnMaxZoom: true,
    iconCreateFunction: function(cluster) {
      const count = cluster.getChildCount();
      let size = 'small';

      if (count > 10) {
        size = 'medium';
      }
      if (count > 20) {
        size = 'large';
      }

      return L.divIcon({
        html: `<div><span>${count}</span></div>`,
        className: `marker-cluster marker-cluster-${size}`,
        iconSize: L.point(40, 40)
      });
    }
  });

  map.addLayer(markerCluster);

  // v6.9:D15 歷史遺構層獨立叢集(同叢集設定)
  heritageCluster = L.markerClusterGroup({
    showCoverageOnHover: false,
    maxClusterRadius: 50,
    spiderfyOnMaxZoom: true,
    iconCreateFunction: function(cluster) {
      const count = cluster.getChildCount();
      let size = 'small';

      if (count > 10) {
        size = 'medium';
      }
      if (count > 20) {
        size = 'large';
      }

      return L.divIcon({
        html: `<div><span>${count}</span></div>`,
        className: `marker-cluster marker-cluster-${size}`,
        iconSize: L.point(40, 40)
      });
    }
  });

  console.log('Map initialized');
  return map;
}

/**
 * Create custom icon based on deity type
 * @param {string} deity - Deity name
 * @returns {object} Leaflet icon
 */
function createDeityIcon(deity, visited, isHeritage) {
  // Icon colors based on deity type
  const deityColors = {
    "媽祖": "#FF6B6B",          // Red-pink for Mazu
    "五府千歲": "#9B59B6",      // Purple for Wang Ye
    "保生大帝": "#3498DB",      // Blue for Baosheng Dadi
    "關聖帝君": "#E74C3C",      // Red for Guan Di
    "呂洞賓": "#F39C12",        // Orange for Lu Dongbin
    "佛教": "#9B59B6",          // Purple for Buddhist
    "觀音菩薩": "#E91E63",      // Pink for Guanyin
    "土地公": "#8D6E63",        // Brown for Earth God
    "玉皇大帝": "#F1C40F",      // Gold for Jade Emperor
    "地藏菩薩": "#7E57C2",      // Violet for Ksitigarbha
    "阿彌陀佛": "#26A69A"       // Teal for Amitabha
  };

  // D15 歷史遺構層:灰階+⛩ 圖示區別信仰地景歷史層(v6.9)
  const color = isHeritage ? "#757575" : (deityColors[deity] || "#C8102E");
  const glyph = isHeritage ? '⛩' : '🛕';

  return L.divIcon({
    className: 'custom-div-icon',
    html: `<div class="marker-pin${visited ? ' visited' : ''}" style="background-color: ${color};">
             <span class="marker-glyph">${glyph}</span>
           </div>`,
    iconSize: [30, 42],
    iconAnchor: [15, 42],
    popupAnchor: [0, -42]
  });
}

/** 依進香足跡刷新精選標記的「已參拜」樣式 */
function refreshVisitedMarkers(visitedKeys) {
  markers.forEach(marker => {
    const t = marker.templeData;
    marker.setIcon(createDeityIcon(t.mainDeity, visitedKeys.has('t' + t.id), t.landingType === '歷史遺構'));
  });
}

/**
 * Create popup content for a temple
 * @param {object} temple - Temple data object
 * @returns {string} HTML string for popup
 */
function createPopupContent(temple) {
  const lang = window.i18n.getCurrentLanguage();
  const name = lang === 'zh' ? temple.nameZh : (temple.nameEn || temple.nameZh);
  const address = lang === 'zh' ? temple.addressZh : (temple.addressEn || temple.addressZh);
  const deityText = window.i18n.getDeityText(temple.mainDeity);
  const regionText = window.i18n.getRegionText(temple.region);

  const siteText = lang === 'zh' ? '官方網站' : 'Website';
  const callText = lang === 'zh' ? '撥打電話' : 'Call';
  const detailsText = lang === 'zh' ? '查看詳情' : 'View Details';
  const addressLabel = lang === 'zh' ? '地址' : 'Address';
  const deityLabel = lang === 'zh' ? '主神' : 'Deity';

  // Landing-point badge (curated deity landing sites only)
  const landingBadge = temple.landingType
    ? `<div style="display:inline-block;background-color:#C8102E;color:#fff;font-size:12px;padding:2px 8px;border-radius:10px;margin:2px 0 6px 0;">${temple.landingType}</div>`
    : '';

  const lodgingInfo = temple.lodging
    ? `<div class="popup-info"><strong>${window.i18n.getText('lodgingLabel')}:</strong> ${temple.lodging.nameZh}${temple.lodging.noteZh ? '(' + temple.lodging.noteZh + ')' : ''}</div>`
    : '';
  const safeName = String(temple.nameZh).replace(/'/g, "\\'");
  const checkInBtn = `
    <button class="popup-btn popup-btn-details" onclick="journeyCheckIn('t${temple.id}', '${safeName}', '${window.i18n.getDeityText(temple.mainDeity).replace(/'/g, "\\'")}', ${temple.lat}, ${temple.lng})">
      🙏 ${lang === 'zh' ? '參拜打卡' : 'Check In'}
    </button>
  `;

  let actionButtons = '';

  // Add website button if exists
  if (temple.website) {
    actionButtons += `
      <a href="${temple.website}" target="_blank" rel="noopener" class="popup-btn popup-btn-book">
        🌐 ${siteText}
      </a>
    `;
  }

  // Add call button if phone exists
  if (temple.phone) {
    actionButtons += `
      <a href="tel:${temple.phone}" class="popup-btn popup-btn-call">
        📞 ${callText}
      </a>
    `;
  }

  return `
    <div class="popup-content">
      <div class="popup-temple-name">${name}</div>
      ${temple.nameEn && lang === 'zh' ? `<div class="popup-temple-name-en">${temple.nameEn}</div>` : ''}
      ${landingBadge}
      <div class="popup-info">
        <strong>${addressLabel}:</strong><br>
        ${address}
      </div>
      <div class="popup-info">
        <strong>${deityLabel}:</strong> ${deityText}
      </div>
      ${lodgingInfo}
      <div class="popup-actions">
        ${actionButtons}
        <button class="popup-btn popup-btn-details" onclick="showTempleModal(${temple.id})">
          ℹ️ ${detailsText}
        </button>
      </div>
      <div class="popup-actions">${checkInBtn}</div>
    </div>
  `;
}

/**
 * Create a marker for a temple
 * @param {object} temple - Temple data object
 * @returns {object} Leaflet marker
 */
function createMarker(temple) {
  const icon = createDeityIcon(temple.mainDeity, false, temple.landingType === '歷史遺構');
  const marker = L.marker([temple.lat, temple.lng], { icon });

  // Bind popup
  marker.bindPopup(createPopupContent(temple), {
    maxWidth: 300,
    minWidth: 250
  });

  // Store temple data in marker
  marker.templeData = temple;

  // Add click event
  marker.on('click', function() {
    console.log(`Marker clicked: ${temple.nameZh}`);
  });

  return marker;
}

/**
 * Create all markers from temple data
 * v6.9:D15 歷史遺構節點分流入 heritageCluster(獨立圖層開關),其餘入精選叢集
 * @param {array} temples - Array of temple data objects
 */
function createAllMarkers(temples) {
  templeData = temples;
  markers = temples.map(temple => createMarker(temple));

  const heritageMarkers = markers.filter(m => m.templeData.landingType === '歷史遺構');
  const curatedMarkers = markers.filter(m => m.templeData.landingType !== '歷史遺構');

  markerCluster.addLayers(curatedMarkers);
  heritageCluster.addLayers(heritageMarkers);

  console.log(`Created ${markers.length} markers (${curatedMarkers.length} curated, ${heritageMarkers.length} heritage)`);
}

/**
 * Show temple modal with detailed information
 * @param {number} templeId - Temple ID
 */
function showTempleModal(templeId) {
  const temple = templeData.find(t => t.id === templeId);
  if (!temple) {
    console.error(`Temple not found: ${templeId}`);
    return;
  }

  const lang = window.i18n.getCurrentLanguage();
  const name = lang === 'zh' ? temple.nameZh : (temple.nameEn || temple.nameZh);
  const address = lang === 'zh' ? temple.addressZh : (temple.addressEn || temple.addressZh);
  const deityText = window.i18n.getDeityText(temple.mainDeity);
  const regionText = window.i18n.getRegionText(temple.region);

  const siteText = lang === 'zh' ? '🌐 官方網站' : '🌐 Website';
  const callText = lang === 'zh' ? '📞 撥打電話' : '📞 Call';

  // Landing-point badge (curated deity landing sites only)
  const landingBadge = temple.landingType
    ? `<p style="margin:4px 0 12px 0;"><span style="display:inline-block;background-color:#C8102E;color:#fff;font-size:13px;padding:3px 10px;border-radius:12px;">${temple.landingType}</span></p>`
    : '';

  const modalBody = document.getElementById('modal-body');
  modalBody.innerHTML = `
    <h2 class="modal-temple-name">${name}</h2>
    ${temple.nameEn && lang === 'zh' ? `<p class="modal-temple-name-en">${temple.nameEn}</p>` : ''}
    ${landingBadge}

    ${temple.website ? `
    <div class="modal-booking-section">
      <a href="${temple.website}" target="_blank" rel="noopener" class="btn-book-room">
        ${siteText}
      </a>
    </div>
    ` : ''}

    ${temple.phone ? `
    <div class="modal-booking-section">
      <a href="tel:${temple.phone}" class="btn-call-temple">
        ${callText}: ${temple.phone}
      </a>
    </div>
    ` : ''}

    <div class="modal-section">
      <strong>${window.i18n.getText('address')}</strong>
      <p>${address}</p>
    </div>

    ${temple.foundedYear ? `
    <div class="modal-section">
      <strong>${window.i18n.getText('foundedYearLabel')}</strong>
      <p>${temple.foundedYear}</p>
    </div>
    ` : ''}

    ${temple.phone ? `
    <div class="modal-section">
      <strong>${window.i18n.getText('phone')}</strong>
      <p><a href="tel:${temple.phone}">${temple.phone}</a></p>
    </div>
    ` : ''}

    ${temple.website ? `
    <div class="modal-section">
      <strong>${window.i18n.getText('website')}</strong>
      <p><a href="${temple.website}" target="_blank" rel="noopener">${temple.website}</a></p>
    </div>
    ` : ''}

    <div class="modal-section">
      <strong>${window.i18n.getText('deity')}</strong>
      <p>${deityText}</p>
    </div>

    <div class="modal-section">
      <strong>${window.i18n.getText('region')}</strong>
      <p>${regionText}</p>
    </div>

    ${temple.landingType ? `
    <div class="modal-section">
      <strong>${window.i18n.getText('landingLabel')}</strong>
      <p>${temple.landingType}${temple.landingNote ? ' — ' + temple.landingNote : ''}</p>
    </div>
    ` : ''}

    ${temple.originGroup ? `
    <div class="modal-section">
      <strong>${window.i18n.getText('originLabel')}</strong>
      <p>${temple.originGroup}</p>
    </div>
    ` : ''}

    ${temple.lodging ? `
    <div class="modal-section">
      <strong>${window.i18n.getText('lodgingLabel')}</strong>
      <p>${temple.lodging.nameZh}${temple.lodging.noteZh ? '(' + temple.lodging.noteZh + ')' : ''}</p>
    </div>
    ` : ''}

    <div class="modal-section">
      <strong>${window.i18n.getText('historyLabel')}</strong>
      <p class="modal-description">${temple.history || ''}</p>
    </div>

    <button class="btn-add-route" onclick="addTempleToRoute(${temple.id})">
      ${window.i18n.getText('addToRoute')}
    </button>

    <button class="btn-add-route" style="margin-top:6px;" onclick="journeyCheckIn('t${temple.id}', '${String(temple.nameZh).replace(/'/g, "\\'")}', '${window.i18n.getDeityText(temple.mainDeity).replace(/'/g, "\\'")}', ${temple.lat}, ${temple.lng})">
      🙏 ${window.i18n.getText('checkInTitle')}
    </button>
  `;

  // Show modal
  const modal = document.getElementById('temple-modal');
  modal.classList.add('active');
}

/**
 * Close temple modal
 */
function closeTempleModal() {
  const modal = document.getElementById('temple-modal');
  modal.classList.remove('active');
}

/**
 * Initialize layered map controls (v1.0)
 * - 精選廟宇:策展層(預設開啟)
 * - 全量廟宇:內政部 8203 底圖,首次開啟才載入資料檔(D8 延遲載入)
 * - 媽祖源流連結:分香/謁祖/遶境關係線(預設開啟)
 */
function initLayeredMap() {
  const baseCluster = window.baseLayerModule.getCluster();
  const lineageGroup = window.lineageLayerModule.build(templeData);

  L.control.layers(null, {
    '精選廟宇': markerCluster,
    '歷史遺構層(D15)': heritageCluster,
    '全量廟宇(約 1.2 萬筆,首次開啟需載入)': baseCluster,
    '源流連結': lineageGroup
  }, { collapsed: false, position: 'topright' }).addTo(map);

  // 源流連結與歷史遺構層預設開啟(僅加入 control 不會自動顯示)
  lineageGroup.addTo(map);
  heritageCluster.addTo(map);

  // O2:源流圖例(右下角,可摺疊)
  window.lineageLayerModule.addLegend(map);

  // v1.x:進香足跡路線圖層(預設開啟;空紀錄時為空圖層)
  const journeyLayer = window.journeyUI.getLayer();
  L.control.layers(null, { '進香足跡路線': journeyLayer }, { position: 'topright' }).addTo(map);
  journeyLayer.addTo(map);

  // 首次開啟「全量廟宇」圖層時,動態載入 data/moi-temples.js
  map.on('overlayadd', function(e) {
    if (e.layer === baseCluster && !window.baseLayerModule.isLoaded()) {
      window.baseLayerModule.ensureLoaded(function() {
        const selectedDeities = window.filtersModule ? window.filtersModule.getSelectedDeities() : [];
        const selectedRegions = window.filtersModule ? window.filtersModule.getSelectedRegions() : [];
        const lodgingOnly = window.filtersModule ? window.filtersModule.getLodgingOnly() : false;
        const selectedOrigins = window.filtersModule ? window.filtersModule.getSelectedOrigins() : [];
        window.baseLayerModule.applyFilter(selectedDeities, selectedRegions, lodgingOnly, selectedOrigins);
      });
    }
  });
}

/**
 * Update marker popups when language changes
 */
function updateMarkerPopups() {
  markers.forEach(marker => {
    const temple = marker.templeData;
    marker.setPopupContent(createPopupContent(temple));
  });
}

/**
 * Filter markers based on selected deities, regions, lodging, and origin groups
 * @param {array} selectedDeities - Array of selected deity names
 * @param {array} selectedRegions - Array of selected region names
 * @param {boolean} [lodgingOnly] - True to show only temples with lodging (D5)
 * @param {array} [selectedOrigins] - Selected origin group labels (D16;未標記節點於勾選時隱藏)
 */
function filterMarkers(selectedDeities, selectedRegions, lodgingOnly, selectedOrigins) {
  const origins = selectedOrigins || [];

  // Clear both clusters (v6.9: 遺構層同步套用篩選)
  markerCluster.clearLayers();
  heritageCluster.clearLayers();

  // Filter and add back matching markers
  const match = marker => {
    const temple = marker.templeData;
    const deityMatch = selectedDeities.length === 0 || selectedDeities.includes(temple.mainDeity);
    const regionMatch = selectedRegions.length === 0 || selectedRegions.includes(temple.region);
    const lodgingMatch = !lodgingOnly || temple.lodging != null;
    // D16:原鄉為節點屬性,僅作用於精選標記;未標記節點(含遺構)於勾選時隱藏
    const originMatch = origins.length === 0 || (temple.originGroup && origins.includes(temple.originGroup));
    return deityMatch && regionMatch && lodgingMatch && originMatch;
  };

  const filteredMarkers = markers.filter(match);
  const filteredHeritage = filteredMarkers.filter(m => m.templeData.landingType === '歷史遺構');
  const filteredCurated = filteredMarkers.filter(m => m.templeData.landingType !== '歷史遺構');

  markerCluster.addLayers(filteredCurated);
  heritageCluster.addLayers(filteredHeritage);

  // v1.0:全量底圖同步套用篩選(未載入時為 no-op;底層無 originGroup 欄位,原鄉勾選時全隱)
  if (window.baseLayerModule) {
    window.baseLayerModule.applyFilter(selectedDeities, selectedRegions, lodgingOnly, origins);
  }

  // O2:源流線同步套用篩選(未初始化時為 no-op;網絡勾選優先於神明篩選;原鄉為節點屬性,不影響源流線可見性)
  if (window.lineageLayerModule) {
    window.lineageLayerModule.applyFilter();
  }

  console.log(`Filtered to ${filteredMarkers.length} markers`);
}

/**
 * Focus map on a specific temple
 * @param {number} templeId - Temple ID
 */
function focusTemple(templeId) {
  const marker = markers.find(m => m.templeData.id === templeId);
  if (marker) {
    const temple = marker.templeData;
    map.setView([temple.lat, temple.lng], 15, {
      animate: true,
      duration: 0.5
    });
    marker.openPopup();
  }
}

/**
 * Get map instance
 * @returns {object} Leaflet map instance
 */
function getMap() {
  return map;
}

/**
 * Get all markers
 * @returns {array} Array of all markers
 */
function getAllMarkers() {
  return markers;
}

/**
 * Initialize map module
 * @param {array} temples - Array of temple data objects
 * @returns {object} Leaflet map instance
 */
function initMapModule(temples) {
  initMap();
  createAllMarkers(temples);

  // v1.0 分層地圖:精選層 / 全量底圖 / 媽祖源流連結
  initLayeredMap();

  // Set up modal close handlers
  const modalClose = document.getElementById('modal-close');
  if (modalClose) {
    modalClose.addEventListener('click', closeTempleModal);
  }

  const modal = document.getElementById('temple-modal');
  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        closeTempleModal();
      }
    });
  }

  return map;
}

// Make functions globally available
window.showTempleModal = showTempleModal;
window.addTempleToRoute = function(templeId) {
  // This will be implemented in routing.js
  console.log(`Add temple ${templeId} to route`);
  closeTempleModal();
};

// Export functions for use in other modules
window.mapModule = {
  init: initMapModule,
  filter: filterMarkers,
  focus: focusTemple,
  getMap: getMap,
  getAllMarkers: getAllMarkers,
  updatePopups: updateMarkerPopups,
  refreshVisited: refreshVisitedMarkers
};
