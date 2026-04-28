// ===== APPLICATION LOGIC =====
// Shared utilities: watering calculations, UI helpers
// Global: window.App

var App = (function () {

  // ---- Watering Logic ----

  function getNextWateringDate(lastWatered, waterDays) {
    if (!lastWatered) return null;
    var last = new Date(lastWatered);
    var next = new Date(last.getTime() + waterDays * 24 * 60 * 60 * 1000);
    return next;
  }

  function getWateringStatus(lastWatered, waterDays) {
    if (!lastWatered) {
      return { label: 'Never watered — water now!', cssClass: 'status-overdue', daysUntil: -999 };
    }
    var next = getNextWateringDate(lastWatered, waterDays);
    var now = new Date();
    var diffMs = next - now;
    var diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return {
        label: 'Overdue by ' + Math.abs(diffDays) + ' day' + (Math.abs(diffDays) !== 1 ? 's' : '') + '!',
        cssClass: 'status-overdue',
        daysUntil: diffDays
      };
    } else if (diffDays === 0) {
      return { label: 'Water today!', cssClass: 'status-soon', daysUntil: 0 };
    } else if (diffDays <= 2) {
      return {
        label: 'Water in ' + diffDays + ' day' + (diffDays !== 1 ? 's' : ''),
        cssClass: 'status-soon',
        daysUntil: diffDays
      };
    } else {
      return {
        label: 'Next watering in ' + diffDays + ' days',
        cssClass: 'status-ok',
        daysUntil: diffDays
      };
    }
  }

  function formatDate(isoString) {
    if (!isoString) return 'Never';
    var d = new Date(isoString);
    return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  // ---- URL Helpers ----

  function getQueryParam(name) {
    var search = window.location.search;
    var params = {};
    search.replace(/^\?/, '').split('&').forEach(function (pair) {
      var parts = pair.split('=');
      if (parts[0]) params[decodeURIComponent(parts[0])] = decodeURIComponent(parts[1] || '');
    });
    return params[name] || null;
  }

  // ---- Toast Notification ----

  function showToast(message) {
    var toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(function () { toast.classList.remove('show'); }, 2800);
  }

  // ---- Garden Count Badge ----

  function updateGardenBadge() {
    var badge = document.getElementById('garden-count');
    if (!badge) return;
    var count = Storage.getGarden().length;
    badge.textContent = count;
    badge.style.display = count > 0 ? 'inline-flex' : 'none';
  }

  // ---- Plant lookup ----

  function getPlantById(id) {
    return PLANT_CATALOG.find(function (p) { return p.id === id; }) || null;
  }

  return {
    getNextWateringDate: getNextWateringDate,
    getWateringStatus: getWateringStatus,
    formatDate: formatDate,
    getQueryParam: getQueryParam,
    showToast: showToast,
    updateGardenBadge: updateGardenBadge,
    getPlantById: getPlantById
  };
})();
