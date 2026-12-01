if(window.DROPITEMS&&DROPITEMS.length)items.push.apply(items,DROPITEMS);
// Fills in anything missing so a new product only needs a name, link and picture
(function(){var seen={};items.forEach(function(it){it.n=it.n||"Untitled";it.b=it.b||"";it.s=it.s||"Shop";it.a=it.a||"Women";it.g=it.g||"Clothing";it.c=it.c||"Dresses";it.d=it.d||"";it.kw=it.kw||"";it.cn=it.cn||"";it.ch=it.ch||"#d9d9d9";it.v=it.v||[];it.img=it.img||"images/placeholder.svg";var k=it.k||it.n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40)||"item",b=k,i=2;while(seen[k])k=b+"-"+i++;it.k=k;seen[k]=1;it.img=IMGP(it.img);it.v.forEach(function(v){v.img=IMGP(v.img)})})})();
var sets={
school:[
{"t": "Look 1", "img": IMGP("images/looks/1082aab15f.webp"), "k": ["bt1-top", "bt1-shoes", "bt1-jeans"]},
{"t": "Look 2", "img": IMGP("images/looks/396b1f3a93.webp"), "k": ["bt2-top", "bt2-shoes", "bt2-jeans"]},
{"t": "Look 3", "img": IMGP("images/looks/05ad586c6b.webp"), "k": ["bt4-top", "bt4-jeans", "bt4-shoes"]},
{"t": "Look 4", "img": IMGP("images/looks/5d7a64b52d.webp"), "k": ["bt5-top", "bt5-pants", "bt5-shoes"]}
],
y2k:[
{"t": "Look 1", "img": IMGP("images/looks/6303fc38ae.webp"), "k": ["bt3-top", "bt3-shoes", "bt3-jeans"]},
{"t": "Look 2", "img": IMGP("images/looks/bc9179ea6d.webp"), "k": ["pink-polka-blouse", "cake-skirt-layered", "yoto-leopard-mary-jane"], "col": {"yoto-leopard-mary-jane": "Pink"}},
{"t": "Look 3", "img": IMGP("images/looks/48c7f708c1.webp"), "k": ["romwe-lace-camisole-sweater", "bow-quilted-shoulder-bag", "romwe-plaid-lace-skirt", "ruffle-lace-midcalf-socks", "dola-lovely-bow-slingback-glossy"]},
{"t": "Look 4", "img": IMGP("images/looks/04e59c59cb.webp"), "k": ["dazy-plaid-collar-shirt", "qianniao-cake-skirt", "mossdoom-kara-bag", "kitty-decor-glasses"], "col": {"kitty-decor-glasses": "A3 Kitty & Bow"}},
{"t": "Look 5", "img": IMGP("images/looks/7e71c76056.webp"), "k": ["halter-tiered-cake-dress", "patent-baguette-bag", "cuco-nail-polish", "opalesca-bangle-set", "mikana-chiyako-sandals"], "col": {"halter-tiered-cake-dress": "Pink", "patent-baguette-bag": "Wine Red", "cuco-nail-polish": "Born Red-Y", "mikana-chiyako-sandals": "Blush Pink"}}
]
};
var $=function(s){return document.querySelector(s)};
var AUD=["Everyone","Women","Men","Unisex","Kids","Plus Size"],PLAT=["All","SHEIN","TikTok","Shopee"];
var CATS=[["All","fa-border-all"],["Clothing","fa-shirt"],["Footwear","fa-shoe-prints"],["Bags","fa-bag-shopping"],["Accessories","fa-gem"],["Beauty","fa-spray-can-sparkles"],["Other Garments & Hair","fa-layer-group"]];
var PRE=[["Any",null,null],["Under ₱200",0,200],["₱200–₱500",200,500],["₱500–₱1,000",500,1000],["Over ₱1,000",1000,null]];
// PRICES & DEALS: add per product (key = product id). p=current price, op=regular price, off=% off, ends=end time like "2026-12-05T23:59:00+08:00". Deals switch off by themselves after "ends".
var INFO={};
var QP=[["Christmas","christmas","fa-tree"],["New Year","new year","fa-champagne-glasses"],["Valentine’s","valentines","fa-heart"],["Date night","date night","fa-martini-glass-citrus"],["Party","party","fa-wand-magic-sparkles"],["School","school","fa-graduation-cap"],["Y2K","y2k","fa-star"],["Coquette","coquette","fa-ribbon"],["Streetwear","streetwear","fa-bolt"],["Minimalist","minimalist","fa-circle-half-stroke"],["Cozy","cozy","fa-mug-hot"],["Summer","summer","fa-sun"],["Gift ideas","gift","fa-gift"]];
var sea="new year,valentines|valentines,date night|summer|summer|summer,school|school|school|school|christmas,cozy|christmas,cozy|christmas,gift|christmas,new year,gift".split("|")[new Date().getMonth()].split(",");
var EXP={};function E(n,l){n.split("|").forEach(function(k){EXP[k]=l.split(",")})}
E("christmas|xmas|holiday|holidays|noche buena","red,green,plaid,tartan,wine red,velvet,bow,knit,sweater,festive,gold,sparkle,shimmer,glitter,santa,cardigan,boot");
E("new year|new years|nye","sparkle,shimmer,glitter,sequin,gold,silver,black,party,satin,dress,heel,champagne,elegant");
E("valentines|valentine|date night|date|romantic","pink,red,heart,rose,satin,lace,dating,dress,bow,sweet,elegant,heel");
E("party|night out|club","party,dress,sequin,shimmer,satin,heel,sandal,elegant,black,mini");
E("school|back to school|uniform","school,backpack,polo,shirt,plaid,loafer,sneaker,jean,tote,sock,collar");
E("y2k|2000s","y2k,butterfly,rhinestone,baggy,cargo,graphic,pink,mini,star,kitty,metallic,low rise");
E("coquette|balletcore|girly","bow,lace,ruffle,pink,white,ribbon,floral,mary jane,sweet,cake skirt,kawaii,cream");
E("kawaii|cute|pastel","kawaii,pink,bow,kitty,bunny,bear,heart,cute,pastel,sweet");
E("korean|kpop|k pop","korean,cardigan,pleated,plaid,loafer,oversized,minimalist,cream,beige");
E("streetwear|street|urban","oversized,baggy,cargo,hoodie,graphic,sneaker,black,jean,denim,streetwear,utility,boxy");
E("minimalist|clean girl|clean|basic|neutral","minimalist,white,beige,black,grey,neutral,basic,plain,solid,simple");
E("grunge|edgy|emo","black,distressed,ripped,leather,chain,graphic,plaid,boot,stud");
E("preppy|old money|classy","polo,plaid,pleated,loafer,knit,collar,cream,navy,blazer,elegant,classy");
E("cozy|warm|sweater weather","knit,sweater,fleece,soft,hoodie,cardigan,warm,oversized,wool");
E("summer|beach|vacation","summer,swim,sun,linen,sandal,floral,short,tank,cotton,light");
E("gift|gifts|regalo","gift,set,bracelet,bangle,jewelry,bag,glasses,nail,birthday");
E("vintage|retro","vintage,retro,floral,plaid,leather,denim");
E("gym|sporty|athleisure","sport,active,legging,sneaker,gym,jogger,tank");
E("sneakers|slippers|heels|flats","shoe,sneaker,heel,sandal,loafer,mary jane,boot");
E("purse|handbag","bag,handbag,purse,shoulder,tote");
var S={a:"Everyone",c:"All",p:"All",o:"rec",one:false,q:"",min:null,max:null,dl:false,fav:{},sh:"",sk:null},col={};
try{S.fav=JSON.parse(localStorage.getItem("ff-fav")||"{}")}catch(e){}
function save(){try{localStorage.setItem("ff-fav",JSON.stringify(S.fav))}catch(e){}}
function recents(){try{return JSON.parse(localStorage.getItem("ff-rc")||"[]")}catch(e){return[]}}
function addRc(q){q=q.trim();if(!q)return;var r=recents().filter(function(x){return x!==q});r.unshift(q);try{localStorage.setItem("ff-rc",JSON.stringify(r.slice(0,6)))}catch(e){}}
function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function nrm(t){return String(t).toLowerCase().replace(/gray/g,"grey").replace(/[’']/g,"").replace(/[^a-z0-9₱ ]+/g," ").replace(/\s+/g," ")}
function stem(w){return w.length>3?w.replace(/s$/,""):w}
var STOP=" and for the with women womens woman mens men style size from your this that set pcs pair ";
items.forEach(function(it){var w=nrm([it.n,it.b,it.s,it.a,it.g,it.c,it.kw,it.d,it.cn].concat((it.v||[]).map(function(v){return v.cn+" "+(v.kw||"")})).join(" ")).split(" ").filter(Boolean).map(stem);it._p=" "+w.join(" ")+" ";it._w={};w.forEach(function(x){if(x.length>2&&STOP.indexOf(" "+x+" ")<0)it._w[x]=1})});
function hit(it,t,pre){var s=nrm(t).trim().split(" ").map(stem).join(" ");return !!s&&it._p.indexOf(" "+s+(pre?"":" "))>-1}
function parse(q){var s=" "+nrm(q).trim()+" ",g=[],ks=Object.keys(EXP);ks.slice().sort(function(a,b){return b.length-a.length}).forEach(function(k){if(s.indexOf(" "+k+" ")>-1){g.push({l:EXP[k].concat(k)});s=s.replace(" "+k+" "," ")}});
s.trim().split(" ").filter(Boolean).forEach(function(t){var k=t.length>3&&ks.filter(function(x){return x.indexOf(t)===0})[0];g.push(k?{l:EXP[k].concat(k)}:{l:[t],u:1})});return g}
function sc1(it,x){var n=0;x.l.forEach(function(t){if(hit(it,t,x.u&&t.length>4))n++});return x.u?(n?3:0):(n>1||hit(it,x.l[x.l.length-1]))?n:0}
function nums(t){return(String(t||"").replace(/,/g,"").match(/\d+(\.\d+)?/g)||[]).map(Number)}
function money(p){return p?String(p).split("-").map(function(x){return "₱"+x.trim()}).join("–"):""}
function dinfo(it){var d=INFO[it.k];if(!d)return null;var e=d.ends?+new Date(d.ends):0,live=!!(d.off||d.op)&&(!e||e>Date.now());return{live:live,p:d.p,op:d.op,end:e,off:live?(d.off||(d.op&&d.p?Math.round((1-nums(d.p)[0]/nums(d.op)[0])*100):0)):0}}
function cur(it){var c=col[it.k],v=(it.v||[]).filter(function(x){return x.cn===c})[0],d=dinfo(it),p=d?(d.live?d.p:(d.op||d.p)):(v&&v.p)||it.p;return{img:v?v.img:it.img,n:v&&v.n||it.n,p:p,cn:v?v.cn:it.cn}}
function range(it){var n=nums(cur(it).p);return n.length?[Math.min.apply(0,n),Math.max.apply(0,n)]:null}
function left(ms){var s=Math.max(0,ms)/1000|0,d=s/86400|0,h=s%86400/3600|0,m=s%3600/60|0;return d?d+"d "+h+"h":h?h+"h "+m+"m":m+"m "+s%60+"s"}
function seg(el,list,key,fn){el.innerHTML="";list.forEach(function(x){var b=document.createElement("button");b.type="button";b.innerHTML=fn(x);var v=Array.isArray(x)?x[0]:x;b.className=S[key]===v?"on":"";b.setAttribute("aria-pressed",S[key]===v);b.onclick=function(){S[key]=v;render()};el.appendChild(b)})}
function heart(it){var on=!!S.fav[it.k];return '<button class="heart" data-f="'+esc(it.k)+'" aria-pressed="'+on+'" aria-label="'+(on?"Remove from saved":"Save")+'"><i class="fa-'+(on?"solid":"regular")+' fa-heart"></i></button>'}
function byK(k){return items.filter(function(i){return i.k===k})[0]}
function cols(it){return[{cn:it.cn,ch:it.ch}].concat(it.v||[])}
function pcol(it,cn){var d=dinfo(it),v=(it.v||[]).filter(function(x){return x.cn===cn})[0];return d?(d.live?d.p:(d.op||d.p)):(v&&v.p)||it.p}
function audOk(it,a){if(a==="Everyone")return true;var t=String(it.a||"").split(",").map(function(x){return x.trim()});return a==="Unisex"?(t.indexOf("Men")>-1&&t.indexOf("Women")>-1):t.indexOf(a)>-1}
function card(it){var v=cur(it),d=dinfo(it),lv=d&&d.live,dots="",sw="",L=cols(it),multi=L.length>1;
if(multi){var ci=Math.max(0,L.findIndex(function(c){return c.cn===v.cn})),vis=L.length>6?L.slice(0,5):L.slice();if(L.length>6&&ci>4)vis[4]=L[ci];
dots='<div class="dots" role="group" aria-label="Colors">'+vis.map(function(c){return '<button class="dot'+(v.cn===c.cn?" on":"")+'" data-k="'+esc(it.k)+'" data-c="'+esc(c.cn)+'" style="background:'+esc(c.ch||"#ccc")+'" aria-label="'+esc(c.cn)+'"></button>'}).join("")+(L.length>6?'<button class="dotn" data-cs="'+esc(it.k)+'" aria-label="See all '+L.length+' colors">+'+(L.length-5)+"</button>":"")+"</div>";
sw='<span class="cn"><button data-k="'+esc(it.k)+'" data-st="-1" aria-label="Previous color"><i class="fa-solid fa-chevron-left"></i></button><span>'+esc(v.cn)+" · "+(ci+1)+"/"+L.length+'</span><button data-k="'+esc(it.k)+'" data-st="1" aria-label="Next color"><i class="fa-solid fa-chevron-right"></i></button></span>'}
var bd=lv?'<span class="deal"><i class="fa-solid fa-bolt"></i> '+(d.off?"-"+d.off+"%":"Deal")+(d.end?' <em class="cd" data-e="'+d.end+'">'+left(d.end-Date.now())+"</em>":"")+"</span>":"";
return '<article class="card" data-k="'+esc(it.k)+'"><div class="im"'+(multi?' data-sw="'+esc(it.k)+'"':"")+'><img draggable="false" loading="lazy" src="'+v.img+'" alt="'+esc(v.n)+'"><span class="plat '+esc(it.s)+'">'+esc(it.s)+"</span>"+heart(it)+'<button class="flp" data-flip="'+esc(it.k)+'" aria-label="Flip card for details"><i class="fa-solid fa-rotate"></i></button>'+bd+sw+'</div><div class="info"><div class="nm">'+esc(v.n)+"</div>"+(v.p?'<div class="pr">'+money(v.p)+(lv&&d.op?"<s>"+money(d.op)+"</s>":"")+"</div>":'<div class="pr na">Tap to see price</div>')+dots+'<div class="ar"><a class="cta" href="'+esc(it.u)+'" target="_blank" rel="noopener sponsored">Shop now <i class="fa-solid fa-arrow-up-right-from-square"></i></a><button class="sb" data-sim="'+esc(it.k)+'" aria-label="Find similar"><i class="fa-solid fa-wand-magic-sparkles"></i></button></div></div></article>'}
function refreshCard(k,dir){var it=byK(k);if(!it)return;document.querySelectorAll('.card[data-k="'+k.replace(/"/g,'\\"')+'"]').forEach(function(el){var t=document.createElement("div");t.innerHTML=card(it);var n=t.firstChild;el.replaceWith(n);if(dir){try{n.querySelector(".im img").animate([{transform:"translateX("+(dir>0?"-":"")+"16%)",opacity:.15},{transform:"none",opacity:1}],{duration:230,easing:"ease-out"})}catch(x){}}})}
function stepColor(k,dir){var it=byK(k);if(!it)return;var L=cols(it),c=cur(it).cn,i=Math.max(0,L.findIndex(function(x){return x.cn===c}));col[k]=L[(i+dir+L.length)%L.length].cn;refreshCard(k,dir)}
function showColors(k){var it=byK(k);if(!it)return;var v=cur(it),L=cols(it),i=Math.max(0,L.findIndex(function(c){return c.cn===v.cn}));sheet('<h2 class="h" style="margin:6px 0">Pick a color</h2><img class="big" style="max-height:44vh;object-fit:contain" src="'+v.img+'" alt="'+esc(v.n)+'"><div class="nm" style="min-height:0;margin-bottom:8px">'+esc(v.cn)+" · "+(i+1)+"/"+L.length+'</div><div class="wrap">'+L.map(function(c){return '<button class="pill'+(c.cn===v.cn?" on":"")+'" data-k="'+esc(k)+'" data-cp="'+esc(c.cn)+'"><span class="dot" style="background:'+esc(c.ch||"#ccc")+';width:14px;height:14px;display:inline-block"></span>'+esc(c.cn)+"</button>"}).join("")+'</div><button class="cta big" data-done="1" style="margin-top:8px">Done</button>',"c")}
var SW=null;
document.addEventListener("pointerdown",function(e){var im=e.target.closest&&e.target.closest(".im[data-sw]");if(!im||e.target.closest("button"))return;SW={k:im.dataset.sw,x:e.clientX,y:e.clientY,id:e.pointerId,done:false}});
document.addEventListener("pointermove",function(e){if(!SW||SW.id!==e.pointerId||SW.done)return;var dx=e.clientX-SW.x,dy=e.clientY-SW.y;if(Math.abs(dx)>34&&Math.abs(dx)>Math.abs(dy)*1.4){SW.done=true;stepColor(SW.k,dx>0?1:-1)}});
document.addEventListener("pointerup",function(){SW=null});document.addEventListener("pointercancel",function(){SW=null});
function list(){var g=S.q?parse(S.q):[],rows=[];
items.forEach(function(it){if(!audOk(it,S.a))return;if(S.c!=="All"&&it.g!==S.c)return;if(S.p!=="All"&&it.s!==S.p)return;var d=dinfo(it);if(S.dl&&!(d&&d.live))return;
if(S.min!=null||S.max!=null){var r=range(it);if(!r||(S.min!=null&&r[1]<S.min)||(S.max!=null&&r[0]>S.max))return}
var st=0,ok=1,lo=0;g.forEach(function(x){var n=sc1(it,x);if(!n)ok=0;st+=n});lo=st;rows.push({it:it,s:ok?st:0,lo:lo,r:range(it),d:d})});
var rx=false,out=rows;if(g.length){out=rows.filter(function(x){return x.s>0});if(!out.length){out=rows.filter(function(x){return x.lo>0});rx=true}}
var k=function(x){return x.r?x.r[0]:1e9};
if(S.o==="lo")out.sort(function(a,b){return k(a)-k(b)});else if(S.o==="hi")out.sort(function(a,b){return(b.r?b.r[0]:-1)-(a.r?a.r[0]:-1)});
else if(S.o==="off")out.sort(function(a,b){return(b.d?b.d.off:0)-(a.d?a.d.off:0)});else if(S.o==="end")out.sort(function(a,b){return((a.d&&a.d.live&&a.d.end)||9e15)-((b.d&&b.d.live&&b.d.end)||9e15)});else if(g.length)out.sort(function(a,b){return(b.s||b.lo)-(a.s||a.lo)});
return{r:out.map(function(x){return x.it}),rx:rx}}
function simScore(a,b){if(a===b)return 0;var s=0;for(var w in a._w)if(b._w[w])s++;return s+(a.c===b.c?4:0)+(a.g===b.g?2:0)+(a.a===b.a?1:0)}
function similar(base,n){var seen={};return items.map(function(i){var s=0;base.forEach(function(b){s=Math.max(s,simScore(b,i))});return{i:i,s:s}}).filter(function(x){return x.s>=3&&!base.some(function(b){return b===x.i})}).sort(function(a,b){return b.s-a.s}).slice(0,n).map(function(x){return x.i})}
function lname(o){return(o.set==="school"?"School fit ":"OOTD ")+(o.i+1)}
var LOOKS=[];Object.keys(sets).forEach(function(s){sets[s].forEach(function(l,i){LOOKS.push({l:l,i:i,set:s,f:l.k.map(function(k){return items.filter(function(x){return x.k===k})[0]}).filter(Boolean)})})});
function lcard(o,n){return '<button class="lk" data-l="'+n+'"><div class="im"><img loading="lazy" src="'+o.l.img+'" alt="'+lname(o)+' on a model"><span class="tagp">'+o.f.length+' pieces</span></div><b>'+lname(o)+"</b></button>"}
var QPs=QP.slice().sort(function(a,b){return(sea.indexOf(b[1])>-1)-(sea.indexOf(a[1])>-1)});
function qchip(c){return '<button class="pill" data-q="'+esc(c[1])+'"><i class="fa-solid '+c[2]+'"></i> '+esc(c[0])+"</button>"}
$("#qp").innerHTML=QPs.map(qchip).join("");
function acts(){var a=[];if(S.min!=null||S.max!=null)a.push(["pr",S.min!=null&&S.max!=null?"₱"+S.min+"–₱"+S.max:S.max!=null?"Under ₱"+S.max:"Over ₱"+S.min]);if(S.p!=="All")a.push(["pl",S.p]);if(S.dl)a.push(["dl","Deals only"]);return a}
function render(){seg($("#aud"),AUD,"a",esc);seg($("#cats"),CATS,"c",function(c){return '<span><i class="fa-solid '+c[1]+'"></i></span>'+esc(c[0]==="Other Garments & Hair"?"More":c[0])});$("#cats").querySelectorAll("button").forEach(function(b){b.className="cat"+(b.getAttribute("aria-pressed")==="true"?" on":"")});
var L=list(),r=L.r,a=acts();$("#grid").className="grid"+(S.one?" one":"");$("#grid").innerHTML=r.map(card).join("");$("#none").hidden=r.length>0;$("#cnt").textContent=r.length+" finds";
$("#rx").hidden=!L.rx;if(L.rx)$("#rx").textContent="No exact match for “"+S.q+"”, so here are the closest picks.";
$("#ttl").textContent=S.q?"Results for “"+S.q+"”":"All finds";$("#lookWrap").hidden=!!(S.q||S.c!=="All"||S.p!=="All"||S.a!=="Everyone"||a.length);
$("#act").hidden=!a.length;$("#act").innerHTML=a.map(function(x){return '<button class="pill" data-x="'+x[0]+'">'+esc(x[1])+' <i class="fa-solid fa-xmark"></i></button>'}).join("")+(a.length>1?'<button class="pill" data-x="all" style="background:var(--chip);color:var(--ink)">Clear all</button>':"");
$("#fc").hidden=!a.length;$("#fc").textContent=a.length;
var live=items.filter(function(i){var d=dinfo(i);return d&&d.live}),ends=live.map(function(i){return dinfo(i).end}).filter(Boolean).sort(),nx=ends[0];
$("#dealbar").innerHTML=live.length?'<button class="dealbar" data-dl="1"><i class="fa-solid fa-bolt"></i><span><b>'+live.length+" limited-time deal"+(live.length>1?"s":"")+"</b>"+(nx?' · next ends in <em class="cd" data-e="'+nx+'">'+left(nx-Date.now())+"</em>":"")+'</span><i class="fa-solid fa-chevron-right"></i></button>':"";
$("#dl").hidden=!live.length;$("#dl").className="pill"+(S.dl?" on":"");
$("#strip").innerHTML=LOOKS.map(lcard).join("");$("#lgrid").innerHTML=LOOKS.map(lcard).join("");
var fv=items.filter(function(i){return S.fav[i.k]});$("#sgrid").innerHTML=fv.map(card).join("");$("#snone").hidden=fv.length>0;
var yl=fv.length?similar(fv,6).filter(function(i){return!S.fav[i.k]}):[];$("#yh").hidden=!yl.length;$("#ygrid").innerHTML=yl.map(card).join("");$("#bd").hidden=!fv.length;$("#bd").textContent=fv.length;
var an=$("#an"),low=["Men","Unisex","Plus Size","Kids"].indexOf(S.a)>-1&&r.length<=9&&!S.q;an.hidden=!low;if(low)an.textContent={"Men":"Men’s finds are still growing. Unisex pieces from the Women’s side show up here too.","Unisex":"Unisex finds, made for anyone. More on the way!","Plus Size":"Plus size finds are still growing. More coming soon!","Kids":"Kids’ finds are still growing."}[S.a];
var fh=items.filter(function(i){return S.fav[i.k]});$("#fvh").hidden=!fh.length;$("#fv").hidden=!fh.length;$("#fv").innerHTML=fh.map(function(i){return '<button data-add="'+esc(i.k)+'" aria-label="Add '+esc(i.n)+' to collage"><img src="'+cur(i).img+'" alt=""></button>'}).join("");
if(!$("#sheet").hidden){if(S.sh==="s"&&S.sk)showSim(S.sk);else if(S.sh==="f")fsheet()}}
function sheet(h,k){$("#sb").innerHTML=h;S.sh=k;$("#sheet").hidden=false;document.body.style.overflow="hidden"}
function shut(){$("#sheet").hidden=true;S.sh="";S.sk=null;document.body.style.overflow=""}
function openLook(n){var o=LOOKS[n];sheet('<img class="big" src="'+o.l.img+'" alt="'+lname(o)+' on a model"><h2 class="h" style="margin:0 0 6px">'+lname(o)+"</h2>"+o.f.map(function(it){return prow(it,(o.l.col||{})[it.k])}).join("")+'<button class="cta big" data-al="'+n+'" style="margin-top:12px"><i class="fa-solid fa-object-group"></i> Add these pieces to my collage</button>',"l")}
function showSim(k){var it=items.filter(function(i){return i.k===k})[0];if(!it)return;S.sk=k;var r=similar([it],8);sheet('<h2 class="h" style="margin:6px 0">More like this</h2><div class="row"><img src="'+cur(it).img+'" alt=""><div class="nm">'+esc(cur(it).n)+'</div></div>'+(r.length?'<div class="grid" style="padding:0;margin-top:10px">'+r.map(card).join("")+"</div>":'<p class="empty">Nothing similar yet. Check back soon!</p>'),"s")}
function fsheet(){var np=items.filter(function(i){return range(i)}).length;sheet('<h2 class="h" style="margin:6px 0 0">Filters</h2><p class="mt">Price</p><div class="wrap">'+PRE.map(function(x,i){return '<button class="pill'+(S.min===x[1]&&S.max===x[2]?" on":"")+'" data-pr="'+i+'">'+x[0]+"</button>"}).join("")+'</div><div class="mm"><input id="mn" type="number" inputmode="numeric" min="0" placeholder="Min ₱" aria-label="Minimum price" value="'+(S.min==null?"":S.min)+'"><span>–</span><input id="mx" type="number" inputmode="numeric" min="0" placeholder="Max ₱" aria-label="Maximum price" value="'+(S.max==null?"":S.max)+'"></div>'+(np<items.length?'<p class="mt s">'+np+" of "+items.length+" finds have a price listed so far. A price filter hides the rest.</p>":"")+'<p class="mt">Shop</p><div class="wrap">'+PLAT.map(function(p){return '<button class="pill'+(S.p===p?" on":"")+'" data-pl="'+p+'">'+p+"</button>"}).join("")+'</div><p class="mt">Deals</p><button class="pill'+(S.dl?" on":"")+'" data-dl="1"><i class="fa-solid fa-bolt"></i> Limited-time deals only</button><div class="fa2"><button class="pill" data-x="all">Clear all</button><button class="cta" data-done="1">Show '+list().r.length+" finds</button></div>","f")}
function sug(){var v=$("#q").value.trim(),h="";if(!v){var rc=recents();if(rc.length)h+='<div class="sh">Recent <button data-rc="1">Clear</button></div><div class="wrap">'+rc.map(function(x){return '<button class="pill" data-q="'+esc(x)+'"><i class="fa-regular fa-clock"></i> '+esc(x)+"</button>"}).join("")+"</div>";h+='<div class="sh">Ideas for you</div><div class="wrap">'+QPs.map(qchip).join("")+"</div>"}
else{Object.keys(EXP).filter(function(k){return k.indexOf(nrm(v).trim())>-1}).slice(0,5).forEach(function(k){h+='<button class="sr2" data-q="'+k+'"><i class="fa-solid fa-wand-magic-sparkles"></i><span>'+k+" <small>related finds</small></span></button>"});h+='<button class="sr2" data-q="'+esc(v)+'"><i class="fa-solid fa-magnifying-glass"></i><span>Search “'+esc(v)+"”</span></button>"}
$("#sug").innerHTML=h;$("#sug").hidden=false}
function setQ(q){S.q=q;$("#q").value=q;addRc(q);$("#sug").hidden=true;$("#q").blur();render();window.scrollTo(0,0)}
function hh(){document.documentElement.style.setProperty("--hh",$(".top").offsetHeight+"px")}
document.addEventListener("click",function(e){var t=e.target.closest("button");if(!t)return;var d=t.dataset;
if(d.f){S.fav[d.f]?delete S.fav[d.f]:S.fav[d.f]=1;save();render()}
else if(d.st){stepColor(d.k,+d.st)}
else if(d.c){col[d.k]=d.c;refreshCard(d.k,0)}
else if(d.cs){showColors(d.cs)}
else if(d.cp!=null){col[d.k]=d.cp;refreshCard(d.k,0);showColors(d.k)}
else if(d.pt){PK.t=d.pt;pgr()}
else if(d.sv){saveImg(C.url,"outfit-collage.png")}
else if(d.cc){var ci=$("#dcode");try{navigator.clipboard.writeText(ci.value).then(function(){toast("Design code copied")},function(){ci.select();toast("Select the code and copy it")})}catch(x){ci.select();toast("Select the code and copy it")}}
else if(d.fo){var fi=$("#fcode"),ix=addFr(fi.value),fm=$("#fmsg");if(ix<0){fm.hidden=false;fm.textContent="That code doesn’t look right. Ask your friend to copy it again."}else{fm.hidden=true;fi.value="";renderFr();openFr(ix)}}
else if(d.fd!=null){openFr(+d.fd)}
else if(d.fr!=null){remix(+d.fr)}
else if(d.fx!=null){FR.splice(+d.fx,1);saveFr();renderFr();shut()}
else if(d.l){openLook(+d.l)}
else if(d.sim){showSim(d.sim)}
else if(d.q!=null){setQ(d.q)}
else if(d.rc){try{localStorage.removeItem("ff-rc")}catch(x){}sug()}
else if(d.pr!=null){var p=PRE[+d.pr];S.min=p[1];S.max=p[2];render()}
else if(d.pl){S.p=d.pl;render()}
else if(d.dl){S.dl=!S.dl;render()}
else if(d.x){if(d.x==="all"||d.x==="pr")S.min=S.max=null;if(d.x==="all"||d.x==="pl")S.p="All";if(d.x==="all"||d.x==="dl")S.dl=false;render()}
else if(d.done){var was=S.sh;shut();if(was==="a")goTab("Collage")}
else if(d.add){var it=byK(d.add);addL(cur(it).img,cur(it).n,{k:it.k,c:cur(it).cn});var o0=t.querySelector(".ok");if(o0)o0.remove();t.insertAdjacentHTML("beforeend",'<span class="ok"><i class="fa-solid fa-check"></i></span>')}
else if(d.al){var lo=LOOKS[+d.al];lo.f.forEach(function(it){var cn=(lo.l.col||{})[it.k],v=(it.v||[]).filter(function(x){return x.cn===cn})[0];addL(v?v.img:it.img,it.n,{k:it.k,c:cn||it.cn})});shut();goTab("Collage")}
else if(d.ctl){ctlDo(d.ctl)}else if(d.ed){edDo(d.ed)}else if(d.bg!=null){C.bg=+d.bg;bgSet()}else if(d.share){shareC()}else if(d.exp){exportC()}else if(d.pick){pick()}else if(d.upl){$("#upl").click()}
else if(d.t){goTab(d.t)}});
document.addEventListener("change",function(e){if(e.target.id==="mn"||e.target.id==="mx"){var a=$("#mn").value,b=$("#mx").value;S.min=a===""?null:+a;S.max=b===""?null:+b;render()}});
$("#fb").onclick=fsheet;$("#dl").onclick=function(){S.dl=!S.dl;render()};
$("#sx").onclick=shut;$("#sheet").onclick=function(e){if(e.target===this)shut()};document.addEventListener("keydown",function(e){if(e.key==="Escape"){shut();$("#sug").hidden=true}});
var qi=$("#q");qi.addEventListener("focus",sug);qi.addEventListener("blur",function(){setTimeout(function(){$("#sug").hidden=true},220)});
qi.addEventListener("input",function(){S.q=this.value.trim();render();sug()});qi.addEventListener("keydown",function(e){if(e.key==="Enter"){addRc(S.q);qi.blur();$("#sug").hidden=true}});
$("#sort").onchange=function(){S.o=this.value;render()};
$("#tg").onclick=function(){S.one=!S.one;this.innerHTML='<i class="fa-solid '+(S.one?"fa-square":"fa-table-cells-large")+'"></i>';render()};
$("#cb").onclick=function(){var b=this;try{navigator.clipboard.writeText($("#cv").textContent).then(function(){b.textContent="Copied!"},function(){b.textContent="Hold the code to copy"})}catch(x){b.textContent="Hold the code to copy"}};
$("#up").onclick=function(){window.scrollTo({top:0,behavior:"smooth"})};
window.addEventListener("scroll",function(){$("#up").hidden=window.scrollY<700},{passive:true});window.addEventListener("resize",hh);
setInterval(function(){var x=false;document.querySelectorAll(".cd").forEach(function(el){var m=+el.dataset.e-Date.now();if(m<=0)x=true;else el.textContent=left(m)});if(x)render()},1000);
render();hh();setTimeout(hh,400);
function goTab(n){["Shop","Looks","Community","Collage","Saved","Stylist","Me"].forEach(function(x){$("#v"+x).hidden=x!==n});document.querySelectorAll(".nav button").forEach(function(b){b.className=b.dataset.t===n?"on":""});$(".top").hidden=n!=="Shop";window.scrollTo(0,0)}
// ===== Collage maker =====
var BG=[["#ffffff"],["#f4efe6"],["#fde2e4"],["#dbe7f5"],["#dfeadd"],["#e9defa"],["#fff3c4"],["#111111"],["#fbd3c8","#f6a6b8"],["#cfe3ff","#e6d4ff"]],SL=[[.5,.27],[.5,.55],[.5,.82],[.22,.42],[.78,.42],[.78,.15],[.22,.15]];
var C={ly:[],sel:null,bg:0,id:0,url:""},cnv=$("#cnv"),P={},G=null,ED={};
function byId(i){return C.ly.filter(function(l){return l.id===i})[0]}
function lyEl(i){return cnv.querySelector('[data-id="'+i+'"]')}
function clamp(w){return Math.max(.06,Math.min(1.6,w))}
function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
function ang(a,b){return Math.atan2(b[1]-a[1],b[0]-a[0])}
function bgCss(b){return b[1]?"linear-gradient(180deg,"+b[0]+","+b[1]+")":b[0]}
function bgSet(){cnv.style.background=bgCss(BG[C.bg]);document.querySelectorAll(".sw").forEach(function(s,i){s.className="sw"+(i===C.bg?" on":"")})}
$("#bgs").innerHTML=BG.map(function(b,i){return '<button class="sw'+(i?"":" on")+'" data-bg="'+i+'" style="background:'+bgCss(b)+'" aria-label="Background '+(i+1)+'"></button>'}).join("");
function place(L){var e=lyEl(L.id);if(!e)return;e.style.left=L.cx*100+"%";e.style.top=L.cy*100+"%";e.style.width=L.w*100+"%";e.style.transform="translate(-50%,-50%) rotate("+L.r+"deg)";e.firstChild.style.transform=L.f?"scaleX(-1)":""}
function ctl(){document.querySelectorAll("#ctl button").forEach(function(b){b.disabled=C.sel==null})}
function sel(i){C.sel=i;cnv.querySelectorAll(".ly").forEach(function(e){e.classList.toggle("sel",+e.dataset.id===i)});ctl()}
function drawC(){cnv.innerHTML=C.ly.length?"":'<div class="hint">Tap “Add pieces” or upload your own cut-outs to start your collage</div>';C.ly.forEach(function(L){var e=document.createElement("div"),im=document.createElement("img");e.className="ly"+(L.id===C.sel?" sel":"");e.dataset.id=L.id;im.draggable=false;im.alt=L.nm||"";im.src=L.cs||L.src;e.appendChild(im);e.insertAdjacentHTML("beforeend",'<span class="hd"><i class="fa-solid fa-up-right-and-down-left-from-center"></i></span>');cnv.appendChild(e);place(L)});ctl()}
function addL(src,nm,mt){var im=new Image();im.onload=function(){var p=SL[C.ly.length%SL.length],L={id:++C.id,src:src,cs:null,im:im,ar:im.naturalHeight/im.naturalWidth,cx:p[0],cy:p[1],w:.44,r:0,f:0,nm:nm||"",k:mt&&mt.k,c:mt&&mt.c};C.ly.push(L);C.sel=L.id;drawC()};im.src=src}
cnv.addEventListener("pointerdown",function(e){var ly=e.target.closest(".ly"),r=cnv.getBoundingClientRect(),L;if(Object.keys(P).length>1)P={};P[e.pointerId]=[e.clientX,e.clientY];var k=Object.keys(P);try{cnv.setPointerCapture(e.pointerId)}catch(x){}
if(k.length===2&&C.sel!=null){L=byId(C.sel);G={m:"pinch",L:L,d:dist(P[k[0]],P[k[1]])||1,a:ang(P[k[0]],P[k[1]]),w:L.w,r:L.r};return}
if(!ly){sel(null);P={};G=null;return}
L=byId(+ly.dataset.id);sel(L.id);
if(e.target.closest(".hd")){var c=[r.left+L.cx*r.width,r.top+L.cy*r.height];G={m:"hd",L:L,cx:c[0],cy:c[1],d:Math.hypot(e.clientX-c[0],e.clientY-c[1])||1,a:Math.atan2(e.clientY-c[1],e.clientX-c[0]),w:L.w,r:L.r}}
else G={m:"mv",L:L,x:e.clientX,y:e.clientY,cx:L.cx,cy:L.cy}});
cnv.addEventListener("pointermove",function(e){if(!G||!P[e.pointerId])return;P[e.pointerId]=[e.clientX,e.clientY];var L=G.L,r=cnv.getBoundingClientRect(),k=Object.keys(P);
if(G.m==="pinch"){if(k.length>1){L.w=clamp(G.w*dist(P[k[0]],P[k[1]])/G.d);L.r=G.r+(ang(P[k[0]],P[k[1]])-G.a)*180/Math.PI}}
else if(G.m==="hd"){L.w=clamp(G.w*Math.hypot(e.clientX-G.cx,e.clientY-G.cy)/G.d);L.r=G.r+(Math.atan2(e.clientY-G.cy,e.clientX-G.cx)-G.a)*180/Math.PI}
else if(k.length===1){L.cx=G.cx+(e.clientX-G.x)/r.width;L.cy=G.cy+(e.clientY-G.y)/r.height}
place(L)});
function pend(e){delete P[e.pointerId];if(!Object.keys(P).length)G=null}
cnv.addEventListener("pointerup",pend);cnv.addEventListener("pointercancel",pend);
document.addEventListener("keydown",function(e){if((e.key==="Delete"||e.key==="Backspace")&&C.sel!=null&&!/INPUT|SELECT/.test(document.activeElement.tagName)&&!$("#vCollage").hidden&&$("#sheet").hidden)ctlDo("del")});
function ctlDo(a){var i=C.ly.findIndex(function(l){return l.id===C.sel}),L=C.ly[i];if(!L)return;
if(a==="cut"){openEd();return}
if(a==="up"&&i<C.ly.length-1){C.ly.splice(i,1);C.ly.splice(i+1,0,L)}else if(a==="down"&&i>0){C.ly.splice(i,1);C.ly.splice(i-1,0,L)}else if(a==="flip")L.f=L.f?0:1;
else if(a==="dup"){var n=Object.assign({},L,{id:++C.id,cx:Math.min(.9,L.cx+.05),cy:Math.min(.9,L.cy+.05)});C.ly.push(n);C.sel=n.id}else if(a==="del"){C.ly.splice(i,1);C.sel=null}
drawC()}
var PK={t:"all",q:""};
function hearted(){return items.filter(function(i){return S.fav[i.k]})}
function pick(){PK.t=hearted().length?"fav":"all";PK.q="";sheet('<h2 class="h" style="margin:6px 0">Add pieces</h2><label class="search" style="display:block;position:relative;margin-bottom:10px"><span class="sr">Search</span><i class="fa-solid fa-magnifying-glass"></i><input id="pq" type="search" autocomplete="off" placeholder="Search your finds"></label><div id="ptabs" class="wrap"></div><div id="pg" class="pg"></div><button class="cta big" style="margin-top:12px" data-done="1">Done</button>',"a");pgr()}
function pgr(){var g=PK.q?parse(PK.q):[],hv=hearted().length;if(!hv)PK.t="all";
$("#ptabs").innerHTML=hv?'<button class="pill'+(PK.t==="fav"?" on":"")+'" data-pt="fav"><i class="fa-solid fa-heart" style="color:#e11d48"></i> Hearted ('+hv+')</button><button class="pill'+(PK.t==="all"?" on":"")+'" data-pt="all">All finds</button>':"";
var r=items.filter(function(i){return(PK.t!=="fav"||S.fav[i.k])&&g.every(function(x){return sc1(i,x)})}).sort(function(a,b){return(S.fav[b.k]?1:0)-(S.fav[a.k]?1:0)});
$("#pg").innerHTML=r.length?r.map(function(i){var p=pcol(i,cur(i).cn);return '<button data-add="'+esc(i.k)+'" aria-label="Add '+esc(i.n)+'"><img loading="lazy" src="'+cur(i).img+'" alt="">'+(S.fav[i.k]?'<span class="hv"><i class="fa-solid fa-heart"></i></span>':"")+(p?'<span class="pp">'+money(p)+"</span>":"")+"</button>"}).join(""):'<p class="empty" style="grid-column:1/-1;margin:16px 0">Nothing here. Try another word.</p>'}
document.addEventListener("input",function(e){if(e.target.id==="pq"){PK.q=e.target.value;pgr()}});
$("#upl").onchange=function(){Array.prototype.forEach.call(this.files,function(f){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var s=Math.min(1,900/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement("canvas");c.width=im.naturalWidth*s;c.height=im.naturalHeight*s;c.getContext("2d").drawImage(im,0,0,c.width,c.height);addL(c.toDataURL("image/png"),f.name)};im.src=r.result};r.readAsDataURL(f)});this.value=""};
// cut-out editor: auto background removal + draw-around lasso
function autoCut(c,tol){var x=c.getContext("2d"),w=c.width,h=c.height,d=x.getImageData(0,0,w,h),a=d.data,r=0,g=0,b=0,n=0,i,k;function s(p){r+=a[p];g+=a[p+1];b+=a[p+2];n++}
for(i=0;i<w;i++){s(i*4);s(((h-1)*w+i)*4)}for(i=0;i<h;i++){s(i*w*4);s((i*w+w-1)*4)}r/=n;g/=n;b/=n;
function ok(p){var dr=a[p]-r,dg=a[p+1]-g,db=a[p+2]-b;return Math.sqrt(dr*dr+dg*dg+db*db)<tol}
var seen=new Uint8Array(w*h),q=new Uint32Array(w*h),qh=0,qt=0;function push(px,py){if(px<0||py<0||px>=w||py>=h)return;var m=py*w+px;if(seen[m]||!ok(m*4))return;seen[m]=1;q[qt++]=m}
for(i=0;i<w;i++){push(i,0);push(i,h-1)}for(i=0;i<h;i++){push(0,i);push(w-1,i)}
while(qh<qt){k=q[qh++];var px=k%w,py=k/w|0;push(px+1,py);push(px-1,py);push(px,py+1);push(px,py-1)}
for(k=0;k<w*h;k++)if(seen[k])a[k*4+3]=0;x.putImageData(d,0,0)}
function trim(c){var w=c.width,h=c.height,d=c.getContext("2d").getImageData(0,0,w,h).data,x0=w,y0=h,x1=-1,y1=-1;for(var y=0;y<h;y++)for(var x=0;x<w;x++)if(d[(y*w+x)*4+3]>10){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
if(x1<0)return c;var t=document.createElement("canvas");t.width=x1-x0+1;t.height=y1-y0+1;t.getContext("2d").drawImage(c,x0,y0,t.width,t.height,0,0,t.width,t.height);return t}
function blurA(c,r){if(!r)return c;var w=c.width,h=c.height,x=c.getContext("2d"),d=x.getImageData(0,0,w,h),a=d.data,t=new Float32Array(w*h),i,j,s,n=2*r+1,cl=function(v,m){return v<0?0:v>m?m:v};
for(j=0;j<h;j++){s=0;for(i=-r;i<=r;i++)s+=a[(j*w+cl(i,w-1))*4+3];for(i=0;i<w;i++){t[j*w+i]=s/n;s+=a[(j*w+cl(i+r+1,w-1))*4+3]-a[(j*w+cl(i-r,w-1))*4+3]}}
for(i=0;i<w;i++){s=0;for(j=-r;j<=r;j++)s+=t[cl(j,h-1)*w+i];for(j=0;j<h;j++){a[(j*w+i)*4+3]=s/n;s+=t[cl(j+r+1,h-1)*w+i]-t[cl(j-r,h-1)*w+i]}}
x.putImageData(d,0,0);return c}
var ED={};
function edCv(w,h){var c=document.createElement("canvas");c.width=w;c.height=h;return c}
function edCap(full){var w=ED.w,h=ED.h;return{b:full?ED.c.getContext("2d").getImageData(0,0,w,h):null,m:ED.m.getContext("2d").getImageData(0,0,w,h),ps:ED.ps.slice(),sel:ED.sel}}
function edPut(s){if(s.b)ED.c.getContext("2d").putImageData(s.b,0,0);ED.m.getContext("2d").putImageData(s.m,0,0);ED.ps=s.ps;ED.sel=s.sel;ED.pp=[];edUi();edDraw()}
function snap(full){ED.hs.push(edCap(full));if(ED.hs.length>8)ED.hs.shift();ED.rd=[]}
function edPt(e){var r=ED.zz.getBoundingClientRect();return[(e.clientX-r.left)*ED.w/r.width,(e.clientY-r.top)*ED.h/r.height]}
function edFit(){var v=ED.vw,W=v.clientWidth,H=Math.max(180,Math.min(Math.round(W*ED.h/ED.w),Math.round(innerHeight*.5)));v.style.height=H+"px";ED.W=W;ED.H=H;ED.b=Math.min(W/ED.w,H/ED.h);ED.zz.style.width=ED.w*ED.b+"px";ED.zz.style.height=ED.h*ED.b+"px";ED.z=1;ED.x=(W-ED.w*ED.b)/2;ED.y=(H-ED.h*ED.b)/2;edTf()}
function edTf(){var z=ED.z,bw=ED.w*ED.b*z,bh=ED.h*ED.b*z;ED.x=bw<=ED.W?(ED.W-bw)/2:Math.min(0,Math.max(ED.W-bw,ED.x));ED.y=bh<=ED.H?(ED.H-bh)/2:Math.min(0,Math.max(ED.H-bh,ED.y));ED.zz.style.transform="translate("+ED.x+"px,"+ED.y+"px) scale("+z+")";edDraw()}
function edZoom(f,cx,cy){var nz=Math.max(1,Math.min(8,ED.z*f));if(nz===ED.z)return;if(cx==null){cx=ED.W/2;cy=ED.H/2}var k=nz/ED.z;ED.x=cx-(cx-ED.x)*k;ED.y=cy-(cy-ED.y)*k;ED.z=nz;edTf()}
function edPath(x,p,sm){var n=p.length,i;x.beginPath();if(!sm||n<3){x.moveTo(p[0][0],p[0][1]);for(i=1;i<n;i++)x.lineTo(p[i][0],p[i][1]);x.closePath();return}
var m=function(a,b){return[(a[0]+b[0])/2,(a[1]+b[1])/2]},s=m(p[n-1],p[0]);x.moveTo(s[0],s[1]);for(i=0;i<n;i++){var q=m(p[i],p[(i+1)%n]);x.quadraticCurveTo(p[i][0],p[i][1],q[0],q[1])}x.closePath()}
function edDraw(){if(!ED.v)return;var x=ED.v.getContext("2d"),w=ED.w,h=ED.h,k=1/(ED.b*ED.z),cl=ED.mode==="sub"?"#2b7bff":"#ff4b2b";x.clearRect(0,0,w,h);
if(ED.sel){x.fillStyle="rgba(10,10,20,.55)";x.fillRect(0,0,w,h);x.globalCompositeOperation="destination-out";x.drawImage(ED.m,0,0);x.globalCompositeOperation="source-over"}
x.lineJoin="round";x.lineCap="round";
function sk(c){x.setLineDash([]);x.strokeStyle="rgba(255,255,255,.95)";x.lineWidth=3.4*k;x.stroke();x.setLineDash([7*k,6*k]);x.strokeStyle=c;x.lineWidth=2*k;x.stroke();x.setLineDash([])}
function line(p){x.beginPath();p.forEach(function(q,i){i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])})}
function plus(q,ring){var a=8*k;[["#fff",5*k],[cl,2.3*k]].forEach(function(s){x.strokeStyle=s[0];x.lineWidth=s[1];x.beginPath();x.moveTo(q[0]-a,q[1]);x.lineTo(q[0]+a,q[1]);x.moveTo(q[0],q[1]-a);x.lineTo(q[0],q[1]+a);x.stroke()});if(ring){x.beginPath();x.arc(q[0],q[1],15*k,0,6.283);x.lineWidth=2*k;x.strokeStyle=cl;x.stroke()}}
ED.ps.forEach(function(o){edPath(x,o.p,o.s);sk(o.sub?"#2b7bff":"#ff4b2b")});
if(ED.p&&ED.p.length>1){line(ED.p);sk(cl)}
if(ED.p&&ED.p.length)plus(ED.p[ED.p.length-1]);
if(ED.tool==="pts"){var pp=ED.pp.slice();if(ED.dp)pp.push(ED.dp);if(pp.length>1){line(pp);sk(cl)}ED.pp.forEach(function(q,i){plus(q,i===0&&ED.pp.length>=3)});if(ED.dp)plus(ED.dp)}}
function lens(on,e){var lp=ED.lp;if(!on||!e){lp.hidden=true;return}var vr=ED.vw.getBoundingClientRect(),vx=e.clientX-vr.left,vy=e.clientY-vr.top,S=104;lp.hidden=false;var lx=Math.max(4,Math.min(ED.W-S-4,vx-S/2)),ly=vy-S-34;if(ly<4){ly=Math.max(4,vy-S/2);lx=vx<ED.W/2?Math.min(ED.W-S-4,vx+44):Math.max(4,vx-S-44)}lp.style.left=lx+"px";lp.style.top=ly+"px";
var p=ED.p?ED.p[ED.p.length-1]:(ED.dp||edPt(e)),sc=ED.b*ED.z*3,sw=S/sc,x=lp.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,208,208);try{x.drawImage(ED.c,p[0]-sw/2,p[1]-sw/2,sw,sw,0,0,208,208);x.drawImage(ED.v,p[0]-sw/2,p[1]-sw/2,sw,sw,0,0,208,208)}catch(z){}
x.lineCap="round";[["#fff",5],["#111",2.4]].forEach(function(s){x.strokeStyle=s[0];x.lineWidth=s[1];x.beginPath();x.moveTo(88,104);x.lineTo(120,104);x.moveTo(104,88);x.lineTo(104,120);x.stroke()})}
function edCommit(p,sm){var op=ED.mode;if(op==="sub"&&!ED.sel){toast("Make a selection first, then use Subtract");return}snap(false);var x=ED.m.getContext("2d");if(op==="set"){x.clearRect(0,0,ED.w,ED.h);ED.ps=[]}
x.save();x.globalCompositeOperation=op==="sub"?"destination-out":"source-over";x.fillStyle="#000";edPath(x,p,sm);x.fill();x.restore();ED.ps.push({p:p.slice(),s:sm,sub:op==="sub"});ED.sel=true;edUi();edDraw()}
function edFlush(){if(ED.pp.length>=3){edCommit(ED.pp,false)}ED.pp=[]}
function edBind(){var v=ED.vw;
v.onpointerdown=function(e){e.preventDefault();try{v.setPointerCapture(e.pointerId)}catch(x){}ED.P[e.pointerId]=[e.clientX,e.clientY];var k=Object.keys(ED.P);
if(k.length>=2){ED.p=null;ED.dp=null;lens(0);var a=ED.P[k[0]],b=ED.P[k[1]];ED.g={d:dist(a,b)||1,mx:(a[0]+b[0])/2,my:(a[1]+b[1])/2,z:ED.z,x:ED.x,y:ED.y};edDraw();return}
if(ED.tool==="hand"){ED.g={one:1,hx:e.clientX,hy:e.clientY,x:ED.x,y:ED.y};return}
if(ED.tool==="free")ED.p=[edPt(e)];else ED.dp=edPt(e);edDraw();lens(1,e)};
v.onpointermove=function(e){if(!ED.P[e.pointerId])return;ED.P[e.pointerId]=[e.clientX,e.clientY];var k=Object.keys(ED.P);
if(k.length>=2&&ED.g&&ED.g.d){var a=ED.P[k[0]],b=ED.P[k[1]],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,vr=v.getBoundingClientRect(),nz=Math.max(1,Math.min(8,ED.g.z*dist(a,b)/ED.g.d)),kk=nz/ED.g.z,ox=ED.g.mx-vr.left,oy=ED.g.my-vr.top;ED.x=ox-(ox-ED.g.x)*kk+(mx-ED.g.mx);ED.y=oy-(oy-ED.g.y)*kk+(my-ED.g.my);ED.z=nz;edTf();return}
if(ED.g&&ED.g.one){ED.x=ED.g.x+e.clientX-ED.g.hx;ED.y=ED.g.y+e.clientY-ED.g.hy;edTf();return}
if(ED.p){var p=edPt(e),l=ED.p[ED.p.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])>.8)ED.p.push(p);edDraw();lens(1,e)}
else if(ED.dp){ED.dp=edPt(e);edDraw();lens(1,e)}};
v.onpointerup=v.onpointercancel=function(e){delete ED.P[e.pointerId];lens(0);if(ED.g){if(Object.keys(ED.P).length<2||ED.g.one)ED.g=null;ED.p=null;ED.dp=null;edDraw();return}
if(e.type==="pointercancel"){ED.p=null;ED.dp=null;edDraw();return}
if(ED.p){var p=ED.p;ED.p=null;if(p.length>8)edCommit(p,true);else edDraw()}
else if(ED.dp){var q=ED.dp,pp=ED.pp;ED.dp=null;if(pp.length>=3&&Math.hypot(q[0]-pp[0][0],q[1]-pp[0][1])*ED.b*ED.z<20){edCommit(pp,false);ED.pp=[]}else pp.push(q);edUi();edDraw()}};
v.onwheel=function(e){e.preventDefault();var vr=v.getBoundingClientRect();edZoom(e.deltaY<0?1.2:1/1.2,e.clientX-vr.left,e.clientY-vr.top)}}
function edUi(){document.querySelectorAll("#sb [data-ed]").forEach(function(b){var a=b.dataset.ed;if(a.indexOf("t-")===0||a.indexOf("m-")===0){var on=a==="t-"+ED.tool||a==="m-"+ED.mode;b.className="pill"+(on?" on":"");b.setAttribute("aria-pressed",on)}});
var cl=$("#edcl");if(cl)cl.hidden=!(ED.tool==="pts"&&ED.pp.length>=3);
var h=$("#edh");if(h)h.textContent=ED.sel?"Selection ready. Tap Cut out to keep it, or use Add / Subtract to fine-tune.":ED.tool==="pts"?"Touch to drop a ＋ point, drag to fine-tune with the magnifier, let go to place it. Tap the first ＋ again to close.":ED.tool==="hand"?"Drag to move around. Pinch to zoom.":"Draw around what you want to keep. Let go and it closes itself."}
function edApply(){var w=ED.w,h=ED.h,mc=edCv(w,h);mc.getContext("2d").drawImage(ED.m,0,0);blurA(mc,+($("#soft")?$("#soft").value:1));var x=ED.c.getContext("2d");x.save();x.globalCompositeOperation="destination-in";x.drawImage(mc,0,0);x.restore();ED.m.getContext("2d").clearRect(0,0,w,h);ED.ps=[];ED.sel=false;ED.pp=[]}
function edResult(){var w=ED.w,h=ED.h,t=edCv(w,h),x=t.getContext("2d");x.drawImage(ED.c,0,0);if(ED.sel){var mc=edCv(w,h);mc.getContext("2d").drawImage(ED.m,0,0);blurA(mc,+($("#soft")?$("#soft").value:1));x.globalCompositeOperation="destination-in";x.drawImage(mc,0,0)}return trim(t)}
function openEd(){var L=byId(C.sel);if(!L)return;var im=new Image();im.onload=function(){var s=Math.min(1,760/Math.max(im.naturalWidth,im.naturalHeight)),w=Math.round(im.naturalWidth*s),h=Math.round(im.naturalHeight*s),o=edCv(w,h);o.getContext("2d").drawImage(im,0,0,w,h);
sheet('<h2 class="h" style="margin:6px 0 2px">Cut out</h2><p class="mt s" id="edh" style="margin:0 0 8px;min-height:2.6em"></p><div class="ed" id="edv"><div class="edz" id="edz"><canvas id="ec"></canvas><canvas id="eo"></canvas></div><canvas id="lp" class="lp" width="208" height="208" hidden></canvas></div>'
+'<div class="seg" role="group" aria-label="Tool"><button class="pill" data-ed="t-free"><i class="fa-solid fa-signature"></i> Draw</button><button class="pill" data-ed="t-pts"><i class="fa-solid fa-plus"></i> Points</button><button class="pill" data-ed="t-hand"><i class="fa-solid fa-hand"></i> Move</button></div>'
+'<div class="seg" role="group" aria-label="Selection mode"><button class="pill" data-ed="m-set">New</button><button class="pill" data-ed="m-add"><i class="fa-solid fa-plus"></i> Add</button><button class="pill" data-ed="m-sub"><i class="fa-solid fa-minus"></i> Subtract</button></div>'
+'<div class="wrap"><button class="pill on" data-ed="close" id="edcl" hidden><i class="fa-solid fa-check"></i> Close shape</button><button class="pill" data-ed="undo"><i class="fa-solid fa-rotate-left"></i> Undo</button><button class="pill" data-ed="redo"><i class="fa-solid fa-rotate-right"></i> Redo</button><button class="pill" data-ed="inv"><i class="fa-solid fa-circle-half-stroke"></i> Invert</button><button class="pill" data-ed="clr">Deselect</button><button class="pill" data-ed="zin" aria-label="Zoom in"><i class="fa-solid fa-magnifying-glass-plus"></i></button><button class="pill" data-ed="zout" aria-label="Zoom out"><i class="fa-solid fa-magnifying-glass-minus"></i></button><button class="pill" data-ed="fit" aria-label="Fit to screen"><i class="fa-solid fa-expand"></i></button></div>'
+'<p class="mt s" style="margin:4px 0">Soft edge <input id="soft" type="range" min="0" max="6" value="1"></p>'
+'<p class="mt s" style="margin:4px 0">Auto strength <input id="tol" type="range" min="10" max="90" value="40"></p><div class="wrap"><button class="pill" data-ed="auto"><i class="fa-solid fa-wand-magic-sparkles"></i> Auto remove background</button><button class="pill" data-ed="reset">Reset</button></div>'
+'<div class="edbar"><button class="cta alt" data-ed="cut"><i class="fa-solid fa-scissors"></i> Cut out</button><button class="cta alt" data-ed="save"><i class="fa-solid fa-download"></i> Save</button><button class="cta" data-ed="done"><i class="fa-solid fa-check"></i> Use it</button></div>',"e");
var c=$("#ec"),ov=$("#eo"),m=edCv(w,h);c.width=ov.width=w;c.height=ov.height=h;c.getContext("2d").drawImage(o,0,0);
ED={L:L,o:o,c:c,v:ov,m:m,hs:[],rd:[],ps:[],sel:false,pp:[],p:null,dp:null,tool:"free",mode:"add",P:{},g:null,w:w,h:h,vw:$("#edv"),zz:$("#edz"),lp:$("#lp")};edFit();edBind();edUi()};im.src=L.src}
function edDo(a){if(!ED.c)return;var c=ED.c,x=c.getContext("2d"),w=ED.w,h=ED.h;
if(a.indexOf("t-")===0){ED.pp=[];ED.p=null;ED.dp=null;ED.tool=a.slice(2);edUi();edDraw();return}
if(a.indexOf("m-")===0){ED.mode=a.slice(2);edUi();edDraw();return}
if(a==="zin")edZoom(1.5);else if(a==="zout")edZoom(1/1.5);else if(a==="fit")edFit();
else if(a==="undo"){if(ED.pp.length){ED.pp.pop();edUi();edDraw();return}var s=ED.hs.pop();if(!s)return;ED.rd.push(edCap(!!s.b));edPut(s)}
else if(a==="redo"){var r=ED.rd.pop();if(!r)return;ED.hs.push(edCap(!!r.b));edPut(r)}
else if(a==="clr"){if(!ED.sel&&!ED.pp.length)return;snap(false);ED.m.getContext("2d").clearRect(0,0,w,h);ED.ps=[];ED.sel=false;ED.pp=[];edUi();edDraw()}
else if(a==="inv"){snap(false);var t=edCv(w,h),tx=t.getContext("2d");tx.fillStyle="#000";tx.fillRect(0,0,w,h);tx.globalCompositeOperation="destination-out";tx.drawImage(ED.m,0,0);var mx=ED.m.getContext("2d");mx.clearRect(0,0,w,h);mx.drawImage(t,0,0);ED.ps=[];ED.sel=true;edUi();edDraw()}
else if(a==="close"){edFlush();edUi();edDraw()}
else if(a==="auto"){snap(true);x.clearRect(0,0,w,h);x.drawImage(ED.o,0,0);autoCut(c,+$("#tol").value);edDraw()}
else if(a==="reset"){snap(true);x.clearRect(0,0,w,h);x.drawImage(ED.o,0,0);ED.m.getContext("2d").clearRect(0,0,w,h);ED.ps=[];ED.sel=false;ED.pp=[];edUi();edDraw()}
else if(a==="cut"){edFlush();if(!ED.sel){toast("Draw around the piece first");return}snap(true);edApply();edUi();edDraw()}
else if(a==="save"){edFlush();saveImg(edResult().toDataURL("image/png"),"cutout.png")}
else if(a==="done"){edFlush();var L=ED.L,res=edResult();L.cs=res.toDataURL("image/png");var im=new Image();im.onload=function(){L.im=im;L.ar=im.naturalHeight/im.naturalWidth;shut();drawC()};im.src=L.cs}}
// ---- toast + saving to the phone ----
var tt;function toast(msg,lab,fn){var t=$("#tst");t.innerHTML=esc(msg)+(lab?' <button class="tl">'+esc(lab)+"</button>":"");t.hidden=false;if(lab)t.querySelector(".tl").onclick=function(){t.hidden=true;fn()};clearTimeout(tt);tt=setTimeout(function(){t.hidden=true},lab?7000:3800)}
function d2b(u){var p=u.split(","),m=/:(.*?);/.exec(p[0])[1],a=atob(p[1]),n=a.length,u8=new Uint8Array(n);while(n--)u8[n]=a.charCodeAt(n);return new Blob([u8],{type:m})}
async function saveFile(blob,name){
var inApp=!!(window.claude&&claude.use);
try{var dl=inApp?await claude.use("downloads"):null;
if(dl&&dl.save){var buf=await blob.arrayBuffer(),tries=[blob,buf,new Uint8Array(buf)];for(var i=0;i<tries.length;i++){try{await dl.save({filename:name,data:tries[i]});return"ok"}catch(e){if(/declin|cancel|reject|denied|dismiss|abort/i.test(String(e&&(e.code+" "+e.message))))return"no"}}}}catch(e){}
if(inApp)return"fail";
try{if(/iPhone|iPad|iPod/.test(navigator.userAgent)&&navigator.canShare){var f=new File([blob],name,{type:blob.type});if(navigator.canShare({files:[f]})){await navigator.share({files:[f]});return"ok"}}}catch(e){if(e&&e.name==="AbortError")return"no"}
try{var a=document.createElement("a"),u=URL.createObjectURL(blob);a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(u)},5000);return"ok"}catch(e){}
return"fail"}
function saveImg(url,name){saveFile(d2b(url),name).then(function(r){toast(r==="ok"?"Saved! Check your Photos or Downloads.":r==="no"?"Not saved.":"Couldn’t save from here. Press and hold the picture, then choose Save to Photos.")})}
// ---- design codes (share a collage with a friend) ----
function designOf(){var l=C.ly.filter(function(L){return L.k}).map(function(L){return{k:L.k,c:L.c,x:+L.cx.toFixed(3),y:+L.cy.toFixed(3),w:+L.w.toFixed(3),r:+L.r.toFixed(1),f:L.f?1:0}});return l.length?{v:1,b:C.bg,l:l}:null}
function enc(d){return"FF1."+btoa(unescape(encodeURIComponent(JSON.stringify(d))))}
function dec(s){try{s=String(s||"").replace(/\s+/g,"");var i=s.indexOf("FF1.");if(i<0)return null;var d=JSON.parse(decodeURIComponent(escape(atob(s.slice(i+4)))));if(!d||d.v!==1||!Array.isArray(d.l))return null;
var l=d.l.slice(0,24).map(function(x){var it=byK(x.k);return it?{k:it.k,c:x.c||it.cn,x:+x.x,y:+x.y,w:+x.w,r:+x.r||0,f:x.f?1:0}:null}).filter(function(x){return x&&isFinite(x.x)&&isFinite(x.y)&&isFinite(x.w)&&x.w>0});
return l.length?{v:1,b:Math.max(0,Math.min(BG.length-1,Math.round(+d.b||0))),l:l}:null}catch(e){return null}}
function variantImg(k,cn){var it=byK(k),v=(it.v||[]).filter(function(x){return x.cn===cn})[0];return v?v.img:it.img}
var DC={};
function drawDesign(d,cb){var key=enc(d);if(DC[key])return cb(DC[key]);var W=600,H=900,c=edCv(W,H),x=c.getContext("2d"),b=BG[d.b],g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,b[0]);g.addColorStop(1,b[1]||b[0]);x.fillStyle=g;x.fillRect(0,0,W,H);
var ims=[],n=d.l.length;d.l.forEach(function(L,i){var im=new Image();im.onload=im.onerror=function(){ims[i]=im.naturalWidth?im:null;if(--n===0){d.l.forEach(function(L,i){var m=ims[i];if(!m)return;var w=L.w*W,h=w*m.naturalHeight/m.naturalWidth;x.save();x.translate(L.x*W,L.y*H);x.rotate(L.r*Math.PI/180);x.scale(L.f?-1:1,1);x.drawImage(m,-w/2,-h/2,w,h);x.restore()});DC[key]=c.toDataURL("image/jpeg",.86);cb(DC[key])}};im.src=variantImg(L.k,L.c)})}
function prow(it,cn){var v=(it.v||[]).filter(function(x){return x.cn===cn})[0]||{},p=pcol(it,cn);return '<div class="row"><img src="'+(v.img||it.img)+'" alt=""><div class="rt"><div class="nm">'+esc(v.n||it.n)+"</div>"+(p?'<div class="pr">'+money(p)+"</div>":"")+'</div><a class="cta" href="'+esc(it.u)+'" target="_blank" rel="noopener sponsored">Shop</a></div>'}
var FR=[];try{FR=JSON.parse(localStorage.getItem("ff-friends")||"[]")}catch(e){}
function saveFr(){try{localStorage.setItem("ff-friends",JSON.stringify(FR))}catch(e){}}
function renderFr(){return;var h="",n=0;FR.forEach(function(s,i){var d=dec(s);if(!d)return;n++;h+='<button class="lk f" data-fd="'+i+'"><div class="im"><img data-fi="'+i+'" alt="Friend design '+(i+1)+'" src=IMGP("images/looks/b461817788.gif")><span class="tagp">'+d.l.length+' pieces</span></div><b>Friend design '+(i+1)+"</b></button>"});
$("#fgrid").innerHTML=h;$("#fnone").hidden=n>0;FR.forEach(function(s,i){var d=dec(s);if(d)drawDesign(d,function(u){var im=document.querySelector('[data-fi="'+i+'"]');if(im)im.src=u})})}
function openFr(i){var d=dec(FR[i]);if(!d)return;var seen={},rows=d.l.filter(function(L){if(seen[L.k])return false;seen[L.k]=1;return true}).map(function(L){return prow(byK(L.k),L.c)}).join("");
sheet('<h2 class="h" style="margin:0 0 6px;padding-top:6px">Friend design '+(i+1)+'</h2><img class="big" id="frb" style="max-height:56vh;object-fit:contain" alt="Friend design" src=IMGP("images/looks/b461817788.gif")>'+rows+'<button class="cta big" data-fr="'+i+'" style="margin-top:12px"><i class="fa-solid fa-object-group"></i> Make it just like this</button><button class="cta big alt" data-fx="'+i+'" style="margin-top:8px"><i class="fa-regular fa-trash-can"></i> Remove</button>',"fd");
drawDesign(d,function(u){var im=$("#frb");if(im)im.src=u})}
function remix(i){var d=typeof i==="object"?i:dec(FR[i]);if(!d)return;var prev=C.ly.slice(),prevBg=C.bg,out=[],n=d.l.length;
d.l.forEach(function(L,j){var src=variantImg(L.k,L.c),im=new Image();im.onload=im.onerror=function(){if(im.naturalWidth)out[j]={id:++C.id,src:src,cs:null,im:im,ar:im.naturalHeight/im.naturalWidth,cx:L.x,cy:L.y,w:L.w,r:L.r,f:L.f,nm:byK(L.k).n,k:L.k,c:L.c};if(--n===0){C.ly=out.filter(Boolean);C.bg=d.b;C.sel=null;bgSet();drawC();shut();goTab("Collage");if(prev.length)toast("Opened in your collage","Undo",function(){C.ly=prev;C.bg=prevBg;C.sel=null;bgSet();drawC()})}};im.src=src})}
function addFr(code){var d=dec(code);if(!d)return -1;var s=enc(d),i=FR.indexOf(s);if(i<0){FR.unshift(s);i=0;saveFr()}return i}
function exportC(){if(!C.ly.length){cnv.animate&&cnv.animate([{opacity:.4},{opacity:1}],300);return}var W=1000,H=1500,c=document.createElement("canvas");c.width=W;c.height=H;var x=c.getContext("2d"),b=BG[C.bg],g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,b[0]);g.addColorStop(1,b[1]||b[0]);x.fillStyle=g;x.fillRect(0,0,W,H);
C.ly.forEach(function(L){var w=L.w*W,h=w*L.ar;x.save();x.translate(L.cx*W,L.cy*H);x.rotate(L.r*Math.PI/180);x.scale(L.f?-1:1,1);x.drawImage(L.im,-w/2,-h/2,w,h);x.restore()});
C.url=c.toDataURL("image/png");var d=designOf(),code=d?enc(d):"",seen={},ps=C.ly.filter(function(L){if(!L.k||seen[L.k]||!byK(L.k))return false;seen[L.k]=1;return true});
sheet('<h2 class="h" style="margin:6px 0">Your collage</h2><img class="big" style="max-height:58vh;object-fit:contain" alt="Your finished outfit collage" src="'+C.url+'"><div class="fa2" style="margin-top:0"><button class="cta big" data-sv="1"><i class="fa-solid fa-download"></i> Save to phone</button>'+(!window.claude&&navigator.canShare?'<button class="pill" data-share="1" style="height:48px"><i class="fa-solid fa-share-nodes"></i> Share</button>':"")+'</div><p class="mt s" style="margin:8px 0 0">Nothing downloaded? Press and hold the picture, then choose Save to Photos.</p>'
+(code?CMBOX():"")+(false&&code?'<p class="mt">Design code <span style="color:var(--mute);font-weight:500;font-size:12px">send it to a friend so they can see it and copy it</span></p><div class="mm"><input id="dcode" readonly value="'+esc(code)+'" aria-label="Design code"><button class="pill on" data-cc="1">Copy</button></div>':"")
+(ps.length?'<p class="mt">Shop these pieces</p>'+ps.map(function(L){return prow(byK(L.k),L.c)}).join(""):""),"x")}
function shareC(){try{var f=new File([d2b(C.url)],"outfit-collage.png",{type:"image/png"});navigator.share({files:[f],title:"My outfit collage"}).catch(function(){})}catch(e){}}
drawC();bgSet();renderFr();

