const clockEl    = document.getElementById('clock');
const alarmInput = document.getElementById('alarm-time');
const toggleBtn  = document.getElementById('toggle-btn');
const stopBtn    = document.getElementById('stop-btn');
const statusEl   = document.getElementById('status');

let alarmTime   = null;
let ringing     = false;
let audioCtx    = null;
let beepInterval = null;

function pad(n) {
  return String(n).padStart(2, '0');
}

function tick() {
  const now = new Date();
  const hms = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  clockEl.textContent = hms;

  if (alarmTime && !ringing) {
    const hm = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    if (hm === alarmTime && now.getSeconds() === 0) {
      startRinging();
    }
  }
}

function beep(ctx) {
  const osc  = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.type = 'sine';
  osc.frequency.value = 880;
  gain.gain.setValueAtTime(0.4, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.4);
}

function startRinging() {
  ringing = true;
  clockEl.classList.add('ringing');
  stopBtn.hidden = false;
  statusEl.textContent = 'アラーム！';

  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  beep(audioCtx);
  beepInterval = setInterval(() => beep(audioCtx), 800);
}

function stopRinging() {
  ringing = false;
  clockEl.classList.remove('ringing');
  stopBtn.hidden = true;
  statusEl.textContent = alarmTime ? `${alarmTime} にセット中` : '';
  clearInterval(beepInterval);
  if (audioCtx) {
    audioCtx.close();
    audioCtx = null;
  }
}

toggleBtn.addEventListener('click', () => {
  if (alarmTime) {
    // 解除
    alarmTime = null;
    toggleBtn.textContent = 'セット';
    toggleBtn.classList.remove('active');
    statusEl.textContent = '';
    if (ringing) stopRinging();
  } else {
    // セット
    const val = alarmInput.value;
    if (!val) {
      statusEl.textContent = '時刻を選んでください';
      return;
    }
    alarmTime = val;
    toggleBtn.textContent = '解除';
    toggleBtn.classList.add('active');
    statusEl.textContent = `${alarmTime} にセット中`;
  }
});

stopBtn.addEventListener('click', stopRinging);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && ringing) stopRinging();
});

setInterval(tick, 1000);
tick();
