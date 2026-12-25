/* "Book" button on every price row: opens the Altegio calendar of that very service.
   <li data-s="CODE"> = one service; data-s="CODE:40,CODE:50,CODE:60" = by hair length (short, medium, long).
   Loaded before consent.js, so visitors from Google Ads still get the form of their campaign.
   Rows without data-s (add-ons, services that cannot be booked online alone) get no button. */
(function(){
var L=(document.documentElement.lang||'en').slice(0,2);
var T={en:['BOOK','Hair length','Short','Medium','Long'],es:['RESERVAR','Largo del cabello','Corto','Medio','Largo'],ru:['ЗАПИСАТЬСЯ','Длина волос','Короткие','Средние','Длинные'],de:['BUCHEN','Haarlänge','Kurz','Mittel','Lang'],fr:['RÉSERVER','Longueur','Courts','Mi-longs','Longs'],it:['PRENOTA','Lunghezza','Corti','Medi','Lunghi'],nl:['BOEKEN','Haarlengte','Kort','Halflang','Lang'],da:['BOOK','Hårlængde','Kort','Mellem','Langt'],no:['BESTILL','Hårlengde','Kort','Middels','Langt'],sv:['BOKA','Hårlängd','Kort','Mellan','Långt'],fi:['VARAA','Hiusten pituus','Lyhyet','Puolipitkät','Pitkät'],ro:['REZERVĂ','Lungimea părului','Scurt','Mediu','Lung'],uk:['ЗАПИСАТИСЯ','Довжина волосся','Короткі','Середні','Довгі'],pl:['ZAREZERWUJ','Długość włosów','Krótkie','Średnie','Długie']};
var t=T[L]||T.en;
var rows=document.querySelectorAll('.plist li[data-s]');
var main=document.querySelector('a[href*=".alteg.io"]');
if(!rows.length||!main)return;
var host=(main.getAttribute('href').match(/^https:\/\/n\d+\.alteg\.io/)||[])[0];
if(!host)return;
var st=document.createElement('style');
st.textContent='.plist li[data-s]{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 18px;align-items:center}'
+'.plist li[data-s]>span:first-child{grid-column:1;grid-row:1}'
+'.plist li[data-s]>span:nth-child(2){grid-column:1;grid-row:2;margin-top:3px;font-size:15px;color:#a9a59c;white-space:nowrap}'
+'.pbk{grid-column:2;grid-row:1/span 2;justify-self:end;min-width:'+(t[0].length>8?124:98)+'px;text-align:center;font:inherit;font-size:11px;line-height:1;letter-spacing:.14em;color:#d9d5cc;background:none;border:1px solid #4a4843;border-radius:0;padding:15px 10px;text-decoration:none;white-space:nowrap;cursor:pointer;transition:border-color .2s,background .2s,color .2s}'
+'.pbk:hover,.pbk[aria-expanded=true]{border-color:#f4f1ea;color:#f4f1ea}.pbk:focus-visible{outline:2px solid #f4f1ea;outline-offset:2px}'
+'.plen{grid-column:1/-1;margin-top:14px}.plen[hidden]{display:none}.plen p{margin:0 0 8px;font-size:13px;color:#a9a59c}'
+'.plen div{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.plen a{border:1px solid #4a4843;color:#f4f1ea;text-decoration:none;text-align:center;font-size:14px;line-height:1.35;padding:11px 4px}.plen a:hover{border-color:#f4f1ea}.plen a b{display:block;font-weight:300;color:#a9a59c;font-size:13px}'
+'@media(min-width:900px){.plist li[data-s]{grid-template-columns:minmax(0,1fr) auto auto}.plist li[data-s]>span:nth-child(2){grid-column:2;grid-row:1;margin:0;font-size:inherit;text-align:right}.pbk{grid-column:3;grid-row:1;margin:-8px 0;padding:12px 10px}}'
+'@media(prefers-reduced-motion:reduce){.pbk{transition:none}}';
document.head.appendChild(st);
function url(id){return host+'/company/723681/personal/select-time?o=s'+id}
rows.forEach(function(li,n){
var sp=li.children[0],pr=li.children[1];if(!sp||!pr)return;
var nm=(sp.firstChild&&sp.firstChild.textContent||'').trim();
var s=li.getAttribute('data-s').split(',');
if(s.length===1){
var a=document.createElement('a');a.className='pbk';a.href=url(s[0]);a.textContent=t[0];a.setAttribute('aria-label',t[0]+': '+nm);li.appendChild(a);return;
}
var b=document.createElement('button');b.type='button';b.className='pbk';b.textContent=t[0];b.setAttribute('aria-label',t[0]+': '+nm);b.setAttribute('aria-expanded','false');
var w=document.createElement('div');w.className='plen';w.id='plen'+n;w.hidden=true;b.setAttribute('aria-controls',w.id);
var p=document.createElement('p');p.textContent=t[1];w.appendChild(p);
var g=document.createElement('div');w.appendChild(g);
s.forEach(function(x,i){var v=x.split(':');var a=document.createElement('a');a.href=url(v[0]);a.textContent=t[2+i];
if(v[1]){var c=document.createElement('b');c.textContent=L==='en'?'€'+v[1]:v[1]+'\u00a0€';a.appendChild(c)}g.appendChild(a)});
b.onclick=function(){w.hidden=!w.hidden;b.setAttribute('aria-expanded',String(!w.hidden))};
li.appendChild(b);li.appendChild(w);
});
})();