// ===== v3: GSAP motion, flip cards, related ideas, AI stylist =====
var G3=!!window.gsap;if(G3){if(window.Flip)gsap.registerPlugin(Flip);if(matchMedia("(prefers-reduced-motion: reduce)").matches)gsap.globalTimeline.timeScale(50)}
var seenK={};
function animGrid(id){var g=document.getElementById(id);if(!G3||!g)return;var old=seenK[id]||{},nk={},fr=[];g.querySelectorAll(".card,.lk").forEach(function(c){var k=c.dataset.k||c.dataset.l||c.dataset.cm;nk[k]=1;if(!old[k])fr.push(c)});seenK[id]=nk;if(fr.length)gsap.from(fr.slice(0,18),{y:28,opacity:0,scale:.96,duration:.5,ease:"power3.out",stagger:{each:.04,amount:.45},clearProps:"transform,opacity"})}
var _render=render;render=function(){var fs=window.__fs,pk=window.__pop;window.__fs=window.__pop=null;_render();rel();aesCard();
if(G3&&fs&&window.Flip){document.querySelectorAll("#grid .card").forEach(function(c){c.setAttribute("data-flip-id",c.dataset.k)});Flip.from(fs,{duration:.6,ease:"power3.inOut",absolute:true,stagger:.01,onEnter:function(e){return gsap.fromTo(e,{opacity:0,scale:.8},{opacity:1,scale:1,duration:.4})}})}
["grid","sgrid","ygrid"].forEach(animGrid);
if(G3&&pk)gsap.fromTo('.heart[data-f="'+String(pk).replace(/"/g,'\\"')+'"]',{scale:.3},{scale:1,duration:.6,ease:"elastic.out(1.1,.4)"})};
var _sheet=sheet;sheet=function(h,k){var was=$("#sheet").hidden;_sheet(h,k);if(!G3||!was)return;gsap.fromTo("#sheet",{opacity:0},{opacity:1,duration:.25});gsap.fromTo(".sp",{yPercent:100},{yPercent:0,duration:.5,ease:"power4.out",clearProps:"transform"});gsap.from("#sb .row,#sb .pg button",{y:16,opacity:0,duration:.35,stagger:.03,delay:.15,clearProps:"all"})};
var _goTab=goTab;goTab=function(n){_goTab(n);var f=$("#fab");if(f){f.hidden=n!=="Community";if(!f.hidden){f.classList.remove("pop");void f.offsetWidth;f.classList.add("pop")}}if(!G3)return;var s=$("#v"+n);gsap.fromTo(s,{opacity:0,y:16},{opacity:1,y:0,duration:.4,ease:"power2.out",clearProps:"all"});if(n==="Looks"||n==="Saved"||n==="Community")gsap.from(s.querySelectorAll(".card,.lk"),{y:24,opacity:0,scale:.95,duration:.45,stagger:{each:.035,amount:.4},ease:"power3.out",clearProps:"transform,opacity"})};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button");if(!b)return;
if(b.id==="tg"&&G3&&window.Flip){document.querySelectorAll("#grid .card").forEach(function(c){c.setAttribute("data-flip-id",c.dataset.k)});window.__fs=Flip.getState("#grid .card")}
if(b.classList.contains("heart"))window.__pop=b.dataset.f;
if(G3&&b.closest(".nav")){var i=b.querySelector("svg,i");if(i)gsap.fromTo(i,{scale:.6,y:-5},{scale:1,y:0,duration:.5,ease:"back.out(3)"})}
var d=b.dataset;if(d.flip)flipCard(d.flip,b);else if(d.ask)askTips(d.ask,b);else if(d.sty)styleFrom(d.sty);else if(d.sgq!=null)styleMe(d.sgq);else if(b.id==="stgo")styleMe($("#sti").value);else if(d.sg)styleMe(LAST.txt,LAST.seed);else if(d.oc)toCollage()},true);
var PR=null;document.addEventListener("pointerdown",function(e){var t=e.target.closest&&e.target.closest(".cta,.pill,.lk,.cat,.tb,.sb,.flp");if(t&&G3){PR=t;gsap.to(t,{scale:.94,duration:.12,overwrite:"auto"})}});
function relPress(){if(PR&&G3){gsap.to(PR,{scale:1,duration:.5,ease:"elastic.out(1,.5)",overwrite:"auto",clearProps:"transform"});PR=null}}
document.addEventListener("pointerup",relPress);document.addEventListener("pointercancel",relPress);
// flip cards
function backHtml(it){var v=cur(it),m=[it.g,it.c,it.s].filter(Boolean).join(" · ");return '<div class="bk"><div class="bkh"><span class="plat '+esc(it.s)+'" style="position:static">'+esc(it.s)+'</span><button class="flp" style="position:static" data-flip="'+esc(it.k)+'" aria-label="Flip back"><i class="fa-solid fa-rotate-left"></i></button></div><div class="nm" style="-webkit-line-clamp:3;min-height:0">'+esc(v.n)+"</div>"+(v.p?'<div class="pr">'+money(v.p)+"</div>":"")+'<p class="bkt">'+esc((it.d||"").slice(0,240)||("A "+m+" pick from my favorite finds."))+'</p><div class="bkt s">'+esc(m)+'</div><div class="ans"></div><button class="cta alt" data-ask="'+esc(it.k)+'"><i class="fa-solid fa-wand-magic-sparkles"></i> Style tips</button><button class="cta alt" data-sty="'+esc(it.k)+'"><i class="fa-solid fa-shirt"></i> Build an outfit</button><a class="cta" href="'+esc(it.u)+'" target="_blank" rel="noopener sponsored">Shop now</a></div>'}
function flipCard(k,b){var c=b.closest(".card"),it=byK(k);if(!c||!it)return;var sw=function(){c.classList.toggle("flipped");if(c.classList.contains("flipped")&&!c.querySelector(".bk"))c.insertAdjacentHTML("beforeend",backHtml(it))};
if(!G3){sw();return}gsap.timeline().to(c,{rotationY:90,duration:.22,ease:"power2.in"}).add(sw).fromTo(c,{rotationY:-90},{rotationY:0,duration:.38,ease:"back.out(1.5)",clearProps:"transform"})}
// samples
var SMP;async function SM(){if(SMP!==undefined)return SMP;try{SMP=window.claude&&claude.use?await claude.use("sample"):null}catch(e){SMP=null}return SMP}
async function askTips(k,b){var it=byK(k),box=b.closest(".bk").querySelector(".ans");box.className="ans on";box.textContent="Thinking…";var sm=await SM();if(!sm){box.textContent="AI tips work when this page is opened in Claude.";return}
try{var r=await sm("You are a friendly fashion stylist. Give exactly 3 short styling tips (max 14 words each), one per line starting with “• ”, for this piece: "+cur(it).n+". "+(it.d||"")+" Mention occasions or what to pair it with.",{modelTier:"quick",onText:function(x){box.textContent=x.text}});box.textContent=r.text}catch(e){box.textContent="Couldn’t reach the stylist right now."}}
// related ideas
function rel(){var el=$("#rel");if(!el)return;if(!S.q){el.hidden=true;return}var t=nrm(S.q).trim().split(" "),ks=Object.keys(EXP),base=ks.filter(function(k){return t.some(function(w){return w.length>2&&(k===w||k.split(" ").indexOf(w)>-1)})})[0],seen={},pool=ks.filter(function(k){var j=EXP[k].join();if(k===base||t.indexOf(k)>-1||seen[j])return false;seen[j]=1;return true});
var out=(base?pool.map(function(k){var n=0;EXP[base].forEach(function(w){if(EXP[k].indexOf(w)>-1)n++});return[k,n]}).sort(function(a,b){return b[1]-a[1]}):pool.map(function(k){return[k,0]})).slice(0,6);
el.innerHTML='<span class="sh2">Ideas</span>'+out.map(function(x){return '<button class="pill" data-q="'+esc(x[0])+'"><i class="fa-solid fa-lightbulb"></i> '+esc(x[0])+"</button>"}).join("");el.hidden=!out.length;if(G3&&out.length)gsap.from("#rel .pill",{x:20,opacity:0,duration:.35,stagger:.05,clearProps:"all"})}
// AI stylist
var LAST={txt:"",seed:null,pieces:[]};
function okAud(it){return S.a==="Kids"||!/Kids/.test(String(it.a))}
function localOutfit(txt,seed){var g=txt?parse(txt):[],pool=items.filter(okAud).map(function(i){var n=0;g.forEach(function(x){n+=sc1(i,x)});return{i:i,s:n+Math.random()}}).sort(function(a,b){return b.s-a.s}).map(function(x){return x.i}),pick=function(f){return pool.filter(f)[0]},out=[],dr=pick(function(i){return i.c==="Dresses"});
if(seed)out.push(seed);var has=function(f){return out.some(f)};
if(!has(function(i){return i.c==="Dresses"||i.c==="Tops"||i.c==="Bottoms"})){if(dr&&Math.random()<.4)out.push(dr);else{var tp=pick(function(i){return i.c==="Tops"}),bt=pick(function(i){return i.c==="Bottoms"});tp&&out.push(tp);bt&&out.push(bt)}}
if(!has(function(i){return i.g==="Footwear"})){var sh=pick(function(i){return i.g==="Footwear"});sh&&out.push(sh)}
if(!has(function(i){return i.g==="Bags"})){var bg=pick(function(i){return i.g==="Bags"});bg&&out.push(bg)}
var ac=pick(function(i){return i.g==="Accessories"&&out.indexOf(i)<0});ac&&out.push(ac);return out.filter(function(v,i,a){return a.indexOf(v)===i})}
async function styleMe(txt,seed){txt=(txt||"").trim();var sur=!txt&&!seed;var sd=seed?byK(seed.k||seed):null;LAST.txt=txt;LAST.seed=sd?sd.k:null;if(!txt&&!sd){var q=QP[Math.floor(Math.random()*QP.length)];txt=q[1]}if($("#sti").value!==txt)$("#sti").value=txt;
var box=$("#sto");box.innerHTML='<div class="ob"><h3>Styling…</h3><p>Mixing pieces from your finds</p></div>';if(G3)gsap.from(".ob",{y:20,opacity:0,duration:.4});
var res=null,sm=sur?null:await SM();if(sm){try{var g=parse(txt),sc=items.filter(okAud).map(function(i){var n=0;g.forEach(function(x){n+=sc1(i,x)});return{i:i,s:n+Math.random()*.9}}).sort(function(a,b){return b.s-a.s}),short=sc.slice(0,50).map(function(x){return x.i});["Footwear","Bags","Accessories"].forEach(function(c){sc.filter(function(x){return x.i.g===c&&short.indexOf(x.i)<0}).slice(0,5).forEach(function(x){short.push(x.i)})});if(sd&&short.indexOf(sd)<0)short.push(sd);
var cat=short.map(function(i){return i.k+"|"+cur(i).n.slice(0,55)+"|"+(i.c||i.g)+"|"+(cur(i).cn||"")+"|"+(cur(i).p||"")}).join("\n");
var r=await sm.json("You are a fashion stylist. Using ONLY keys from the catalog, build ONE outfit for: “"+txt+"”."+(sd?" It must include key "+sd.k+".":"")+" Use 3-5 pieces that work together (top+bottom or a dress, shoes, plus a bag or accessory if it fits) and respect any budget. Reply with JSON only: {\"title\":string,\"vibe\":string (one sentence),\"pieces\":[{\"k\":key,\"why\":string (max 10 words)}],\"tip\":string}.\nCatalog (key|name|type|color|price):\n"+cat,{modelTier:"default"});if(typeof r==="string")r=JSON.parse(r);
var ps=(r.pieces||[]).map(function(p){var it=byK(p.k);return it?{it:it,why:p.why}:null}).filter(Boolean);if(ps.length>1)res={title:r.title,vibe:r.vibe,tip:r.tip,ps:ps}}catch(e){res=null}}
if(!res){var lo=localOutfit(txt,sd);res={title:txt?"Outfit for “"+txt+"”":"Surprise outfit",vibe:sur?"A surprise mix from your finds.":sm?"Couldn’t reach the AI, so I mixed this from your finds.":"Mixed from your finds. Open this page in Claude for the full AI stylist.",tip:"",ps:lo.map(function(i){return{it:i,why:i.c||i.g}})}}
showOutfit(res)}
function styleFrom(k){var it=byK(k);if(!it)return;goTab("Stylist");$("#sti").value="Outfit built around: "+cur(it).n.slice(0,60);styleMe($("#sti").value,{k:k})}
function showOutfitOld(o){LAST.pieces=o.ps.map(function(p){return p.it});var tot=0;o.ps.forEach(function(p){var r=range(p.it);if(r)tot+=r[0]});
$("#sto").innerHTML='<div class="ob"><h3>'+esc(o.title||"Your outfit")+"</h3><p>"+esc(o.vibe||"")+"</p>"+o.ps.map(function(p){var v=cur(p.it);return '<div class="oc"><img src="'+v.img+'" alt=""><div class="ot"><b>'+esc(v.n)+"</b>"+(v.p?"<span>"+money(v.p)+"</span>":"")+"<em>"+esc(p.why||"")+'</em></div><a class="cta" href="'+esc(p.it.u)+'" target="_blank" rel="noopener sponsored">Shop</a></div>'}).join("")+(tot?'<p class="mt" style="margin:10px 0 0">From ₱'+Math.round(tot).toLocaleString()+" total</p>":"")+(o.tip?'<p style="margin:4px 0 0">'+esc(o.tip)+"</p>":"")+'<div class="fa2"><button class="cta big" data-oc="1"><i class="fa-solid fa-object-group"></i> Add to collage</button><button class="cta big alt" data-sg="1"><i class="fa-solid fa-dice"></i> Another</button></div></div>';
if(G3){gsap.from("#sto .oc",{rotationY:-90,opacity:0,transformOrigin:"left center",duration:.6,stagger:.12,ease:"back.out(1.2)",clearProps:"all"});gsap.from("#sto .ob h3,#sto .ob>p",{y:12,opacity:0,duration:.4,stagger:.08})}}
function toCollage(){LAST.pieces.forEach(function(it){var v=cur(it);addL(v.img,v.n,{k:it.k,c:v.cn})});goTab("Collage");toast("Outfit added to your collage")}
// intro
if(G3){gsap.from(".top",{y:-50,opacity:0,duration:.6,ease:"power3.out",clearProps:"all"});gsap.from(".nav",{y:80,duration:.6,ease:"power3.out",delay:.1,clearProps:"all"})}
rel();animGrid("grid");
var CMS="new",CUR=null,LK={},MYL=[],LT=null,LASTTAP=0,HDONE=false,SHARE_URL="https://claude.ai/artifact/RWtPP6FXdT9fFimhyJDbhK";
try{MYL=JSON.parse(localStorage.getItem("ff-likes")||"[]")}catch(e){}
function clkBtn(id){var on=MYL.indexOf(id)>-1;return '<button class="clk'+(on?" on":"")+'" data-cl="'+esc(id)+'" aria-pressed="'+on+'" aria-label="Like"><i class="fa-'+(on?"solid":"regular")+' fa-heart"></i> '+(LK[id]||0)+"</button>"}
function likeBar(id){var on=MYL.indexOf(id)>-1;return '<button class="pill'+(on?" on":"")+'" data-cl="'+esc(id)+'" style="height:40px"><i class="fa-'+(on?"solid":"regular")+' fa-heart" style="color:#ff3b5c"></i> '+(LK[id]||0)+'</button><button class="pill" data-csh="'+esc(id)+'" style="height:40px"><i class="fa-solid fa-share-nodes"></i> Share</button><button class="pill" data-lbo="1" style="height:40px" aria-label="Full view"><i class="fa-solid fa-expand"></i></button><span class="bkt s" style="align-self:center">Double-tap to like</span>'}
function updSheet(){var b=$("#lkbar");if(b&&CUR&&S.sh==="cd")b.innerHTML=likeBar(CUR)}
function setSort(v){CMS=v;document.querySelectorAll("#cms .pill").forEach(function(p){p.classList.toggle("on",p.dataset.csort===v)});renderCm()}
function saveLikes(){try{localStorage.setItem("ff-likes",JSON.stringify(MYL.slice(-300)))}catch(e){}if(DB&&MYID){DB.doc("likes/"+MYID).set({ids:MYL.slice(-300),ts:Date.now()}).catch(function(){toast("Like saved on this phone. Syncing needs access to this page.")})}}
function toggleLike(id,force){var i=MYL.indexOf(id);if(force&&i>-1)return;if(i>-1){MYL.splice(i,1);LK[id]=Math.max(0,(LK[id]||0)-1)}else{MYL.push(id);LK[id]=(LK[id]||0)+1}clearTimeout(LT);LT=setTimeout(saveLikes,600);renderCm();updSheet();if(G3)gsap.fromTo('[data-cl="'+CSS.escape(id)+'"] i',{scale:.3},{scale:1,duration:.6,ease:"elastic.out(1.1,.4)"})}
function burst(x,y){var h=document.createElement("i");h.className="fa-solid fa-heart bigh";h.style.left=x-40+"px";h.style.top=y-40+"px";document.body.appendChild(h);if(!G3){setTimeout(function(){h.remove()},600);return}gsap.timeline({onComplete:function(){h.remove()}}).fromTo(h,{scale:0,rotation:gsap.utils.random(-20,20)},{scale:1.3,duration:.3,ease:"back.out(2)"}).to(h,{y:-60,opacity:0,scale:1.6,duration:.45,ease:"power1.in"},"+=.1")}
document.addEventListener("pointerup",function(e){if(!e.target||e.target.id!=="cmb"||!CUR)return;var n=Date.now();if(n-LASTTAP<320){LASTTAP=0;toggleLike(CUR,true);burst(e.clientX,e.clientY)}else LASTTAP=n});
async function shareCm(id){var q=CM.filter(function(x){return x.id===id})[0];if(!q)return;var url=SHARE_URL+(/^[A-Za-z0-9-]+$/.test(id)?"#c-"+id:"");try{if(navigator.share){await navigator.share({title:q.cap||"Outfit look",text:"Check out this outfit on my favorite finds"+(q.cap?": "+q.cap:""),url:url});return}}catch(e){if(e&&e.name==="AbortError")return}try{await navigator.clipboard.writeText(url);toast("Link copied")}catch(e){toast(url)}}
function openHash(){if(HDONE)return;var m=/^#c-([A-Za-z0-9-]+)$/.exec(location.hash||"");if(!m)return;var id=m[1];if(!CM.some(function(x){return x.id===id}))return;HDONE=true;goTab("Community");openCm(id)}
window.addEventListener("hashchange",function(){HDONE=false;openHash()});
// ===== v3.2: aesthetics research, full-view photos, stylist swap =====
var AEST=`PH|Genggeng|Local streetwear, oversized fits, bold urban styling|st
PH|Bebot|Bold Pinay femininity, glam makeup, fitted outfits|gl
PH|Japayuki|A Filipino slang fashion label associated with flashy Japanese-influenced glam|gl
PH|Kikay|Feminine, playful, accessories, makeup and cute outfits|sw
PH|Jejemon|Colorful, expressive, graphic-heavy street fashion|st
PH|Conyo|Preppy, polished, branded casual outfits|pp
PH|Sosyal|Refined, polished, upscale-looking fashion|mn
PH|Alta|Traditional upper-class-inspired dressing|tr
PH|Baddie Pinay|Bodycon-inspired fashion, glam details and statement accessories|gl
PH|Manila Streetwear|Local urban streetwear|st
PH|Amekaji|American casual-inspired Japanese vintage styling|vt
PH|Ukay Vintage|Thrifted vintage-inspired fashion|vt
JP|Gyaru|Glamorous, tanned or heavily made-up fashion|gl
JP|Hime Gyaru|Princess-like, extravagant feminine glam|gl+sw
JP|Hime Kei|Princess-inspired clothing, lace and ribbons|sw
JP|Harajuku|Experimental, colorful, eclectic fashion|y2+sw
JP|Decora Kei|Colorful accessories layered together|sw
JP|Jirai Kei|Dark feminine, black and pink, bows and lace|dk
JP|Ryousangata|Sweet, coordinated idol-inspired fashion|sw
JP|Lolita|Victorian and Rococo-inspired dresses|sw
JP|Gothic Lolita|Dark Victorian-inspired fashion|dk
JP|Sweet Lolita|Pastel, cute and princess-like|sw
JP|Mori Kei|Nature-inspired, earthy layers|nt
JP|Fairy Kei|Pastel 80s-inspired cute fashion|sw
JP|Visual Kei|Dramatic fashion influenced by Japanese rock|dk
JP|Yume Kawaii|Dreamy pastel fantasy fashion|sw
JP|Amekaji|American casual vintage|vt
JP|Ura-Hara|Tokyo underground streetwear|st
JP|Kogal|Japanese school-inspired youth fashion|pp
JP|Shibuya Casual|Trendy Tokyo everyday fashion|st
KR|Ulzzang|Polished, trendy Korean-inspired appearance and outfits|wk
KR|Korean Minimalist|Simple, clean silhouettes and neutral colors|mn
KR|Cheongsun|Soft, innocent, feminine styling|sw
KR|Girl Crush|Confident, edgy, bold feminine fashion|gl+dk
KR|K-Fashion|Modern Korean everyday fashion|mn
KR|Korean Preppy|Cardigans, pleated skirts, loafers|pp
KR|Seoul Streetwear|Oversized, trendy urban outfits|st
KR|Korean Office Look|Tailored, sophisticated workwear|wk
KR|Balletcore|Ballet-inspired feminine styling|sw
KR|Soft Girl|Pastels, cute details and soft silhouettes|sw
KR|Acubi|Minimalist basics mixed with edgy Y2K elements|y2+mn
KR|Sporty Chic|Athletic pieces styled fashionably|sp
KR|Campus Look|Relaxed university-inspired outfits|pp
KR|Newtro|Modern fashion inspired by retro Korean trends|vt
US|Old Money|Timeless, understated luxury|mn
US|Quiet Luxury|Minimalist, high-quality-looking clothing|mn
US|Clean Girl|Simple, polished, minimal styling|mn
US|Coquette|Bows, lace, delicate feminine details|sw
US|Mob Wife|Dramatic glam, animal prints, statement coats|gl
US|Baddie|Confident, glam, fitted street fashion|gl
US|Y2K|Late 90s and early 2000s fashion|y2
US|Indie Sleaze|Messy, vintage-inspired party fashion|vt
US|VSCO Girl|Relaxed beach-inspired casual|bc
US|Preppy|Polished collegiate fashion|pp
US|Dark Academia|Vintage academic-inspired clothing|pp+vt
US|Light Academia|Soft, neutral academic styling|pp+mn
US|Cottagecore|Romantic countryside-inspired clothing|nt
US|Grandmacore|Vintage, cozy, old-fashioned clothing|nt
US|Balletcore|Ballet-inspired fashion|sw
US|Office Siren|90s and 2000s corporate-inspired fashion|wk
US|Western / Cowgirl|Cowboy boots, denim and western details|vt
US|Gorpcore|Outdoor-inspired functional clothing|sp
US|Streetwear|Sneakers, oversized fits and graphic clothing|st
US|Blokecore|Football jerseys and casual sportswear|sp
BR|Brazilian Funk|Bold, dance-inspired street fashion|gl+st
BR|Brazilian Streetwear|Urban, oversized and sporty outfits|st
BR|Brazilian Summer|Bright colors, lightweight clothing|bc
BR|Praia Chic|Sophisticated beach-inspired outfits|bc
BR|Brazilian Beachwear|Beachwear-inspired fashion|bc
BR|Rio Girl|Relaxed, colorful, tropical styling|bc
BR|Carnaval Glam|Sparkling, extravagant festive fashion|gl
BR|Brazilian Baddie|Glamorous, confident, statement outfits|gl
BR|Tropical Chic|Tropical prints and sophisticated silhouettes|bc
BR|Fitness Fashion|Sporty outfits styled for everyday wear|sp
FR|French Girl|Effortless, understated styling|mn
FR|Parisian Chic|Tailored, elegant everyday fashion|wk
FR|French Minimalist|Simple silhouettes and neutral palettes|mn
FR|French Coquette|Romantic, feminine details|sw
FR|Parisian Vintage|Vintage-inspired sophisticated looks|vt+wk
FR|French Riviera|Summer dresses, linen and coastal styling|bc
FR|Balletcore|Delicate, ballet-inspired fashion|sw
FR|Bourgeois Chic|Traditional upper-class-inspired dressing|wk
IT|Italian Chic|Sophisticated, polished outfits|wk
IT|La Dolce Vita|Romantic Italian holiday-inspired fashion|bc
IT|Italian Old Money|Tailored, heritage-inspired luxury|mn
IT|Mob Wife|Dramatic, glamorous styling|gl
IT|Mediterranean Chic|Linen, earthy colors and relaxed elegance|bc
IT|Milan Street Style|Fashion-forward, tailored outfits|wk+st
IT|Sicilian Style|Bold prints, Mediterranean influences|bc
UK|British Preppy|Collegiate and polished outfits|pp
UK|Sloane Ranger|Traditional British upper-class style|pp
UK|Blokecore|Football shirts and sporty outfits|sp
UK|London Streetwear|Urban, edgy street fashion|st
UK|Punk|Rebellious, statement-driven fashion|dk
UK|Mod|1960s-inspired tailored fashion|vt
UK|Britpop|90s British music-inspired casual fashion|vt
UK|Dark Academia|Vintage academic clothing|pp+vt
UK|British Country|Heritage coats, boots and countryside style|nt
CN|Vibe|Modern Chinese streetwear, varsity and layered outfits|st
CN|Guochao|Modern fashion incorporating Chinese cultural references|tr
CN|Hanfu|Traditional Chinese clothing|tr
CN|New Chinese Style|Traditional Chinese elements mixed with modern fashion|tr
CN|Chinese Streetwear|Trend-driven urban fashion|st
CN|C-Beauty Fashion|Polished, feminine Chinese-inspired styling|sw
CN|Chinese Preppy|Refined collegiate fashion|pp
CN|Cyber Y2K|Futuristic, metallic and tech-inspired looks|y2
SC|Scandi Minimalism|Clean lines, neutral palettes and functional basics|mn
SC|Scandi Chic|Relaxed, understated Nordic polish|mn
SC|Copenhagen Street Style|Casual, layered street looks from the Danish capital|st
SC|Nordic Casual|Easygoing, practical everyday basics|mn
SC|Scandinavian Preppy|Polished collegiate pieces with a Nordic feel|pp
IN|Indo-Western|Indian and Western pieces mixed together|tr
IN|Bollywood Glam|Film-inspired glam with embellishment and drama|gl
IN|Desi Chic|Everyday South Asian-inspired styling with a modern twist|tr
IN|Modern Ethnic|Traditional Indian silhouettes updated for today|tr
IN|Boho Indian|Earthy, free-spirited looks with Indian prints and textiles|nt
IN|Sabyasachi-inspired|Rich, ornate traditional luxury inspired by the designer Sabyasachi|tr
TH|Thai Streetwear|Urban, trend-driven street fashion|st
TH|Bangkok Chic|Polished, trendy city fashion|wk
TH|Y2K Thai Fashion|Thai takes on early-2000s fashion|y2
TH|Thai Minimalist|Clean, simple, neutral styling|mn
MX|Vaquera|Cowgirl-inspired western looks|vt
MX|Mexican Western|Western wear with Mexican influence|vt
MX|Chicana-inspired|Fashion inspired by Chicana culture and style|st
MX|Boho Mexicana|Embroidered, earthy boho with Mexican touches|nt
MX|Colorful Folk Fashion|Bright, embroidered folk-inspired clothing|nt+tr
AU|Coastal Grandmother|Relaxed, neutral, breezy linen styling|bc+mn
AU|Coastal Chic|Light, breezy, beach-town styling|bc
AU|Australian Streetwear|Casual street fashion with an easygoing feel|st
AU|Surfcore|Surf-inspired casual and sporty beach style|sp+bc
AU|Relaxed Luxury|Easygoing pieces with a polished, quality feel|mn
NG|Ankara Fashion|Bold, colorful wax-print clothing|tr
NG|Afrofuturism|Futuristic styling blending African culture and sci-fi|y2
NG|Afro-Chic|Modern styling with African prints and cuts|tr
NG|Nigerian Glam|Bold, statement-making occasion fashion|gl
NG|Contemporary African Fashion|Modern designs rooted in African fabrics and culture|tr
WW|Boho Chic|Free-spirited, earthy|nt`;
var CT={PH:["🇵🇭","Philippines"],JP:["🇯🇵","Japan"],KR:["🇰🇷","South Korea"],US:["🇺🇸","United States"],BR:["🇧🇷","Brazil"],FR:["🇫🇷","France"],IT:["🇮🇹","Italy"],UK:["🇬🇧","United Kingdom"],CN:["🇨🇳","China"],SC:["🇸🇪","Scandinavia"],IN:["🇮🇳","India"],TH:["🇹🇭","Thailand"],MX:["🇲🇽","Mexico"],AU:["🇦🇺","Australia"],NG:["🇳🇬","Nigeria"],WW:["🌍","International"]};
var FAM={sw:"pink,bow,lace,ruffle,coquette,kawaii,cute,sweet,girly,ballet,tiered,floral,cream",dk:"black,lace,corset,bow,ruffle,pink,leather,platform,dark,burgundy,sheer,wig",gl:"sequin,satin,slit,fitted,sparkle,party,evening,strapless,backless,rhinestone,black,gold,mini,gown",st:"oversized,baggy,wide,jeans,denim,streetwear,sneakers,graphic,tee,washed",mn:"minimalist,solid,basic,elegant,white,cream,beige,black,neutral,knit,grey",pp:"plaid,pleated,collar,school,knit,cardigan,polo,skirt,sweater,shirt",y2:"y2k,baby tee,butterfly,rhinestone,pink,kitty,mini,cropped,denim,rave",tr:"filipiniana,filipino,embroidered,butterfly,elegant,patchwork,lace,floral,sleeve",bc:"summer,halter,floral,vacation,maxi,dress,spaghetti,sleeveless,light,beach",nt:"floral,puff,knit,cardigan,vintage,lace,tiered,maxi,cream,embroidered",sp:"sport,sneakers,trainers,casual,tank,loose,unisex,watch,wide",vt:"vintage,retro,leather,denim,plaid,belt,leopard,washed,faded",wk:"elegant,black,coat,jacket,blouse,pleated,collar,fitted,button,knit,modern"};
var CW={japan:"JP",japanese:"JP",korea:"KR",korean:"KR",filipino:"PH",filipina:"PH",philippines:"PH",pinay:"PH",american:"US",america:"US",usa:"US",brazil:"BR",brazilian:"BR",france:"FR",french:"FR",parisian:"FR",paris:"FR",italy:"IT",italian:"IT",british:"UK",england:"UK",london:"UK",china:"CN",chinese:"CN",scandinavian:"SC",scandinavia:"SC",nordic:"SC",india:"IN",indian:"IN",thai:"TH",thailand:"TH",mexico:"MX",mexican:"MX",australia:"AU",australian:"AU",nigeria:"NG",nigerian:"NG"};
var GEN=/\b(fashion|style|styles|aesthetic|aesthetics|outfit|outfits|clothes|clothing|wear|look|looks)\b/g;
var PAR={"hime gyaru":"Gyaru","gothic lolita":"Lolita","sweet lolita":"Lolita","genggeng":"Pinay Streetwear"},NOTE={"amekaji":"A Japanese interpretation of American casual fashion.","old money":"Associated with Anglo-American heritage."};
var AES=AEST.trim().split("\n").map(function(l){var p=l.trim().split("|");return{c:p[0],n:p[1],d:p[2],f:p[3],k:nrm(p[1])}});
function famKw(f){var l=[];f.split("+").forEach(function(x){(FAM[x]||"").split(",").forEach(function(w){if(w&&l.indexOf(w)<0)l.push(w)})});return l}
var AU=[],seenA={};AES.forEach(function(a){if(seenA[a.k])return;seenA[a.k]=1;a.kw=EXP[a.k]||famKw(a.f);AU.push(a)});AU.sort(function(a,b){return b.k.length-a.k.length});
var CU={};Object.keys(CT).forEach(function(c){var n={};AES.filter(function(a){return a.c===c}).forEach(function(a){famKw(a.f).forEach(function(w){n[w]=(n[w]||0)+1})});CU[c]=Object.keys(n).sort(function(x,y){return n[y]-n[x]}).slice(0,12)});
var _parse=parse;parse=function(q){var s=" "+nrm(q).replace(/\s+/g," ").trim()+" ",g=[];
AU.forEach(function(a){if(s.indexOf(" "+a.k+" ")>-1){g.push({l:a.kw.concat(a.k)});s=s.replace(" "+a.k+" "," ")}});
s=s.replace(GEN," ");s.trim().split(" ").filter(Boolean).forEach(function(w){if(CW[w]&&!EXP[w]){g.push({l:CU[CW[w]].concat(w)});s=s.replace(" "+w+" "," ")}});
var r=s.replace(/\s+/g," ").trim();return g.concat(r?_parse(r):(g.length?[]:_parse(q)))};
function aesFind(q){var t=nrm(q).replace(/\s+/g," ").trim();if(t.length<2)return null;var tw=t.replace(GEN," ").replace(/\s+/g," ").trim().split(" ").filter(Boolean);
if(tw.length&&tw.every(function(w){return CW[w]})&&!AU.some(function(a){return a.k===t}))return{c:CW[tw[0]]};
var s=" "+t+" ",h=AU.filter(function(a){return t===a.k||s.indexOf(" "+a.k+" ")>-1})[0]||(t.length>=4?AU.filter(function(a){return a.k.indexOf(t)===0})[0]:null);return h?{a:h}:null}
function achip(x){return '<button class="pill" data-q="'+esc(x.k)+'">'+esc(x.n)+"</button>"}
var LASTAES="";
function aesCard(){var el=$("#aes");if(!el)return;var f=S.q?aesFind(S.q):null;if(!f){el.hidden=true;LASTAES="";return}var h,key;
if(f.a){var a=f.a;key=a.k;var c=CT[a.c],all=AES.filter(function(x){return x.k===a.k}),same=AES.filter(function(x){return x.c===a.c&&x.k!==a.k}).slice(0,10),also=all.filter(function(x){return x.c!==a.c}).map(function(x){return CT[x.c][1]}),par=PAR[a.k],nt=NOTE[a.k];
h='<div class="aesc"><div class="aesh"><span class="fl">'+c[0]+"</span><div><b>"+esc(a.n)+"</b><small>"+esc(c[1])+(par?" · part of "+esc(par):"")+"</small></div></div><p>"+esc(a.d)+"</p>"+(nt?'<p class="aesn">'+esc(nt)+"</p>":"")+(also.length?'<p class="aesn">Also seen in: '+esc(also.join(", "))+"</p>":"")+'<div class="sh2" style="margin:10px 0 6px">More from '+esc(c[1])+'</div><div class="wrap">'+same.map(achip).join("")+"</div></div>"}
else{key=f.c;var c2=CT[f.c];h='<div class="aesc"><div class="aesh"><span class="fl">'+c2[0]+"</span><div><b>"+esc(c2[1])+"</b><small>Fashion aesthetics</small></div></div><p>Tap a style to explore it.</p><div class=\"wrap\" style=\"margin-top:8px\">"+AES.filter(function(x){return x.c===f.c}).map(achip).join("")+"</div></div>"}
el.innerHTML=h;el.hidden=false;if(G3&&LASTAES!==key)gsap.from("#aes .aesc",{y:14,opacity:0,duration:.4,clearProps:"all"});LASTAES=key}
var _sug=sug;sug=function(){_sug();var v=nrm($("#q").value).trim();if(v.length<2)return;var m=AU.filter(function(a){return a.k.indexOf(v)>-1}).slice(0,6);if(!m.length)return;$("#sug").insertAdjacentHTML("beforeend",'<div class="sh" style="margin-top:8px">Aesthetics</div>'+m.map(function(a){return '<button class="sr2" data-q="'+esc(a.k)+'"><span>'+CT[a.c][0]+" "+esc(a.n)+" <small>"+esc(CT[a.c][1])+"</small></span></button>"}).join(""));$("#sug").hidden=false};
$("#qp").insertAdjacentHTML("beforeend",[["Gyaru","gyaru"],["Jirai Kei","jirai kei"],["Coquette","coquette"],["Old Money","old money"],["Genggeng","genggeng"],["Kikay","kikay"],["Cottagecore","cottagecore"],["Dark Academia","dark academia"]].map(function(c){return qchip([c[0],c[1],"fa-wand-magic-sparkles"])}).join(""));
if(window.DROPS&&DROPS.length)$("#qp").insertAdjacentHTML("afterbegin",qchip(["New in","new arrivals","fa-fire"]));
// full-view photos
function openLb(src){var lb=$("#lb");lb.classList.remove("z");lb.querySelector("img").src=src;lb.hidden=false;if(G3){gsap.fromTo(lb,{opacity:0},{opacity:1,duration:.25,clearProps:"opacity"});gsap.fromTo("#lb img",{scale:.9},{scale:1,duration:.35,ease:"power3.out",clearProps:"transform"})}}
$("#lb").addEventListener("click",function(e){if(e.target.closest(".lbx")||e.target===this){this.hidden=true;return}if(e.target.tagName==="IMG")this.classList.toggle("z")});
document.addEventListener("keydown",function(e){if(e.key==="Escape")$("#lb").hidden=true});
document.addEventListener("click",function(e){var im=e.target;if(im&&im.tagName==="IMG"&&im.classList.contains("big")&&im.closest(".sp")&&im.id!=="cmb")openLb(im.currentSrc||im.src)});
// stylist: prices + change a piece
var OUT=null;
function showOutfit(o,idx){OUT=o;LAST.pieces=o.ps.map(function(p){return p.it});var tot=0,np=0;o.ps.forEach(function(p){var r=range(p.it);if(r){tot+=r[0];np++}});
$("#sto").innerHTML='<div class="ob"><h3>'+esc(o.title||"Your outfit")+"</h3><p>"+esc(o.vibe||"")+"</p>"+o.ps.map(function(p,i){var v=cur(p.it);return '<div class="oc" data-i="'+i+'"><img src="'+v.img+'" alt=""><div class="ot"><b>'+esc(v.n)+"</b><span>"+(v.p?money(v.p):'<i style="font-style:normal;color:var(--mute);font-weight:600">Price on shop</i>')+"</span><em>"+esc(p.why||"")+'</em></div><div class="oa"><button class="pill" data-chg="'+i+'" aria-label="Change this piece"><i class="fa-solid fa-arrows-rotate"></i> Change</button><a class="cta" href="'+esc(p.it.u)+'" target="_blank" rel="noopener sponsored">Shop</a></div></div>'}).join("")+'<div class="tot"><span>'+(np&&np<o.ps.length?"Total (priced pieces)":"Total")+"</span><b>"+(tot?"₱"+Math.round(tot).toLocaleString():"See prices on shop")+"</b></div>"+(np&&np<o.ps.length?'<p class="bkt s" style="margin:4px 0 0">'+np+" of "+o.ps.length+" pieces have a listed price</p>":"")+(o.tip?'<p style="margin:6px 0 0">'+esc(o.tip)+"</p>":"")+'<div class="fa2"><button class="cta big" data-oc="1"><i class="fa-solid fa-object-group"></i> Add to collage</button><button class="cta big alt" data-sg="1"><i class="fa-solid fa-dice"></i> Another</button></div></div>';
if(!G3)return;if(idx==null){gsap.from("#sto .oc",{rotationY:-90,opacity:0,transformOrigin:"left center",duration:.6,stagger:.12,ease:"back.out(1.2)",clearProps:"all"});gsap.from("#sto .ob h3,#sto .ob>p",{y:12,opacity:0,duration:.4,stagger:.08})}else{gsap.from('#sto .oc[data-i="'+idx+'"]',{rotationX:-90,opacity:0,transformOrigin:"top center",duration:.5,ease:"back.out(1.4)",clearProps:"all"});gsap.fromTo("#sto .tot b",{scale:1.3},{scale:1,duration:.5,ease:"elastic.out(1,.5)",clearProps:"all"})}}
function changePiece(i){if(!OUT||!OUT.ps[i])return;var c0=OUT.ps[i].it,used=OUT.ps.map(function(p){return p.it.k}),g=LAST.txt?parse(LAST.txt):[];
var pool=items.filter(function(x){return okAud(x)&&used.indexOf(x.k)<0&&(c0.c?x.c===c0.c:x.g===c0.g)}).map(function(x){var n=0;g.forEach(function(y){n+=sc1(x,y)});return{x:x,s:n+Math.random()*1.5}}).sort(function(a,b){return b.s-a.s});
if(!pool.length){toast("No other options for this piece");return}var nx=pool[0].x;OUT.ps[i]={it:nx,why:nx.c||nx.g};showOutfit(OUT,i)}

// ===== v3.3: secret backup/restore + owner delete =====
function armDel(id,b){if(b.dataset.arm){delPost(id);return}b.dataset.arm="1";b.textContent="Delete?";setTimeout(function(){if(b.isConnected){delete b.dataset.arm;b.innerHTML='<i class="fa-regular fa-trash-can"></i>'}},3000)}
async function delPost(id){try{await DB.doc("community/"+id).delete();toast("Deleted")}catch(e){toast("Couldn’t delete")}}
function bkData(){var o={app:"favorite-finds",version:3,exportedAt:new Date().toISOString(),device:{}};["ff-fav","ff-friends","ff-hid","ff-likes","ff-rc"].forEach(function(k){try{var v=localStorage.getItem(k);if(v!=null)o.device[k]=v}catch(e){}});
try{var d=designOf();if(d&&d.l.length)o.currentCollage=enc(d)}catch(e){}
if(ADM){o.community=CM.map(function(x){return{id:x.id,uid:x.uid,cap:x.cap||"",code:x.code,ts:x.ts}});o.likeCounts=LK;o.banned=Object.keys(BAN)}return o}
function openSecret(){sheet('<h2 class="h" style="margin:0 0 6px;padding-top:6px"><i class="fa-solid fa-lock"></i> Secret tools</h2><p class="bkt">'+(ADM?"Owner mode: backups include the Community.":"Backs up what’s saved on this phone.")+'</p><button class="cta big" data-bk="exp" style="margin-top:10px"><i class="fa-solid fa-file-arrow-down"></i> Export backup file</button><button class="cta big alt" data-bk="cp" style="margin-top:8px"><i class="fa-regular fa-copy"></i> Copy backup text</button><button class="cta big alt" data-bk="page" style="margin-top:8px"><i class="fa-solid fa-code"></i> Export page file (HTML)</button><button class="cta big alt" data-bk="imp" style="margin-top:8px"><i class="fa-solid fa-file-import"></i> Restore from backup</button><input type="file" id="bkf" accept=".json,application/json" hidden><p class="bkt s" id="bkm" style="margin-top:8px"></p>',"sec")}
async function bkAct(a){var m=$("#bkm");try{
if(a==="exp"){var js=JSON.stringify(bkData(),null,1),r=await saveFile(new Blob([js],{type:"application/json"}),"favorite-finds-backup-"+new Date().toISOString().slice(0,10)+".json");m.textContent=r==="ok"?"Backup saved.":r==="no"?"Not saved.":"Couldn’t save from here. Use Copy backup text instead."}
else if(a==="cp"){await navigator.clipboard.writeText(JSON.stringify(bkData()));m.textContent="Backup text copied. Paste it into a note or file."}
else if(a==="page"){var t=await (await fetch(location.href)).text();var r2=await saveFile(new Blob([t],{type:"text/html"}),"favorite-finds-page.html");m.textContent=r2==="ok"?"Page file saved.":"Couldn’t save the page file from here."}
else if(a==="imp"){$("#bkf").click()}}catch(e){m.textContent=a==="page"?"Can’t read the page file from here. Ask Claude in chat for the latest copy.":"That didn’t work. Try Copy backup text."}}
document.addEventListener("change",async function(e){if(e.target.id!=="bkf"||!e.target.files[0])return;var m=$("#bkm");try{var o=JSON.parse(await e.target.files[0].text());if(o.app!=="favorite-finds")throw 0;Object.keys(o.device||{}).forEach(function(k){if(/^ff-/.test(k))try{localStorage.setItem(k,o.device[k])}catch(x){}});
var n=0;if(ADM&&DB&&Array.isArray(o.community)){for(var i=0;i<o.community.length;i++){var c=o.community[i];if(c&&c.id&&c.code&&dec(c.code)){await DB.doc("community/"+c.id).set({code:c.code,cap:String(c.cap||"").slice(0,40),uid:c.uid||c.id,ts:c.ts||Date.now()});n++}}}
m.textContent="Restored"+(n?" ("+n+" community looks)":"")+". Reloading…";setTimeout(function(){location.reload()},900)}catch(x){m.textContent="That file isn’t a Favorite Finds backup."}});
var STAP=0,STT=0;document.addEventListener("click",function(e){if(!(e.target.closest&&e.target.closest(".disc")))return;var n=Date.now();STAP=n-STT<1500?STAP+1:1;STT=n;if(STAP>=5){STAP=0;openSecret()}});

// ===== v3.1: Community (shared looks from other people) =====
var DB=null,USR=null,MYID=null,ADM=false,CM=[],BAN={},HID=[];try{HID=JSON.parse(localStorage.getItem("ff-hid")||"[]")}catch(e){}
var BLANK=IMGP("images/looks/b461817788.gif");
function CMBOX(){return '<p class="mt">Share to Community</p><div class="mm"><input id="ccap" maxlength="40" placeholder="Name your look (optional)" aria-label="Look name"><button class="pill on" data-cpost="1">Post</button></div><p class="mt s" id="cmsg" style="margin-top:6px">Only shop pieces are shared, never uploaded photos.</p>'}
function cmList(){var r=CM.filter(function(q){return!BAN[q.uid]&&HID.indexOf(q.id)<0&&dec(q.code)});return CMS==="top"?r.slice().sort(function(a,b){return(LK[b.id]||0)-(LK[a.id]||0)||b.ts-a.ts}):r}
function renderCm(){var L=cmList(),g=$("#cgrid");if(!g)return;g.innerHTML=L.map(function(q){var d=dec(q.code);return '<div class="cmc">'+clkBtn(q.id)+(ADM?'<button class="cdx" data-cdx="'+esc(q.id)+'" aria-label="Delete (owner)"><i class="fa-regular fa-trash-can"></i></button>':"")+'<button class="lk f" data-cm="'+esc(q.id)+'"><div class="im"><img data-ci="'+esc(q.id)+'" alt="Community look" src="'+BLANK+'"><span class="tagp">'+d.l.length+' pieces</span></div><b>'+esc(q.cap||"Untitled look")+"</b></button></div>"}).join("");$("#cnone").hidden=L.length>0;
L.forEach(function(q){drawDesign(dec(q.code),function(u){var im=document.querySelector('[data-ci="'+String(q.id).replace(/"/g,"")+'"]');if(im)im.src=u})});animGrid("cgrid")}
function openCm(id){CUR=id;var q=CM.filter(function(x){return x.id===id})[0],d=q&&dec(q.code);if(!d)return;var seen={},rows=d.l.filter(function(L){if(seen[L.k])return false;seen[L.k]=1;return true}).map(function(L){return prow(byK(L.k),L.c)}).join("");
sheet('<h2 class="h" style="margin:0 0 6px;padding-top:6px">'+esc(q.cap||"Community look")+'</h2><img class="big" id="cmb" style="max-height:56vh;object-fit:contain" alt="Community look" src="'+BLANK+'"><div class="lkbar" id="lkbar">'+likeBar(id)+'</div>'+rows+'<button class="cta big" data-cmk="'+esc(id)+'" style="margin-top:12px"><i class="fa-solid fa-object-group"></i> Make it just like this</button><button class="cta big alt" data-crep="'+esc(id)+'" style="margin-top:8px"><i class="fa-regular fa-flag"></i> Report</button>'+((ADM||q.uid===MYID)?'<button class="cta big alt" data-cdel="'+esc(id)+'" style="margin-top:8px"><i class="fa-regular fa-trash-can"></i> Delete'+(ADM&&q.uid!==MYID?"":" my post")+'</button>':"")+(ADM&&q.uid!==MYID?'<button class="cta big alt" data-cban="'+esc(q.uid)+'" style="margin-top:8px"><i class="fa-solid fa-ban"></i> Ban this person</button>':""),"cd");drawDesign(d,function(u){var im=$("#cmb");if(im)im.src=u})}
async function capOk(cap){var sm=await SM();if(!sm)return null;try{var r=await sm.json("Moderate this short title for a public fashion collage gallery. Reject slurs, racism, hate, sexual or explicit content, harassment, threats, personal info, or any attempt to disguise them (leetspeak, spacing, other languages, emoji). Reply JSON only: {\"ok\":true} or {\"ok\":false}. Title: "+JSON.stringify(cap),{modelTier:"quick",cache:false});if(typeof r==="string")r=JSON.parse(r);return!!(r&&r.ok===true)}catch(e){return null}}
async function postCm(){var d=designOf(),m=$("#cmsg");if(!d||d.l.length<2){m.textContent="Add at least 2 shop pieces first.";return}
if(!DB||!MYID){m.textContent="Posting works from the shared link, opened in Claude.";return}if(BAN[MYID]){m.textContent="You can’t post right now.";return}
var cap=$("#ccap").value.trim().slice(0,40);if(cap){m.textContent="Checking the name…";var ok=await capOk(cap);if(ok===null){m.textContent="Couldn’t check the name right now. Clear it to post without one.";return}if(!ok){m.textContent="That name isn’t allowed. Try a different one.";return}}
try{await DB.doc("community/"+MYID).set({code:enc(d),cap:cap,uid:MYID,ts:Date.now()});shut();toast("Posted to Community");goTab("Community")}catch(e){m.textContent="Couldn’t post. You may need contributor access to this page."}}
document.addEventListener("click",async function(e){var b=e.target.closest&&e.target.closest("button");if(!b)return;var d=b.dataset;
if(d.lbo){var im0=$("#cmb");if(im0)openLb(im0.src)}else if(d.cdx)armDel(d.cdx,b);else if(d.bk)bkAct(d.bk);else if(d.chg!=null)changePiece(+d.chg);else if(d.cl)toggleLike(d.cl);else if(d.csh)shareCm(d.csh);else if(d.csort)setSort(d.csort);else if(d.cm)openCm(d.cm);else if(d.cpost)postCm();
else if(d.cmk){var q=CM.filter(function(x){return x.id===d.cmk})[0];if(q)remix(dec(q.code))}
else if(d.crep){HID.push(d.crep);try{localStorage.setItem("ff-hid",JSON.stringify(HID.slice(-200)))}catch(x){}renderCm();shut();toast("Reported. It’s hidden for you and sent to the owner.");if(DB&&MYID){try{await DB.doc("reports/"+MYID).set({ids:HID.slice(-100),ts:Date.now()})}catch(x){}}}
else if(d.cdel||d.cban){try{if(d.cban)await DB.doc("banned/"+d.cban).set({ts:Date.now()});var t=d.cdel||d.cban;await DB.doc("community/"+t).delete();shut();toast(d.cban?"Person banned":"Deleted")}catch(x){toast("Couldn’t do that")}}},true);
(async function(){try{if(window.claude&&claude.use){DB=await claude.use("db");USR=await claude.use("user")}}catch(e){}
if(!DB||!USR){var n=$("#cnone");if(n)n.textContent="Community loads when you open the shared link in Claude.";return}
try{MYID=await USR.id();ADM=!!(await USR.canEdit())}catch(e){}
DB.collection("banned").onSnapshot(function(sn){BAN={};sn.docs.forEach(function(x){BAN[x.id]=1});renderCm()},function(){});
DB.collection("likes").limit(500).onSnapshot(function(sn){var c={},mine=null;sn.docs.forEach(function(x){var ids=(x.data()||{}).ids;if(!Array.isArray(ids))return;ids.forEach(function(i){c[i]=(c[i]||0)+1});if(x.id===MYID)mine=ids});LK=c;if(mine)MYL=mine.slice();renderCm();updSheet()},function(){});DB.collection("community").orderBy("ts","desc").limit(60).onSnapshot(function(sn){CM=sn.docs.map(function(x){return Object.assign({id:x.id},x.data())});renderCm();openHash()},function(){var n=$("#cnone");if(n)n.textContent="Couldn’t load the Community right now."})})();
