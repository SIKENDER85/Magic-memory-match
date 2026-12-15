// 50 levels ki list. Har tier mein pairs (jodiyan) aur columns badalte hain.
(function () {
  'use strict';
  // [jodiyan, columns]
  var TIERS = [[2,2],[3,3],[4,4],[5,5],[6,4],[8,4],[9,6],[10,5],[12,6],[15,6],[18,6]];
  var L = [];
  for (var i = 0; i < 50; i++) {
    var t = TIERS[Math.min(TIERS.length - 1, Math.floor(i / 4.5))];
    L.push({
      pairs: t[0],
      cols: t[1],
      theme: i % 4,                       // 0 jaanwar, 1 khana, 2 gaadi-khilone, 3 aasmaan
      preview: Math.max(0, 2600 - i * 50) // shuru mein cards kuch der dikhte hain
    });
  }
  window.LEVELS = L;
})();
