// Levels ki list. getLevel(i) kisi bhi number ke liye level deta hai, isliye levels kabhi khatam nahi hote.
(function () {
  'use strict';
  var TIERS = [[2,2],[3,3],[4,4],[5,5],[6,4],[8,4],[9,6],[10,5],[12,6],[15,6],[18,6]]; // [jodiyan, columns]
  var BLOCKS = [[3,3,3,2000],[2,12,6,800],[3,4,4,1500],[2,15,6,500],[3,5,5,1200],
                [2,18,6,300],[3,6,6,1000],[2,18,6,0],[3,8,6,600],[3,10,6,0]];      // [group, sets, cols, preview]
  var LOOP = [[2,15,6],[3,8,6],[2,18,6],[3,10,6],[4,6,6],[3,12,6],[4,9,6],[2,18,6],[4,6,6],[3,12,6]]; // level 101 se aage
  window.getLevel = function (i) {
    if (i < 50) { var t = TIERS[Math.min(10, Math.floor(i / 4.5))]; return { pairs: t[0], cols: t[1], theme: i % 4, preview: Math.max(0, 2600 - i * 50), group: 2 }; }
    if (i === 99) return { pairs: 12, cols: 6, theme: 3, preview: 0, group: 3 };
    if (i < 100) { var b = BLOCKS[Math.floor((i - 50) / 5)]; return { pairs: b[1], cols: b[2], theme: i % 4, preview: b[3], group: b[0] }; }
    var l = LOOP[(i - 100) % 10]; return { pairs: l[1], cols: l[2], theme: i % 4, preview: 0, group: l[0] };
  };
})();
