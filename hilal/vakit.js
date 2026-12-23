(function(){var V=window.V;if(!V)return;var $=function(i){return document.getElementById(i)},p=function(n){return(n<10?"0":"")+n},hm=function(m){return p(Math.floor(m/60))+":"+p(m%60)};
function gun(t){return Math.floor((t-Date.parse(V.f+"T00:00:00+03:00"))/864e5)}var r0=Math.round((Date.parse(V.r)-Date.parse(V.f))/864e5);
function sure(s){var h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?h+" sa "+m+" dk":m?m+" dk "+p(s%60)+" sn":s+" sn"}
function ciz(){var t=Date.now(),g=gun(t),d=V.d[g];if(!d)return;var s=Math.floor((t-Date.parse(V.f+"T00:00:00+03:00"))/1e3)-g*86400,oruc=g>=r0&&g<r0+V.n,ift=d[4]*60,ims=d[0]*60,ad,hedef;
if(s<ims){ad=oruc?"Sahurun bitmesine":"İmsaka";hedef=ims}else if(s<ift){ad=oruc?"İftara":"Akşam ezanına";hedef=ift}else{var y=V.d[g+1];if(!y)return;ad=g+1>=r0&&g+1<r0+V.n?"Sahurun bitmesine":"İmsaka";hedef=86400+y[0]*60}
$("ad").textContent=ad;$("kalan").textContent=sure(hedef-s);var top=$("top");
if(!oruc)top.textContent=g<r0?"Ramazan\u2019a "+(r0-g)+" gün kaldı":"";else if(s<ims)top.textContent="Sahur vakti, imsak "+hm(d[0]);else if(s<ift)top.textContent="Top patladı mı? Henüz patlamadı, iftar "+hm(d[4]);else top.textContent="Top patladı, hayırlı iftarlar! İftar saati "+hm(d[4])+" idi";
for(var i=0;i<6;i++)$("v"+i).textContent=hm(d[i]);var tr=$("g"+(g-r0+1));if(tr&&oruc)tr.className="bugun"}ciz();setInterval(ciz,1000)})();