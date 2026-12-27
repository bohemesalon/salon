(function(){
var ID='G-HHYQCVRWEH',KEY='bh_consent',YEAR=31536e6;
var L=(document.documentElement.lang||'en').slice(0,2);
var T={
en:{t:'We use cookies to measure visits and the results of our advertising, and to show the Google map. They are set only if you accept.',g:'Google map',gd:'Shows the map and our Google rating on the site. Google may set its own cookies.',a:'Accept',r:'Reject',s:'Settings',h:'Cookie settings',an:'Analytics',and:'Google Analytics: how many people visit the site and which pages they open.',ad:'Advertising',add:'Lets Google Ads measure which adverts lead to bookings.',n:'Necessary',nd:'Only your choice on this banner is stored. Always on.',sv:'Save',m:'More information',lbl:'Cookies'},
es:{t:'Usamos cookies para medir las visitas y el resultado de nuestra publicidad, y para mostrar el mapa de Google. Solo se instalan si las aceptas.',g:'Mapa de Google',gd:'Muestra el mapa y nuestra valoración de Google en la web. Google puede instalar sus cookies.',a:'Aceptar',r:'Rechazar',s:'Configurar',h:'Configuración de cookies',an:'Analíticas',and:'Google Analytics: cuántas personas visitan la web y qué páginas abren.',ad:'Publicidad',add:'Permite a Google Ads medir qué anuncios generan reservas.',n:'Necesarias',nd:'Solo se guarda tu elección en este aviso. Siempre activas.',sv:'Guardar',m:'Más información',lbl:'Cookies'},
ru:{t:'Мы используем cookies, чтобы считать посещения и результат рекламы, и чтобы показывать карту Google. Они ставятся, только если вы согласны.',g:'Карта Google',gd:'Показывает карту и наш рейтинг в Google на сайте. Google может установить свои cookies.',a:'Принять',r:'Отклонить',s:'Настроить',h:'Настройки cookies',an:'Аналитика',and:'Google Analytics: сколько людей заходит на сайт и какие страницы открывает.',ad:'Реклама',add:'Позволяет Google Ads видеть, какие объявления приводят к записи.',n:'Необходимые',nd:'Хранится только ваш выбор в этом окне. Всегда включены.',sv:'Сохранить',m:'Подробнее',lbl:'Cookies'},
de:{t:'Wir verwenden Cookies, um Besuche und die Ergebnisse unserer Werbung zu messen und um die Google-Karte anzuzeigen. Sie werden nur gesetzt, wenn Sie zustimmen.',g:'Google-Karte',gd:'Zeigt die Karte und unsere Google-Bewertung auf der Website. Google kann eigene Cookies setzen.',a:'Akzeptieren',r:'Ablehnen',s:'Einstellungen',h:'Cookie-Einstellungen',an:'Analyse',and:'Google Analytics: wie viele Personen die Website besuchen und welche Seiten sie öffnen.',ad:'Werbung',add:'Damit kann Google Ads messen, welche Anzeigen zu Buchungen führen.',n:'Notwendig',nd:'Gespeichert wird nur Ihre Auswahl in diesem Hinweis. Immer aktiv.',sv:'Speichern',m:'Mehr Informationen',lbl:'Cookies'},
fr:{t:'Nous utilisons des cookies pour mesurer les visites et les résultats de notre publicité, et pour afficher la carte Google. Ils ne sont déposés que si vous acceptez.',g:'Carte Google',gd:'Affiche la carte et notre note Google sur le site. Google peut déposer ses propres cookies.',a:'Accepter',r:'Refuser',s:'Paramétrer',h:'Paramètres des cookies',an:'Statistiques',and:'Google Analytics : combien de personnes visitent le site et quelles pages elles ouvrent.',ad:'Publicité',add:'Permet à Google Ads de mesurer quelles annonces mènent à des réservations.',n:'Nécessaires',nd:'Seul votre choix dans cette fenêtre est enregistré. Toujours actifs.',sv:'Enregistrer',m:'En savoir plus',lbl:'Cookies'},
it:{t:'Usiamo i cookie per misurare le visite e i risultati della nostra pubblicità e per mostrare la mappa di Google. Vengono installati solo se accetti.',g:'Mappa di Google',gd:'Mostra la mappa e la nostra valutazione Google sul sito. Google può installare i propri cookie.',a:'Accetta',r:'Rifiuta',s:'Impostazioni',h:'Impostazioni dei cookie',an:'Statistiche',and:'Google Analytics: quante persone visitano il sito e quali pagine aprono.',ad:'Pubblicità',add:'Permette a Google Ads di misurare quali annunci portano a prenotazioni.',n:'Necessari',nd:'Viene salvata solo la tua scelta in questo avviso. Sempre attivi.',sv:'Salva',m:'Maggiori informazioni',lbl:'Cookie'},
uk:{t:'Ми використовуємо cookies, щоб рахувати відвідування та результат реклами, а також показувати карту Google. Вони встановлюються, лише якщо ви погодитеся.',g:'Карта Google',gd:'Показує карту та наш рейтинг Google на сайті. Google може встановити власні cookies.',a:'Прийняти',r:'Відхилити',s:'Налаштувати',h:'Налаштування cookies',an:'Аналітика',and:'Google Analytics: скільки людей відвідує сайт і які сторінки відкриває.',ad:'Реклама',add:'Дозволяє Google Ads бачити, які оголошення приводять до запису.',n:'Необхідні',nd:'Зберігається лише ваш вибір у цьому вікні. Завжди ввімкнені.',sv:'Зберегти',m:'Докладніше',lbl:'Cookies'},
ro:{t:'Folosim cookie-uri pentru a măsura vizitele și rezultatele reclamelor noastre și pentru a afișa harta Google. Se instalează doar dacă accepți.',g:'Harta Google',gd:'Afișează harta și nota noastră Google pe site. Google poate instala propriile cookie-uri.',a:'Accept',r:'Refuz',s:'Setări',h:'Setări cookies',an:'Statistici',and:'Google Analytics: câte persoane vizitează site-ul și ce pagini deschid.',ad:'Publicitate',add:'Permite Google Ads să măsoare ce reclame aduc programări.',n:'Necesare',nd:'Se salvează doar alegerea ta din acest mesaj. Mereu active.',sv:'Salvează',m:'Mai multe informații',lbl:'Cookies'},
nl:{t:'We gebruiken cookies om bezoeken en de resultaten van onze advertenties te meten en om de kaart van Google te tonen. Ze worden alleen geplaatst als je akkoord gaat.',g:'Kaart van Google',gd:'Toont de kaart en onze Google-score op de site. Google kan eigen cookies plaatsen.',a:'Accepteren',r:'Weigeren',s:'Instellingen',h:'Cookie-instellingen',an:'Statistieken',and:'Google Analytics: hoeveel mensen de site bezoeken en welke pagina’s ze openen.',ad:'Advertenties',add:'Hiermee kan Google Ads meten welke advertenties boekingen opleveren.',n:'Noodzakelijk',nd:'Alleen je keuze in deze melding wordt opgeslagen. Altijd actief.',sv:'Opslaan',m:'Meer informatie',lbl:'Cookies'},
no:{t:'Vi bruker informasjonskapsler (cookies) for å måle besøk og resultatene av annonsene våre, og for å vise kartet fra Google. De lagres bare hvis du godtar.',g:'Kart fra Google',gd:'Viser kartet og Google-vurderingen vår på nettstedet. Google kan lagre egne informasjonskapsler.',a:'Godta',r:'Avslå',s:'Innstillinger',h:'Innstillinger for informasjonskapsler',an:'Statistikk',and:'Google Analytics: hvor mange som besøker nettstedet, og hvilke sider de åpner.',ad:'Annonser',add:'Gjør at Google Ads kan måle hvilke annonser som gir bestillinger.',n:'Nødvendige',nd:'Bare valget ditt i denne meldingen lagres. Alltid aktive.',sv:'Lagre',m:'Mer informasjon',lbl:'Informasjonskapsler'},
sv:{t:'Vi använder cookies för att mäta besök och resultatet av våra annonser och för att visa kartan från Google. De lagras bara om du godkänner.',g:'Karta från Google',gd:'Visar kartan och vårt Google-betyg på sidan. Google kan lagra egna cookies.',a:'Godkänn',r:'Avböj',s:'Inställningar',h:'Cookie-inställningar',an:'Statistik',and:'Google Analytics: hur många som besöker sidan och vilka sidor de öppnar.',ad:'Annonser',add:'Gör att Google Ads kan mäta vilka annonser som ger bokningar.',n:'Nödvändiga',nd:'Bara ditt val i den här rutan sparas. Alltid aktiva.',sv:'Spara',m:'Mer information',lbl:'Cookies'},
da:{t:'Vi bruger cookies til at måle besøg og resultatet af vores annoncer og til at vise kortet fra Google. De gemmes kun, hvis du accepterer.',g:'Kort fra Google',gd:'Viser kortet og vores Google-bedømmelse på siden. Google kan gemme egne cookies.',a:'Accepter',r:'Afvis',s:'Indstillinger',h:'Cookieindstillinger',an:'Statistik',and:'Google Analytics: hvor mange der besøger siden, og hvilke sider de åbner.',ad:'Annoncer',add:'Gør det muligt for Google Ads at måle, hvilke annoncer der giver bookinger.',n:'Nødvendige',nd:'Kun dit valg i denne meddelelse gemmes. Altid aktive.',sv:'Gem',m:'Mere information',lbl:'Cookies'},
fi:{t:'Käytämme evästeitä kävijämäärien ja mainostemme tulosten mittaamiseen sekä Googlen kartan näyttämiseen. Ne tallennetaan vain, jos hyväksyt.',g:'Googlen kartta',gd:'Näyttää kartan ja Google-arviomme sivustolla. Google voi tallentaa omia evästeitään.',a:'Hyväksy',r:'Hylkää',s:'Asetukset',h:'Evästeasetukset',an:'Tilastot',and:'Google Analytics: kuinka moni käy sivustolla ja mitä sivuja avataan.',ad:'Mainonta',add:'Google Ads voi mitata, mitkä mainokset tuovat varauksia.',n:'Välttämättömät',nd:'Vain tässä ilmoituksessa tekemäsi valinta tallennetaan. Aina käytössä.',sv:'Tallenna',m:'Lisätietoja',lbl:'Evästeet'},
pl:{t:'Używamy plików cookie, aby mierzyć odwiedziny i wyniki naszych reklam oraz wyświetlać mapę Google. Zapisujemy je tylko za Twoją zgodą.',g:'Mapa Google',gd:'Pokazuje mapę i naszą ocenę w Google. Google może zapisać własne pliki cookie.',a:'Akceptuję',r:'Odrzucam',s:'Ustawienia',h:'Ustawienia cookies',an:'Statystyka',and:'Google Analytics: ile osób odwiedza stronę i które podstrony otwiera.',ad:'Reklama',add:'Pozwala Google Ads mierzyć, które reklamy prowadzą do rezerwacji.',n:'Niezbędne',nd:'Zapisujemy tylko Twój wybór w tym okienku. Zawsze aktywne.',sv:'Zapisz',m:'Więcej informacji',lbl:'Cookies'}
}[L]||null;
if(!T)return;
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments)}
window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
function read(){try{var c=JSON.parse(localStorage.getItem(KEY));if(c&&c.t&&Date.now()-c.t<YEAR)return c}catch(e){}return null}
function save(c){try{localStorage.setItem(KEY,JSON.stringify({a:c.a?1:0,m:c.m?1:0,t:Date.now()}))}catch(e){}}
function clearCookies(){document.cookie.split(';').forEach(function(p){var n=p.split('=')[0].trim();if(/^_(ga|gcl|gid|gat)/.test(n)){var h=location.hostname.split('.');for(var i=0;i<h.length-1;i++){document.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=.'+h.slice(i).join('.')}document.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'}})}
var MAPKEY='bh_map';
function mapOK(){try{return localStorage.getItem(MAPKEY)==='1'}catch(e){return false}}
function mapCss(){if(document.getElementById('gmap-css'))return;var st=document.createElement('style');st.id='gmap-css';st.textContent='.gmap{width:100%;max-width:1200px;margin:0 auto;height:170px;border:1px solid #4a4843;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:0 20px;box-sizing:border-box}'+'.gmap.on{padding:0;height:320px}.gmap iframe{display:block;width:100%;height:100%;border:0}'+'.gmap button{font:inherit;font-weight:400;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:#f4f1ea;background:none;border:1px solid #f4f1ea;padding:15px 22px;cursor:pointer}'+'.gmap button:hover{background:#f4f1ea;color:#000}.gmap small{font-size:12px;font-weight:300;color:#9a968d;max-width:420px}'+'@media (min-width:900px){.gmap.on{height:400px}}';document.head.appendChild(st)}
function loadMaps(){document.querySelectorAll('.gmap[data-src]').forEach(function(d){if(d.querySelector('iframe'))return;var f=document.createElement('iframe');f.src=d.getAttribute('data-src');f.title=d.getAttribute('data-title')||'Google Maps';f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';f.setAttribute('allowfullscreen','');d.textContent='';d.appendChild(f);d.classList.add('on')})}
function setMap(v){try{if(v)localStorage.setItem(MAPKEY,'1');else localStorage.removeItem(MAPKEY)}catch(e){}if(v)loadMaps()}
var loaded=false;
function apply(c){
gtag('consent','update',{analytics_storage:c.a?'granted':'denied',ad_storage:c.m?'granted':'denied',ad_user_data:c.m?'granted':'denied',ad_personalization:c.m?'granted':'denied'});
if((c.a||c.m)&&!loaded){loaded=true;var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);gtag('js',new Date());gtag('config',ID)}
if(!c.a&&!c.m)clearCookies();
}
var box;
function close(){if(box){box.remove();box=null}}
function decide(c){save(c);apply(c);setMap(!!c.g);close()}
function legalUrl(){var a=document.querySelector('a[data-legal]');return a?a.getAttribute('href').split('#')[0]+'#cookies':'#'}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e}
function banner(){
close();box=el('div','ck');box.setAttribute('role','dialog');box.setAttribute('aria-label',T.lbl);
var p=el('p','',T.t+' ');var m=el('a','',T.m);m.href=legalUrl();p.appendChild(m);box.appendChild(p);
var b=el('div','ckb');var a=el('button','',T.a),r=el('button','',T.r),s=el('button','ckl',T.s);
a.type=r.type=s.type='button';
a.onclick=function(){decide({a:1,m:1,g:1})};r.onclick=function(){decide({a:0,m:0,g:0})};s.onclick=settings;
b.appendChild(r);b.appendChild(a);b.appendChild(s);box.appendChild(b);document.body.appendChild(box);
}
function row(title,desc,id,on,dis){var w=el('label','ckr');var i=el('input');i.type='checkbox';i.id=id;i.checked=on;i.disabled=!!dis;var d=el('span');d.appendChild(el('strong','',title));d.appendChild(el('small','',desc));w.appendChild(i);w.appendChild(d);return w}
function settings(){
var c=read()||{a:0,m:0};close();box=el('div','ck cks');box.setAttribute('role','dialog');box.setAttribute('aria-label',T.h);
box.appendChild(el('p','ckh',T.h));
box.appendChild(row(T.n,T.nd,'ck_n',true,true));box.appendChild(row(T.an,T.and,'ck_a',!!c.a));box.appendChild(row(T.ad,T.add,'ck_m',!!c.m));box.appendChild(row(T.g,T.gd,'ck_g',mapOK()));
var b=el('div','ckb');var sv=el('button','',T.sv),r=el('button','',T.r),a=el('button','',T.a);sv.type=r.type=a.type='button';
sv.onclick=function(){decide({a:document.getElementById('ck_a').checked,m:document.getElementById('ck_m').checked,g:document.getElementById('ck_g').checked})};
r.onclick=function(){decide({a:0,m:0,g:0})};a.onclick=function(){decide({a:1,m:1,g:1})};
b.appendChild(r);b.appendChild(a);b.appendChild(sv);box.appendChild(b);document.body.appendChild(box);
}
var c=read();if(c)apply(c);
function start(){
if(document.querySelector('.gmap')){mapCss();if(mapOK())loadMaps()}
if(!c)banner();
document.addEventListener('click',function(e){
if(e.target.closest&&e.target.closest('.gmap button')){setMap(1);gtag('event','map_open',{page_lang:L});return}
var a=e.target.closest&&e.target.closest('a');if(!a)return;
if(a.hasAttribute('data-cookie-settings')){e.preventDefault();settings();return}
var h=a.getAttribute('href')||'';
if(/alteg\.io/.test(h))gtag('event','book_click',{link_url:h,page_lang:L});
else if(/wa\.me/.test(h))gtag('event','whatsapp_click',{page_lang:L});
else if(/^tel:/.test(h))gtag('event','phone_click',{page_lang:L});
else if(/^mailto:/.test(h))gtag('event','email_click',{page_lang:L});
else if(a.closest('.xsell'))gtag('event','cross_service_click',{link_url:h,from_page:location.pathname,page_lang:L});
});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
/* Visitors from Google Ads book via separate Altegio forms.
   src=b26|n26|c27|w27 (campaign "final URL suffix" in Google Ads) -> that campaign's forms ("Реклама Boheme26/Nails26/Cejas27/Winter27 <lang>");
   gad_campaignid (campaign number Google adds to every ad link) -> same campaigns when src is missing;
   other ad traffic (gclid/gbraid/wbraid/gad_* or src=ads without a campaign code, i.e. the Smart campaign) -> "Реклама <lang>".
   For the same visitors the WhatsApp buttons open with a short ready message ending in the campaign code
   (Ref. B26 / N26 / C27 / W27, or AD when the campaign is not known), so the salon sees where the chat came from. */
(function(){
/* site forms per language. A campaign without a form in that language uses the general ad form of the same language ("Реклама <lang>") */
var LANG={'1490060':'es','1491028':'en','1490062':'ru','1495018':'de','1495019':'fr','1495020':'it','1495021':'nl','1495022':'no','1495023':'da','1495024':'fi','1495025':'ro','1495026':'uk','1495042':'pl'};
var GEN={es:'1491277',en:'1491276',ru:'1491278',de:'1495033',fr:'1495032',it:'1495034',nl:'1495037',no:'1495039',da:'1495040',fi:'1495035',ro:'1495036',uk:'1495038',pl:'1495043'};
var CAMP={b26:{en:'1491923',ru:'1491924',es:'1492360',de:'1495027',fr:'1495028',it:'1495029',nl:'1495030',no:'1495031'},n26:{en:'1491925',ru:'1491927',es:'1492361'},c27:{es:'1491928',en:'1491929'},w27:{en:'1492354',es:'1492356',ru:'1492359'}};
var WA={es:['Hola, quiero pedir cita.','Ref.'],en:['Hello, I would like to book an appointment.','Ref.'],ru:['Здравствуйте, хочу записаться.','Код'],uk:['Вітаю, хочу записатися.','Код'],ro:['Hola, quiero pedir cita.','Ref.']};
var CID={'23453988394':'b26','24059674025':'n26','24609663751':'w27'};
var q=location.search,m=q.match(/[?&]src=([a-z0-9]+)(?=&|#|$)/i),src=m?m[1].toLowerCase():'';
var camp=Object.prototype.hasOwnProperty.call(CAMP,src)?src:'';
var cid=(q.match(/[?&]gad_campaignid=(\d+)/)||[])[1];
if(!camp&&cid&&Object.prototype.hasOwnProperty.call(CID,cid))camp=CID[cid];
if(!camp&&src!=='ads'&&!/[?&](gclid|gbraid|wbraid|gad_source|gad_campaignid)=/.test(q))return;
var tag=camp||'ads';
var wl=WA[(document.documentElement.lang||'en').slice(0,2)]||WA.en;
var wtxt=wl[0]+' ('+wl[1]+' '+(camp?camp.toUpperCase():'AD')+')';
function form(id){var l=LANG[id];return (camp&&CAMP[camp][l])||GEN[l]}
function fix(){
var here=location.pathname;
document.querySelectorAll('a[href]').forEach(function(a){
var h=a.getAttribute('href')||'';
if(/^https:\/\/wa\.me\/\d+$/.test(h)){a.setAttribute('href',h+'?text='+encodeURIComponent(wtxt));return}
if(/alteg\.io/.test(h)){a.setAttribute('href',h.replace(/\bn(\d+)\.alteg\.io/,function(x,id){return LANG[id]?'n'+form(id)+'.alteg.io':x}));return}
if(/^(#|tel:|mailto:|javascript:)/i.test(h))return;
var u;try{u=new URL(h,location.href)}catch(e){return}
if(u.origin!==location.origin||u.pathname===here)return;
if(u.searchParams.get('src')===tag)return;
u.searchParams.set('src',tag);a.setAttribute('href',u.pathname+u.search+u.hash);
});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
})();
/* Card acceptance marks under the payment line in the footer: official artwork, unaltered, all shown at the same size on white tiles */
(function(){
function add(){
var p=document.querySelector('.foot .pay');
if(!p||document.querySelector('.foot .cards'))return;
var s=document.querySelector('script[src*="consent.js"]');
var base;try{base=new URL('img/',s?s.src:location.href)}catch(e){return}
if(!document.getElementById('cards-css')){var st=document.createElement('style');st.id='cards-css';
st.textContent='.foot .cards{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;max-width:224px}'+
'.foot .pay .np{text-transform:none}.foot .cards img{display:block;box-sizing:border-box;width:50px;height:32px;object-fit:contain;background:#fff;border-radius:4px}'+
'.foot .cards .visa{padding:9px 6px}.foot .cards .mc{padding:5px 8px}.foot .cards .amex{padding:2px}.foot .cards .jcb{padding:1px}.foot .cards .up{padding:3px 4px}.foot .cards .dc,.foot .cards .ds{padding:0}'+
'@media (min-width:900px){.foot .cards{flex-basis:100%;justify-content:flex-start;max-width:none}.foot .cards img{width:56px;height:36px}.foot .cards .visa{padding:10px 7px}}';
document.head.appendChild(st)}
var d=document.createElement('div');d.className='cards';
[['pay-visa-blue.svg','Visa','visa'],['pay-mastercard.svg','Mastercard','mc'],['pay-amex.png','American Express','amex'],['pay-diners.png','Diners Club International','dc'],['pay-discover.png','Discover','ds'],['pay-jcb.gif','JCB','jcb'],['pay-unionpay.png','UnionPay','up']].forEach(function(c){
var i=document.createElement('img');i.src=new URL(c[0],base).href;i.alt=c[1];i.className=c[2];i.width=56;i.height=36;i.loading='lazy';i.decoding='async';d.appendChild(i)});
p.insertAdjacentElement('afterend',d);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
})();
