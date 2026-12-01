// NEW CATALOGS: after you upload a drop file (for example drop-2026-12-08.js), add its name here, newest last.
// Example: var DROPS=["drop-2026-12-08"];
var DROPS=[];
var DROPITEMS=[];
function addDrop(name,list){var latest=DROPS[DROPS.length-1]===name;list.forEach(function(it){it.drop=name;if(latest)it.kw=((it.kw||"")+" new arrivals").trim();DROPITEMS.push(it)})}
DROPS.forEach(function(n){document.write('<script src="'+n+'.js"><\/script>')});
