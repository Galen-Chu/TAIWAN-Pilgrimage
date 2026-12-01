// Taiwan Pilgrim Map - Filters Module

/**
 * Filter state
 */
let selectedDeities = [];
let selectedRegions = [];
let selectedOrigins = [];
let lodgingOnly = false;

/**
 * Extract unique deities and regions from temple data
 * @param {array} temples - Array of temple data objects
 * @returns {object} Object with deities and regions arrays
 */
function extractFilterOptions(temples) {
  const deities = [...new Set(temples.map(t => t.mainDeity))];
  const regions = [...new Set(temples.map(t => t.region))];
  // D16:原鄉族群標籤僅存在於已標記的精選節點(originGroup 選填)
  const origins = [...new Set(temples.filter(t => t.originGroup).map(t => t.originGroup))];

  // Count occurrences
  const deityCounts = {};
  const regionCounts = {};
  const originCounts = {};

  temples.forEach(temple => {
    deityCounts[temple.mainDeity] = (deityCounts[temple.mainDeity] || 0) + 1;
    regionCounts[temple.region] = (regionCounts[temple.region] || 0) + 1;
    if (temple.originGroup) {
      originCounts[temple.originGroup] = (originCounts[temple.originGroup] || 0) + 1;
    }
  });

  return { deities, regions, origins, deityCounts, regionCounts, originCounts };
}

/**
 * Create filter checkboxes in the sidebar
 * @param {array} temples - Array of temple data objects
 */
function createFilterUI(temples) {
  const { deities, regions, origins, deityCounts, regionCounts, originCounts } = extractFilterOptions(temples);

  // Create deity filters
  const deityFiltersContainer = document.getElementById('deity-filters');
  deityFiltersContainer.innerHTML = '';

  deities.forEach(deity => {
    const count = deityCounts[deity];
    const deityText = window.i18n.getDeityText(deity);
    const label = window.i18n.getCurrentLanguage() === 'zh' ? `${deityText} (${count})` : `${deityText} (${count})`;

    const checkbox = createFilterCheckbox('deity', deity, label);
    deityFiltersContainer.appendChild(checkbox);
  });

  // Create region filters
  const regionFiltersContainer = document.getElementById('region-filters');
  regionFiltersContainer.innerHTML = '';

  regions.sort().forEach(region => {
    const count = regionCounts[region];
    const regionText = window.i18n.getRegionText(region);
    const label = `${regionText} (${count})`;

    const checkbox = createFilterCheckbox('region', region, label);
    regionFiltersContainer.appendChild(checkbox);
  });

  // D16:依原鄉族群篩選(僅列出已標記節點;未標記節點於勾選時隱藏)
  const originFiltersContainer = document.getElementById('origin-filters');
  if (originFiltersContainer) {
    originFiltersContainer.innerHTML = '';

    origins.sort().forEach(origin => {
      const count = originCounts[origin];
      const label = `${origin} (${count})`;

      const checkbox = createFilterCheckbox('origin', origin, label);
      originFiltersContainer.appendChild(checkbox);
    });
  }
}

/**
 * Create a filter checkbox element
 * @param {string} type - Filter type ('deity' or 'region')
 * @param {string} value - Filter value
 * @param {string} label - Display label
 * @returns {HTMLElement} Checkbox element
 */
function createFilterCheckbox(type, value, label) {
  const div = document.createElement('div');
  div.className = 'filter-checkbox';

  const input = document.createElement('input');
  input.type = 'checkbox';
  input.id = `filter-${type}-${value}`;
  input.name = `${type}-filter`;
  input.value = value;

  const labelElement = document.createElement('label');
  labelElement.htmlFor = input.id;
  labelElement.innerHTML = label;

  div.appendChild(input);
  div.appendChild(labelElement);

  // Add event listener
  input.addEventListener('change', handleFilterChange);

  return div;
}

/**
 * Handle filter checkbox change
 * @param {Event} event - Change event
 */
function handleFilterChange(event) {
  const checkbox = event.target;
  const type = checkbox.name.split('-')[0]; // 'deity' or 'region'
  const value = checkbox.value;

  if (checkbox.checked) {
    // Add to selected filters
    if (type === 'deity' && !selectedDeities.includes(value)) {
      selectedDeities.push(value);
    } else if (type === 'region' && !selectedRegions.includes(value)) {
      selectedRegions.push(value);
    } else if (type === 'origin' && !selectedOrigins.includes(value)) {
      selectedOrigins.push(value);
    }
  } else {
    // Remove from selected filters
    if (type === 'deity') {
      selectedDeities = selectedDeities.filter(d => d !== value);
    } else if (type === 'region') {
      selectedRegions = selectedRegions.filter(r => r !== value);
    } else if (type === 'origin') {
      selectedOrigins = selectedOrigins.filter(o => o !== value);
    }
  }

  // Apply filters
  applyFilters();
}

/**
 * Handle lodging-only checkbox change (D5:香客大樓篩選,供進香住宿規劃)
 * @param {Event} event - Change event
 */
function handleLodgingFilterChange(event) {
  lodgingOnly = event.target.checked;
  applyFilters();
}

/**
 * Apply filters to markers
 */
function applyFilters() {
  window.mapModule.filter(selectedDeities, selectedRegions, lodgingOnly, selectedOrigins);
}

/**
 * Clear all filters
 */
function clearFilters() {
  selectedDeities = [];
  selectedRegions = [];
  selectedOrigins = [];
  lodgingOnly = false;

  // Uncheck all checkboxes
  const checkboxes = document.querySelectorAll('.filter-checkbox input[type="checkbox"]');
  checkboxes.forEach(checkbox => {
    checkbox.checked = false;
  });

  // Apply filters (show all)
  applyFilters();
}

/**
 * Initialize filters module
 * @param {array} temples - Array of temple data objects
 */
function initFilters(temples) {
  createFilterUI(temples);

  // Set up clear filters button
  const clearButton = document.getElementById('clear-filters');
  if (clearButton) {
    clearButton.addEventListener('click', clearFilters);
  }

  // Set up lodging-only checkbox (static in index.html)
  const lodgingCheckbox = document.getElementById('lodging-only-filter');
  if (lodgingCheckbox) {
    lodgingCheckbox.addEventListener('change', handleLodgingFilterChange);
  }

  console.log('Filters initialized');
}

/**
 * Get selected deities
 * @returns {array} Array of selected deity names
 */
function getSelectedDeities() {
  return selectedDeities;
}

/**
 * Get selected regions
 * @returns {array} Array of selected region names
 */
function getSelectedRegions() {
  return selectedRegions;
}

/**
 * Get lodging-only filter state
 * @returns {boolean} True if only temples with lodging should show
 */
function getLodgingOnly() {
  return lodgingOnly;
}

/**
 * Get selected origin groups (D16)
 * @returns {array} Array of selected origin labels
 */
function getSelectedOrigins() {
  return selectedOrigins;
}

// Export functions for use in other modules
window.filtersModule = {
  init: initFilters,
  apply: applyFilters,
  clear: clearFilters,
  getSelectedDeities: getSelectedDeities,
  getSelectedRegions: getSelectedRegions,
  getLodgingOnly: getLodgingOnly,
  getSelectedOrigins: getSelectedOrigins
};
