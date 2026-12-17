(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const profile = window.BIO_PROFILE || {};
  const toast = (message) => {
    const el = $('#toast'); if (!el) return;
    el.textContent = message; el.classList.add('show');
    clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove('show'), 2400);
  };
  const safeUrl = (value) => {
    try { const u = new URL(value); return ['https:','http:'].includes(u.protocol) ? u.href : ''; } catch { return ''; }
  };

  // Profile fields are sourced from profile.js; unset social links stay hidden.
  $('#profile-bio').textContent = profile.bio || 'Chào bạn, rất vui vì bạn đã ghé qua!';
  $('#profile-name-small').textContent = (profile.name || 'YOUR NAME').toLocaleUpperCase('vi-VN');
  $('#profile-handle').textContent = profile.username || '@yourusername';
  if (profile.avatar) $('#profile-avatar').src = profile.avatar;
  const socialMeta = [
    ['github','GitHub','⌘','CODE & PROJECTS','#b9a2ff'],
    ['facebook','Facebook','f','LET’S CONNECT','#8dbfff'],
    ['instagram','Instagram','◎','PHOTO & MOMENTS','#f0a8e9'],
    ['tiktok','TikTok','♪','SHORT VIDEOS','#a7f2f0'],
    ['youtube','YouTube','▶','WATCH & EXPLORE','#ff9caa'],
    ['discord','Discord','◈','COMMUNITY','#a99cff'],
    ['zalo','Zalo','Z','MESSAGE ME','#8deaff'],
    ['telegram','Telegram','➤','SAY HELLO','#8dcaff']
  ];
  const grid = $('#social-grid');
  socialMeta.forEach(([key,label,icon,sub,glow]) => {
    const href = safeUrl(profile.socials && profile.socials[key]);
    if (!href) return;
    const a = document.createElement('a'); a.className='social-card glass tilt-card'; a.href=href;
    a.target='_blank'; a.rel='noopener noreferrer'; a.style.setProperty('--glow',glow);
    const ico=document.createElement('span'); ico.className='social-icon'; ico.textContent=icon;
    const info=document.createElement('span'); info.className='social-info';
    const strong=document.createElement('strong'); strong.textContent=label;
    const small=document.createElement('small'); small.textContent=sub;
    info.append(strong,small); const arrow=document.createElement('span'); arrow.className='social-arrow'; arrow.textContent='↗';
    a.append(ico,info,arrow); grid.append(a);
  });
  if (!grid.children.length) grid.innerHTML='<p class="empty-social">Thêm link mạng xã hội trong <code>profile.js</code> để hiển thị tại đây.</p>';
  if (profile.email) $('#github-contact').href='mailto:'+profile.email;

  // Lightweight, adaptive particle field.
  const particleCanvas=$('#particles'), pctx=particleCanvas.getContext('2d');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse=matchMedia('(pointer: coarse)').matches;
  let particles=[], pw=0,ph=0,raf=0;
  function resizeParticles(){
    const dpr=Math.min(devicePixelRatio||1,coarse?1.25:1.7); pw=innerWidth; ph=innerHeight;
    particleCanvas.width=Math.round(pw*dpr); particleCanvas.height=Math.round(ph*dpr);
    particleCanvas.style.width=pw+'px'; particleCanvas.style.height=ph+'px'; pctx.setTransform(dpr,0,0,dpr,0,0);
    const count=Math.min(coarse?34:72,Math.round(pw*ph/(coarse?21000:14500)));
    particles=Array.from({length:count},()=>({x:Math.random()*pw,y:Math.random()*ph,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,r:.6+Math.random()*1.4,a:.18+Math.random()*.45}));
  }
  function drawParticles(){
    pctx.clearRect(0,0,pw,ph);
    particles.forEach((p,i)=>{
      if(!reduced){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>pw)p.vx*=-1;if(p.y<0||p.y>ph)p.vy*=-1;}
      pctx.beginPath();pctx.arc(p.x,p.y,p.r,0,Math.PI*2);pctx.fillStyle='rgba(190,211,255,'+p.a+')';pctx.fill();
      if(!coarse) for(let j=i+1;j<particles.length;j++){const q=particles[j],dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy);if(d<105){pctx.strokeStyle='rgba(151,179,255,'+(.11*(1-d/105))+')';pctx.lineWidth=.6;pctx.beginPath();pctx.moveTo(p.x,p.y);pctx.lineTo(q.x,q.y);pctx.stroke();}}
    });
    if(!reduced) raf=requestAnimationFrame(drawParticles);
  }
  resizeParticles(); drawParticles(); addEventListener('resize',()=>{cancelAnimationFrame(raf);resizeParticles();drawParticles();},{passive:true});

  // Mouse tilt for glass cards (desktop only).
  if(!coarse&&!reduced) $$('.tilt-card').forEach(card=>{
    card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform='perspective(850px) rotateX('+(-y*7)+'deg) rotateY('+(x*9)+'deg) translateY(-3px)';});
    card.addEventListener('pointerleave',()=>{card.style.transform='';});
  });

  // One owner-provided track: visitors can only play or pause it.
  const play=$('#play-audio'),trackName=$('#track-name'),trackState=$('#track-state');
  const audio=new Audio(); audio.preload='metadata'; audio.loop=false;
  let audioContext=null,analyser=null,source=null,audioData=null,audioFrame=0;
  const visual=$('#visualizer'),vctx=visual.getContext('2d');
  if(profile.music){
    audio.src=profile.music;
    trackName.textContent=profile.musicTitle||'Moonlight soundtrack';
    trackState.textContent='READY TO PLAY';
    play.disabled=false;
    audio.load();
  } else {
    trackName.textContent='Chưa thêm file nhạc';
    trackState.textContent='ADD MUSIC IN profile.js';
  }
  audio.addEventListener('error',()=>{
    play.disabled=true;
    trackState.textContent='MISSING MUSIC FILE';
    trackName.textContent='Hãy thêm public/music.mp3';
  });
  function resizeVisual(){const r=visual.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);visual.width=Math.max(1,Math.round(r.width*d));visual.height=Math.max(1,Math.round(r.height*d));vctx.setTransform(d,0,0,d,0,0);}
  function drawVisualizer(){
    const r=visual.getBoundingClientRect(),w=r.width,h=r.height;vctx.clearRect(0,0,w,h);
    const bars=48,gap=3,bw=(w-(bars-1)*gap)/bars;
    for(let i=0;i<bars;i++){let value=audioData&&audioData.length?audioData[Math.floor(i*audioData.length/bars)]/255:0.07+Math.abs(Math.sin(i*.37+performance.now()*.0006))*.08;const bh=Math.max(3,value*h*.76);const grad=vctx.createLinearGradient(0,h/2-bh/2,0,h/2+bh/2);grad.addColorStop(0,'rgba(220,205,255,.95)');grad.addColorStop(1,'rgba(170,220,255,.3)');vctx.fillStyle=grad;vctx.fillRect(i*(bw+gap),h/2-bh/2,bw,bh);}
    audioFrame=requestAnimationFrame(drawVisualizer);
  }
  resizeVisual();drawVisualizer();addEventListener('resize',resizeVisual,{passive:true});
  async function startAudio(){
    try{
      if(!audioContext){audioContext=new(window.AudioContext||window.webkitAudioContext)();analyser=audioContext.createAnalyser();analyser.fftSize=128;source=audioContext.createMediaElementSource(audio);source.connect(analyser);analyser.connect(audioContext.destination);audioData=new Uint8Array(analyser.frequencyBinCount);}
      if(audioContext.state==='suspended')await audioContext.resume();
      await audio.play();play.textContent='Ⅱ';trackState.textContent='NOW PLAYING';play.setAttribute('aria-label','Tạm dừng nhạc');
      const sample=()=>{if(!analyser||audio.paused)return;analyser.getByteFrequencyData(audioData);requestAnimationFrame(sample);};sample();
    }catch(e){toast('Chưa tìm thấy file nhạc. Hãy thêm public/music.mp3 vào repository.');}
  }
  play.addEventListener('click',()=>{if(!audio.src)return;if(audio.paused)startAudio();else{audio.pause();play.textContent='▶';trackState.textContent='PAUSED';play.setAttribute('aria-label','Phát nhạc');}});
  audio.addEventListener('ended',()=>{play.textContent='▶';trackState.textContent='FINISHED';play.setAttribute('aria-label','Phát nhạc');});
  audio.addEventListener('pause',()=>{if(audio.ended)return;play.textContent='▶';trackState.textContent='PAUSED';play.setAttribute('aria-label','Phát nhạc');});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&!audio.paused)audio.pause();});

  // Optional synthesized UI sound effects. Disabled until the visitor opts in.
  let soundOn=false,soundCtx=null;
  function chirp(freq=620,duration=.045){if(!soundOn)return;try{soundCtx ||= new(window.AudioContext||window.webkitAudioContext)();if(soundCtx.state==='suspended')soundCtx.resume();const o=soundCtx.createOscillator(),g=soundCtx.createGain();o.type='sine';o.frequency.value=freq;g.gain.setValueAtTime(.035,soundCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,soundCtx.currentTime+duration);o.connect(g);g.connect(soundCtx.destination);o.start();o.stop(soundCtx.currentTime+duration);}catch{}}
  const soundToggle=$('#sound-toggle');soundToggle.addEventListener('click',()=>{soundOn=!soundOn;soundToggle.setAttribute('aria-pressed',String(soundOn));soundToggle.setAttribute('aria-label',soundOn?'Tắt hiệu ứng âm thanh':'Bật hiệu ứng âm thanh');toast(soundOn?'Đã bật hiệu ứng âm thanh.':'Đã tắt hiệu ứng âm thanh.');chirp(760);});
  document.addEventListener('click',e=>{if(e.target.closest('button,.social-card,.button'))chirp(520,.035);});

  // Share and copy actions.
  const pageUrl=location.href.split('#')[0];
  $('#copy-link').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(pageUrl);toast('Đã sao chép liên kết BIO!');}catch{toast('Trình duyệt chưa cho phép sao chép tự động.');}});
  $('#share-page').addEventListener('click',async()=>{if(navigator.share){try{await navigator.share({title:document.title,text:'Ghé thăm góc nhỏ của mình nhé!',url:pageUrl});}catch{}}else{try{await navigator.clipboard.writeText(pageUrl);toast('Đã sao chép liên kết để chia sẻ!');}catch{toast('Hãy sao chép URL trên thanh địa chỉ.');}}});

  // QR modal: real QR generated from the current URL.
  const qrModal=$('#qr-modal'),qrTarget=$('#qr-code'),qrUrl=$('#qr-url');let qrInstance=null;
  $('#open-qr').addEventListener('click',()=>{
    qrTarget.innerHTML='';qrUrl.textContent=pageUrl;
    if(window.QRCode){qrInstance=new QRCode(qrTarget,{text:pageUrl,width:200,height:200,colorDark:'#101225',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.H});}
    else qrTarget.textContent='Không tải được thư viện QR. Hãy kiểm tra kết nối Internet.';
    qrModal.showModal();
  });
  $('#download-qr').addEventListener('click',()=>{
    const canvas=qrTarget.querySelector('canvas'),img=qrTarget.querySelector('img');const src=canvas?canvas.toDataURL('image/png'):img?.src;
    if(!src){toast('Chưa có mã QR để tải.');return;}const a=document.createElement('a');a.href=src;a.download='duy-bio-qr.png';a.click();
  });

  // Gallery lightbox.
  const galleryData={'01':['DREAM IN COLOR','gallery-one'],'02':['MAKE IT REAL','gallery-two'],'03':['STAY CURIOUS','gallery-three']};
  const galleryModal=$('#gallery-modal');
  $$('.gallery-card').forEach(card=>card.addEventListener('click',()=>{
    const id=card.dataset.gallery,[title,cls]=galleryData[id];$('#gallery-modal-number').textContent=id;$('#gallery-modal-title').textContent=title;
    const art=card.querySelector('.gallery-art').cloneNode(true);art.classList.add('modal-art');art.classList.remove('gallery-art');$('#modal-art').replaceChildren(art);$('#modal-art').className='modal-art '+cls;galleryModal.showModal();
  }));

  // Easter egg: tap the small star five times within a short interval.
  let taps=0,tapTimer;$('#secret-trigger').addEventListener('click',()=>{taps++;clearTimeout(tapTimer);if(taps>=5){taps=0;$('#secret-modal').showModal();chirp(880,.12);}else tapTimer=setTimeout(()=>taps=0,1800);});

  $$('[data-close]').forEach(btn=>btn.addEventListener('click',()=>btn.closest('dialog').close()));
  $$('dialog').forEach(dialog=>dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();}));
  $('#year').textContent=new Date().getFullYear();$('#footer-year').textContent=new Date().getFullYear();

  // Hide empty contact/social destinations; update title and description.
  document.title=(profile.name||'Personal')+' — Digital Space';
  if(profile.email) $('#github-contact').href='mailto:'+profile.email;
  if(!safeUrl(profile.avatar)) $('#profile-avatar').removeAttribute('src');
  window.addEventListener('beforeunload',()=>{if(objectUrl)URL.revokeObjectURL(objectUrl);cancelAnimationFrame(raf);cancelAnimationFrame(audioFrame);});
})();