// ===== STORAGE MODULE =====
// Manages garden persistence via LocalStorage
// Global: window.Storage

var Storage = (function () {
  var GARDEN_KEY = 'plantApp_garden';

  function getGarden() {
    try {
      var raw = localStorage.getItem(GARDEN_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveGarden(garden) {
    localStorage.setItem(GARDEN_KEY, JSON.stringify(garden));
  }

  function addPlant(plantId) {
    var garden = getGarden();
    var already = garden.some(function (p) { return p.id === plantId; });
    if (already) return false;

    var plant = PLANT_CATALOG.find(function (p) { return p.id === plantId; });
    if (!plant) return false;

    garden.push({
      id: plant.id,
      addedAt: new Date().toISOString(),
      lastWatered: null
    });
    saveGarden(garden);
    return true;
  }

  function removePlant(plantId) {
    var garden = getGarden();
    var updated = garden.filter(function (p) { return p.id !== plantId; });
    saveGarden(updated);
  }

  function recordWatering(plantId) {
    var garden = getGarden();
    garden = garden.map(function (p) {
      if (p.id === plantId) {
        return Object.assign({}, p, { lastWatered: new Date().toISOString() });
      }
      return p;
    });
    saveGarden(garden);
  }

  function isInGarden(plantId) {
    return getGarden().some(function (p) { return p.id === plantId; });
  }

  function getGardenEntry(plantId) {
    return getGarden().find(function (p) { return p.id === plantId; }) || null;
  }

  return {
    getGarden: getGarden,
    addPlant: addPlant,
    removePlant: removePlant,
    recordWatering: recordWatering,
    isInGarden: isInGarden,
    getGardenEntry: getGardenEntry
  };
})();
