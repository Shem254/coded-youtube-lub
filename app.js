const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
let t = 0;
let audioCtx, isPlaying = false;

// --- AUDIO ENGINE: Programmed Beat ---
function startMusic() {
  if (isPlaying) return;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  isPlaying = true;
  // Bass + Hi-hat loop, coded
  let beat = 0;
  setInterval(() => {
    if (!isPlaying) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = beat % 4 === 0 ? 55 : 82; // bass
    gain.gain.setValueAtTime(0.4, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime + 0.3);
    beat++;
  }, 400);
}

// --- VIDEO ENGINE: Draw The House Scene ---
function draw() {
  t += 0.02;
  // Room wall
  ctx.fillStyle = '#1a1a2e'; ctx.fillRect(0,0,1280,720);
  // Window with sunset
  ctx.fillStyle = '#ff9a3c'; ctx.fillRect(900, 80, 280, 220);
  ctx.fillStyle = '#ffe66d'; ctx.beginPath(); ctx.arc(1040, 200, 50 + Math.sin(t)*5, 0, Math.PI*2); ctx.fill();
  // Floor
  ctx.fillStyle = '#2d2d2d'; ctx.fillRect(0,500,1280,220);
  // Couch
  ctx.fillStyle = '#333'; ctx.fillRect(200,380,500,180);
  // ME - coded character, head bobbing to beat
  const bob = Math.sin(t*3) * 8;
  // Body
  ctx.fillStyle = '#111'; ctx.fillRect(380, 280+bob, 140, 180);
  // Head
  ctx.fillStyle = '#c68642'; ctx.beginPath(); ctx.arc(450, 240+bob, 60, 0, Math.PI*2); ctx.fill();
  // Headphones
  ctx.fillStyle = '#000'; ctx.fillRect(385, 210+bob, 20, 70); ctx.fillRect(495, 210+bob, 20, 70);
  ctx.fillRect(380, 200+bob, 140, 20);
  // Speaker with pulsing rings
  ctx.fillStyle = '#000'; ctx.fillRect(800, 400, 120, 160);
  ctx.strokeStyle = '#ff2d55'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(860, 480, 30 + Math.sin(t*5)*15, 0, Math.PI*2); ctx.stroke();
  // Music notes floating
  ctx.fillStyle = '#fff'; ctx.font = '40px Arial';
  ctx.fillText('♪', 600 + Math.sin(t)*20, 200 - (t*20 % 200));
  ctx.fillText('♫', 700 + Math.cos(t)*20, 250 - (t*15 % 200));
  // Title text
  ctx.fillStyle = 'white'; ctx.font = 'bold 36px Arial';
  ctx.fillText('ME INSIDE MY HOUSE', 60, 80);
  ctx.font = '20px Arial'; ctx.fillStyle = '#ff2d55';
  ctx.fillText('LISTENING TO MUSIC | 100% CODED', 60, 115);

  requestAnimationFrame(draw);
}
draw();

document.getElementById('playBtn').onclick = startMusic;
document.getElementById('saveImageBtn').onclick = () => {
  const link = document.createElement('a');
  link.download = 'thumbnail-coded-life-ep01.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
};
document.getElementById('recordBtn').onclick = () => {
  const stream = canvas.captureStream(30);
  const rec = new MediaRecorder(stream, { mimeType: 'video/webm' });
  const chunks = [];
  rec.ondataavailable = e => chunks.push(e.data);
  rec.onstop = () => {
    const blob = new Blob(chunks, { type: 'video/webm' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'ep01-coded-video.webm'; a.click();
  };
  rec.start(); startMusic();
  setTimeout(() => rec.stop(), 10000); // 10 sec video
};