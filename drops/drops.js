// WEEKLY DROPS: every catalog update is one folder inside "drops/", with its own products.js and photos.
// To publish a new drop: upload its folder to "drops/", then add the folder name to the list below (newest last).
var DROPS=["2026-12-02"];
var DROPITEMS=[];
function addDrop(name,list){var latest=DROPS[DROPS.length-1]===name;list.forEach(function(it){var fix=function(p){return p&&!/^(https?:|data:|images\/|drops\/)/.test(p)?"drops/"+name+"/"+p:p};it.img=fix(it.img);(it.v||[]).forEach(function(v){v.img=fix(v.img)});it.drop=name;if(latest)it.kw=((it.kw||"")+" new arrivals").trim();DROPITEMS.push(it)})}
DROPS.forEach(function(n){document.write('<script src="drops/'+n+'/products.js"><\/script>')});
