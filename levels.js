// 100 levels ki list.
// Level 1-50: jodi (2 same cards) milao, board dheere dheere bada hota hai.
// Level 51-100: kuch levels mein 3 same cards (triple) milane hote hain.
(function () {
  'use strict';
  var TIERS = [[2,2],[3,3],[4,4],[5,5],[6,4],[8,4],[9,6],[10,5],[12,6],[15,6],[18,6]]; // [jodiyan, columns]
  // [group, sets, columns, preview ms] - har block 5 levels ka
  var BLOCKS = [[3,3,3,2000],[2,12,6,800],[3,4,4,1500],[2,15,6,500],[3,5,5,1200],
                [2,18,6,300],[3,6,6,1000],[2,18,6,0],[3,8,6,600],[3,10,6,0]];
  var L = [];
  for (var i = 0; i < 100; i++) {
    if (i < 50) {
      var t = TIERS[Math.min(TIERS.length - 1, Math.floor(i / 4.5))];
      L.push({ pairs: t[0], cols: t[1], theme: i % 4, preview: Math.max(0, 2600 - i * 50), group: 2 });
    } else if (i === 99) {
      L.push({ pairs: 12, cols: 6, theme: i % 4, preview: 0, group: 3 });   // akhri boss level
    } else {
      var b = BLOCKS[Math.floor((i - 50) / 5)];
      L.push({ pairs: b[1], cols: b[2], theme: i % 4, preview: b[3], group: b[0] });
    }
  }
  window.LEVELS = L;
})();
