(function(){
var S,i,en=V.L==='en',$=function(x){return document.getElementById(x)};
var para=function(v){return '€'+v.toLocaleString(en?'en-GB':'tr-TR',{maximumFractionDigits:1})+'M'};
var yaz=function(k){return k==='k'?para(S.k):String(S[k])};
function goster(){
  var g=$('gos');
  if(!g.children.length)['k','t','c','m'].forEach(function(k){
    var d=document.createElement('div');d.dataset.k=k;d.innerHTML='<dt></dt><dd></dd><i></i>';d.firstChild.textContent=V.g[k];g.appendChild(d)});
  [].forEach.call(g.children,function(d){var k=d.dataset.k;d.children[1].textContent=yaz(k);
    d.children[2].style.setProperty('--d',Math.max(0,Math.min(100,k==='k'?S.k/60*100:S[k]))+'%')});
}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function dosya(c){$('kimden').textContent=c.who;var d=$('dosya');d.textContent='';d.appendChild(el('h2','',c.ti));d.appendChild(el('p','metin',c.tx));return d}
function ac(n,odak){
  i=n;var c=V.cards[n],d=dosya(c),s=el('div','secim');
  c.o.forEach(function(o){var b=el('button','',o.t);b.type='button';b.onclick=function(){karar(o)};s.appendChild(b)});
  d.appendChild(s);if(odak)s.firstChild.focus({preventScroll:true});
}
function karar(o){
  var d=$('dosya');d.querySelector('.secim').remove();
  var r=el('div','sonuc');r.appendChild(el('p','karar',o.t));r.appendChild(el('p','soz',o.s));
  var u=el('ul','etki');
  ['k','t','c','m','o'].forEach(function(k){var v=o.e[k];if(!v)return;
    if(k!=='o')S[k]=k==='k'?Math.round((S.k+v)*10)/10:Math.max(0,Math.min(100,S[k]+v));
    u.appendChild(el('li',v>0?'a':'e',V.g[k]+' '+(v>0?'+':'−')+(k==='k'?para(Math.abs(v)):Math.abs(v))))});
  r.appendChild(u);
  var b=el('button','ileri',V.sonraki);b.type='button';b.onclick=function(){i+1<V.cards.length?ac(i+1,true):son()};
  r.appendChild(b);d.appendChild(r);goster();b.focus({preventScroll:true});
}
function son(){
  var d=dosya(V.son),r=el('div','sonuc'),u=el('div','ikili'),a=el('a','ileri ios',V.elma),p=el('a','ileri play',V.indir),b=el('button','bastan',V.bastan);
  a.href=V.apple;p.href=V.play;a.setAttribute('data-simple-event','deneme_app_store');p.setAttribute('data-simple-event','deneme_google_play');b.type='button';b.onclick=basla;u.appendChild(a);u.appendChild(p);r.appendChild(u);r.appendChild(b);d.appendChild(r);
  (document.documentElement.className==='android'?p:a).focus({preventScroll:true});
}
function basla(e){S={k:29.1,t:55,c:56,m:45};goster();ac(0,!!e)}
basla();

// ekran listesi
var L=$('liste'),bs=[].slice.call(L.querySelectorAll('button'));
bs.forEach(function(b,n){b.onclick=function(){
  var dar=getComputedStyle($('ekran').parentNode).display==='none',acikti=b.getAttribute('aria-expanded')==='true';
  bs.forEach(function(x,m){var o=m===n&&!(dar&&acikti);x.setAttribute('aria-expanded',o);$('p'+m).hidden=!o});
  $('ekran').src=V.shots[n];$('ekran').alt=V.alts[n];
  if(dar&&!acikti){var y=b.getBoundingClientRect().top;if(y<0)window.scrollBy(0,y-12)}
}});
// diğer ekranları önceden indir (geniş ekranda)
if(matchMedia('(min-width:981px)').matches)addEventListener('load',function(){V.shots.forEach(function(s){new Image().src=s})});

// dil seçimi hatırlansın
[].forEach.call(document.querySelectorAll('[data-dil]'),function(a){a.addEventListener('click',function(){try{localStorage.setItem('dil',a.dataset.dil)}catch(e){}})});
})();
