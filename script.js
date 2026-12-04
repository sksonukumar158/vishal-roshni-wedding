/* QUICK CUSTOMIZATION: edit the WEDDING object below. Dates use YYYY-MM-DDTHH:MM:SS format. */
const WEDDING = {
  bride: 'रोशनी',
  groom: 'विशाल',
  date: '2026-12-10T19:00:00',
  dateLabel: '10 दिसंबर 2026 · गुरुवार',
  city: 'सारण, बिहार',
  venue: 'शुभ तिलक समारोह',
  address: 'तिलक समारोह का स्थान · Google Maps पर देखें',
  venueDate: '7 दिसंबर 2026 · सोमवार',
  mapQuery: '25.8593567,84.6556817',
  mapUrl: 'https://maps.google.com/maps?q=25.8593567%2C84.6556817&z=17&hl=en',
  // Add the family's WhatsApp number with country code, digits only, before enabling RSVP.
  rsvpWhatsApp: ''
};

const byId = id => document.getElementById(id);
function applyWeddingDetails(){
  ['heroBride','brideName','footerBride'].forEach(id=>byId(id).textContent=WEDDING.bride);
  ['heroGroom','groomName','footerGroom'].forEach(id=>byId(id).textContent=WEDDING.groom);
  byId('signatureNames').textContent=`${WEDDING.bride} & ${WEDDING.groom}`;
  byId('heroDate').textContent=WEDDING.dateLabel;
  byId('heroCity').textContent=WEDDING.city;
  byId('venueName').textContent=WEDDING.venue;
  byId('venueAddress').textContent=WEDDING.address;
  byId('venueDate').textContent=WEDDING.venueDate;
  byId('mapLink').href=WEDDING.mapUrl;
  byId('footerYear').textContent=new Date(WEDDING.date).getFullYear();
  document.title=`${WEDDING.bride} & ${WEDDING.groom} | Wedding Invitation`;
}
function updateCountdown(){
  const target=new Date(WEDDING.date).getTime();
  const distance=target-Date.now();
  if(Number.isNaN(target)){byId('countdownMessage').textContent='Please set a valid wedding date in script.js';return;}
  if(distance<=0){['days','hours','minutes','seconds'].forEach(id=>byId(id).textContent='00');byId('countdownMessage').textContent='Today is the beginning of forever! ❤️';return;}
  byId('days').textContent=String(Math.floor(distance/86400000)).padStart(3,'0');
  byId('hours').textContent=String(Math.floor(distance/3600000)%24).padStart(2,'0');
  byId('minutes').textContent=String(Math.floor(distance/60000)%60).padStart(2,'0');
  byId('seconds').textContent=String(Math.floor(distance/1000)%60).padStart(2,'0');
}
function initReveal(){
  const items=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){items.forEach(el=>el.classList.add('visible'));return;}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
  items.forEach(el=>observer.observe(el));
}
function initSparkles(){const layer=document.querySelector('.sparkle-layer');for(let i=0;i<35;i++){const dot=document.createElement('i');dot.className='sparkle';dot.style.left=Math.random()*100+'%';dot.style.top=Math.random()*100+'%';dot.style.animationDelay=(Math.random()*4)+'s';dot.style.animationDuration=(2+Math.random()*3)+'s';layer.appendChild(dot);}}
byId('openInvite').addEventListener('click',()=>byId('invitation').scrollIntoView({behavior:'smooth'}));
byId('musicToggle').addEventListener('click',async()=>{const audio=byId('weddingMusic');try{if(audio.paused){await audio.play();byId('musicToggle').innerHTML='♫ <span>Music On</span>';}else{audio.pause();byId('musicToggle').innerHTML='♫ <span>Music</span>';}}catch(e){alert('Please add your music file at assets/wedding-music.mp3 first.');}});
byId('rsvpForm').addEventListener('submit',e=>{e.preventDefault();const name=byId('guestName').value.trim();const attendance=byId('attendance').value;const guests=byId('guestCount').value;const message=byId('guestMessage').value.trim();const text=`Wedding RSVP – ${WEDDING.bride} & ${WEDDING.groom}%0AName: ${encodeURIComponent(name)}%0AAttendance: ${encodeURIComponent(attendance)}%0ANumber of guests: ${encodeURIComponent(guests)}%0AMessage: ${encodeURIComponent(message||'No message')}`;if(!WEDDING.rsvpWhatsApp){alert('Please add your WhatsApp number in script.js (rsvpWhatsApp) before using RSVP.');return;}window.open(`https://wa.me/${WEDDING.rsvpWhatsApp}?text=${text}`,'_blank','noopener');});
byId('shareButton').addEventListener('click',async()=>{const shareData={title:document.title,text:`You're invited to ${WEDDING.bride} & ${WEDDING.groom}'s wedding!`,url:location.href};try{if(navigator.share)await navigator.share(shareData);else{await navigator.clipboard.writeText(location.href);alert('Invitation link copied! Share it on WhatsApp.');}}catch(e){if(e.name!=='AbortError')alert('Copy this page link from your browser and share it.');}});
applyWeddingDetails();updateCountdown();setInterval(updateCountdown,1000);initReveal();initSparkles();
