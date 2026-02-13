document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('sorpresa');
  const msg = document.getElementById('message');
  const heartsLayer = document.getElementById('hearts');
  const confettiLayer = document.getElementById('confetti');
  const photo = document.getElementById('photo');
  const yt = document.getElementById('ytplayer');

  if(!btn){ console.error('Botón #sorpresa no encontrado'); return; }

  function toggleMessage(){
    try{
      const showing = msg && msg.classList.contains('visible');
      if(showing){
        if(msg){ msg.classList.remove('visible'); msg.classList.add('hidden'); }
        if(photo){ photo.classList.remove('visible'); photo.classList.add('hidden'); photo.style.display = 'none'; }
        if(yt && yt.src){ yt.src = ''; yt.style.display = 'none'; }
      } else {
        if(msg){ msg.classList.remove('hidden'); msg.classList.add('visible'); }
        if(photo){ photo.classList.remove('hidden'); photo.classList.add('visible'); photo.style.display = 'block'; }
        launchHearts(18);
        launchConfetti(40);
        if(yt){
          yt.src = 'https://www.youtube.com/embed/ND3170YOpEk?autoplay=1&rel=0&mute=0';
          // Mantener iframe oculto (tamaño 0) para reproducir solo audio en segundo plano
          yt.style.display = 'none'; yt.style.width = '0'; yt.style.height = '0';
        }
      }
    }catch(err){ console.error('toggleMessage error', err); }
  }

  function launchHearts(count){
    if(!heartsLayer) return;
    for(let i=0;i<count;i++){
      setTimeout(()=>{ createHeart(); }, i*80);
    }
  }

  function createHeart(){
    const h = document.createElement('div');
    h.className = 'heart';
    const size = Math.random()*14 + 12; // 12-26px
    h.style.width = size + 'px';
    h.style.height = size + 'px';
    h.style.left = Math.random()*100 + '%';
    h.style.top = (60 + Math.random()*30) + '%';
    h.style.background = randomColor();
    h.style.boxShadow = '0 6px 12px rgba(0,0,0,0.08)';
    h.style.opacity = '0.95';
    heartsLayer.appendChild(h);
    setTimeout(()=>{ h.remove(); }, 3500);
  }

  function randomColor(){
    const palette = ['#FF3D6E','#FF7A88','#FF4D9A','#FF80AB','#FF6B9A'];
    return palette[Math.floor(Math.random()*palette.length)];
  }

  function launchConfetti(count){
    if(!confettiLayer) return;
    for(let i=0;i<count;i++){
      setTimeout(()=>{ createConfettiPiece(); }, i*20);
    }
  }

  function createConfettiPiece(){
    const c = document.createElement('div');
    c.className = 'confetti';
    const colors = ['#FFC107','#FF3D6E','#FFEB3B','#8BC34A','#2196F3','#9C27B0'];
    c.style.background = colors[Math.floor(Math.random()*colors.length)];
    c.style.left = Math.random()*100 + '%';
    c.style.top = (-10 - Math.random()*10) + 'vh';
    c.style.transform = `rotate(${Math.random()*360}deg)`;
    c.style.width = (6 + Math.random()*12) + 'px';
    c.style.height = (8 + Math.random()*14) + 'px';
    confettiLayer.appendChild(c);
    setTimeout(()=>{ c.remove(); }, 4000);
  }

  btn.addEventListener('click', toggleMessage);
  window.addEventListener('keydown', e=>{ if(e.key && e.key.toLowerCase()==='s') toggleMessage(); });

  // Grabación de la tarjeta: captura el elemento .card y descarga un .webm
  const recordBtn = document.getElementById('recordBtn');
  const card = document.querySelector('main.card');
  if(recordBtn && card){
    recordBtn.addEventListener('click', async ()=>{
      try{
        // Pedimos permiso para capturar el canvas del elemento
        const stream = card.captureStream ? card.captureStream(30) : null;
        if(!stream){ alert('Tu navegador no soporta grabación de elementos. Usa Chrome o Edge.'); return; }
        const recorder = new MediaRecorder(stream, {mimeType: 'video/webm'});
        const chunks = [];
        recorder.ondataavailable = e=>{ if(e.data && e.data.size) chunks.push(e.data); };
        recorder.onstop = ()=>{
          const blob = new Blob(chunks, {type:'video/webm'});
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url; a.download = 'sorpresa.webm'; document.body.appendChild(a); a.click(); a.remove();
          setTimeout(()=>URL.revokeObjectURL(url), 10000);
        };
        // Mostrar la sorpresa mientras grabamos
        if(!msg.classList.contains('visible')) toggleMessage();
        recorder.start();
        recordBtn.disabled = true; recordBtn.textContent = 'Grabando...';
        // grabar 5 segundos
        setTimeout(()=>{ recorder.stop(); recordBtn.disabled = false; recordBtn.textContent = 'Grabar sorpresa (5s)'; }, 5000);
      }catch(err){ console.error('Error grabando', err); alert('Error al grabar: ' + err.message); }
    });
  }
});