// Mixer Truck Mechanic — standalone steady-hand game.
// Single file, zero dependencies. Serves one page; all game logic is client-side.
const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (req.method === 'GET' && url.pathname === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, game: 'mixer-truck-mechanic' }));
    return;
  }
  if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/index.html')) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(PAGE);
    return;
  }
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found.');
});

server.listen(PORT, () => console.log('Mixer Truck Mechanic listening on ' + PORT));

// ---------- client page (no backslashes, no backticks, no dollar-brace in here) ----------
const PAGE = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<title>Mixer Truck Mechanic</title>
<style>
* { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
body { font-family: Georgia, serif; background: #14202b; color: #f5efdd; min-height: 100vh; }
.wrap { max-width: 620px; margin: 0 auto; padding: 14px 12px 30px; }
h1 { text-align: center; font-size: 34px; letter-spacing: 2px; color: #ffd23f; text-shadow: 0 2px 0 #7a4d00, 0 4px 14px rgba(0,0,0,0.6); }
.sub { text-align: center; color: #bcd3e6; margin: 4px 0 14px; font-size: 14px; letter-spacing: 1px; }
.scorebar { display: flex; gap: 8px; margin-bottom: 10px; }
.scorebar div { flex: 1; background: #1d3145; border: 2px solid #ffd23f; border-radius: 10px; padding: 7px 4px; text-align: center; font-size: 12px; }
.scorebar b { font-size: 21px; display: block; color: #ffd23f; }
.card-box { background: #1d3145; border: 2px solid #ffd23f; border-radius: 14px; padding: 14px; margin-bottom: 12px; }
.msg { text-align: center; font-size: 17px; margin: 8px 0; min-height: 24px; }
.small { font-size: 13px; color: #bcd3e6; text-align: center; line-height: 1.5; }
button { background: #ffd23f; color: #14202b; border: none; border-radius: 10px; padding: 14px 18px; font-size: 17px; font-weight: bold; cursor: pointer; width: 100%; margin: 6px 0; font-family: Georgia, serif; }
button.secondary { background: #24435f; color: #f5efdd; border: 1px solid #ffd23f; }
button:disabled { opacity: 0.45; }
.row { display: flex; gap: 8px; }
.row button { flex: 1; }
.hidden { display: none; }
.repair-card { background: #fff8e1; color: #263238; border: 3px dashed #b8860b; border-radius: 12px; padding: 12px; text-align: center; margin-bottom: 12px; }
.repair-card .job { font-size: 21px; font-weight: bold; }
.repair-card .pay { font-size: 16px; color: #7a4d00; margin-top: 3px; }
#stage { position: relative; width: 100%; aspect-ratio: 5 / 3.4; background: linear-gradient(#9fd4f5 0%, #cfeafb 55%, #8a8f94 55.2%, #6f7479 100%); border: 3px solid #ffd23f; border-radius: 14px; overflow: hidden; touch-action: none; user-select: none; -webkit-user-select: none; }
#stage.shake { animation: shakeIt 0.45s; }
@keyframes shakeIt { 0%,100% { transform: translateX(0); } 15% { transform: translateX(-9px) rotate(-0.6deg); } 35% { transform: translateX(8px) rotate(0.6deg); } 55% { transform: translateX(-6px); } 75% { transform: translateX(5px); } }
#truckSvg { position: absolute; inset: 0; width: 100%; height: 100%; }
.cavity { position: absolute; border: 3px solid #37474f; background: rgba(20,32,43,0.82); border-radius: 50%; transform: translate(-50%,-50%); pointer-events: none; }
.cavity .gap { position: absolute; left: 50%; top: -5px; width: 44%; height: 9px; margin-left: -22%; background: #cfeafb; border-radius: 4px; }
.cavity.active { border-color: #ff5252; box-shadow: 0 0 0 4px rgba(255,82,82,0.45), 0 0 22px rgba(255,82,82,0.8); animation: pulse 0.9s infinite; }
.cavity.done { border-color: #69f0ae; background: rgba(27,94,32,0.55); }
@keyframes pulse { 0%,100% { box-shadow: 0 0 0 3px rgba(255,82,82,0.4); } 50% { box-shadow: 0 0 0 8px rgba(255,82,82,0.15), 0 0 26px rgba(255,82,82,0.9); } }
#piece { position: absolute; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #ffffff, #ffd23f 65%, #c49000); border: 2px solid #7a4d00; color: #263238; font-weight: bold; display: flex; align-items: center; justify-content: center; transform: translate(-50%,-50%); cursor: grab; touch-action: none; z-index: 5; box-shadow: 0 3px 8px rgba(0,0,0,0.5); }
#piece.chunk { background: radial-gradient(circle at 35% 30%, #cfd8dc, #78909c 60%, #455a64); border: 2px solid #263238; border-radius: 38% 55% 45% 60%; color: #eceff1; }
#piece.dragging { cursor: grabbing; box-shadow: 0 8px 18px rgba(0,0,0,0.55); }
#hornFlash { position: absolute; right: 2%; top: 30%; font-size: 30px; opacity: 0; pointer-events: none; z-index: 6; }
#hornFlash.on { opacity: 1; }
#tray { margin-top: 10px; background: #37474f; border: 3px dashed #ffd23f; border-radius: 12px; padding: 14px; text-align: center; font-size: 17px; font-weight: bold; color: #ffd23f; }
#tray.hot { background: #1b5e20; border-style: solid; color: #ffffff; }
.strikes { letter-spacing: 4px; }
.win { font-size: 26px; color: #ffd23f; text-align: center; margin: 8px 0; }
label.toggle { display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 15px; margin: 8px 0; cursor: pointer; }
label.toggle input { width: 22px; height: 22px; }
</style></head><body>
<div class="wrap">
<h1>MIXER TRUCK MECHANIC</h1>
<div class="sub">Steady hands. Pull the bad parts out of truck 314 without touching the edges.</div>

<div class="scorebar">
  <div>Loads earned<b id="scoreLbl">0</b></div>
  <div>Fixed<b id="fixedLbl">0 / 11</b></div>
  <div>Strikes<b class="strikes" id="strikeLbl">---</b></div>
  <div>Time<b id="timeLbl">0:00</b></div>
  <div>Best<b id="bestLbl">0</b></div>
</div>

<div id="cardBox" class="repair-card">
  <div class="job" id="jobLbl">Draw a repair card to start your shift</div>
  <div class="pay" id="payLbl">11 jobs on the board. 3 strikes and your shift is over.</div>
</div>

<div id="stage">
<svg id="truckSvg" viewBox="0 0 500 340" preserveAspectRatio="none" aria-label="Mixer truck 314">
  <rect x="0" y="286" width="500" height="54" fill="#5d646b"></rect>
  <rect x="0" y="286" width="500" height="5" fill="#ffd23f"></rect>
  <!-- chute and hopper, rear left -->
  <polygon points="18,96 78,116 44,196 8,182" fill="#90a4ae" stroke="#37474f" stroke-width="3"></polygon>
  <polygon points="52,62 118,62 98,104 66,104" fill="#b0bec5" stroke="#37474f" stroke-width="3"></polygon>
  <!-- drum -->
  <ellipse cx="205" cy="140" rx="118" ry="82" fill="#eceff1" stroke="#37474f" stroke-width="4"></ellipse>
  <path d="M118,96 Q205,150 292,96" fill="none" stroke="#ff8f00" stroke-width="7"></path>
  <path d="M112,184 Q205,128 298,184" fill="none" stroke="#ff8f00" stroke-width="7"></path>
  <text x="205" y="134" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="27" fill="#e65100">MUD MONEY</text>
  <text x="205" y="164" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="24" fill="#263238">314</text>
  <!-- frame and fuel tank -->
  <rect x="70" y="222" width="330" height="16" fill="#37474f"></rect>
  <rect x="238" y="238" width="86" height="34" rx="16" fill="#b0bec5" stroke="#37474f" stroke-width="3"></rect>
  <!-- ladder -->
  <g stroke="#546e7a" stroke-width="5"><line x1="96" y1="150" x2="96" y2="238"></line><line x1="122" y1="150" x2="122" y2="238"></line><line x1="96" y1="172" x2="122" y2="172"></line><line x1="96" y1="196" x2="122" y2="196"></line><line x1="96" y1="220" x2="122" y2="220"></line></g>
  <!-- exhaust stack -->
  <rect x="330" y="58" width="14" height="150" rx="6" fill="#78909c" stroke="#37474f" stroke-width="3"></rect>
  <!-- cab -->
  <path d="M348,238 L348,128 Q348,112 364,112 L414,112 Q430,112 440,128 L466,170 Q476,186 476,204 L476,238 Z" fill="#eceff1" stroke="#37474f" stroke-width="4"></path>
  <path d="M360,126 L410,126 L432,164 L360,164 Z" fill="#81d4fa" stroke="#37474f" stroke-width="3"></path>
  <rect x="446" y="196" width="28" height="16" rx="4" fill="#fff59d" stroke="#37474f" stroke-width="2"></rect>
  <rect x="348" y="206" width="58" height="32" fill="#cfd8dc" stroke="#37474f" stroke-width="3"></rect>
  <text x="392" y="196" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="19" fill="#263238">314</text>
  <!-- mud flap -->
  <rect x="140" y="248" width="34" height="42" fill="#263238"></rect>
  <text x="157" y="274" text-anchor="middle" font-size="12" fill="#ffd23f" font-weight="bold">314</text>
  <!-- wheels -->
  <g><circle cx="120" cy="262" r="34" fill="#212121"></circle><circle cx="120" cy="262" r="16" fill="#b0bec5"></circle>
  <circle cx="196" cy="262" r="34" fill="#212121"></circle><circle cx="196" cy="262" r="16" fill="#b0bec5"></circle>
  <circle cx="414" cy="262" r="36" fill="#212121"></circle><circle cx="414" cy="262" r="17" fill="#b0bec5"></circle></g>
</svg>
<div id="cavities"></div>
<div id="piece" class="hidden"></div>
<div id="hornFlash">&#128226;</div>
</div>

<div id="tray">PARTS TRAY — drop the part here</div>
<div class="msg" id="gameMsg"></div>

<button id="drawBtn">Draw repair card</button>
<div class="row">
  <button id="restartBtn" class="secondary">New shift</button>
  <button id="muteBtn" class="secondary">Sound: on</button>
</div>
<label class="toggle"><input type="checkbox" id="tremorIn"> Shaky hands (extra hard)</label>

<div class="card-box">
  <div class="small"><b>How to play:</b> Draw a repair card. The bad part lights up red on the truck.
  Press and drag it with your finger or mouse — pull it straight UP out through the opening at the top of its hole,
  then carry it down to the parts tray and let go. Touch the metal edge of the hole on the way out and the horn
  blasts: that is a strike, and the part drops back in. Three strikes ends your shift. Fix all 11 jobs to become
  Master Mechanic. Fast fixes earn bonus loads. Bigger jobs pay more but their holes are tighter. The hardest job is chipping the drum: pull 3 hardened concrete chunks out one at a time, each through the tightest hole on the truck, for 150 loads.</div>
</div>
</div>
<script>
/*MECH-LOGIC-START*/
// Pure game logic (no DOM) so it can be unit-tested outside the page.
// Coordinates are percentages of the stage: x 0-100 left-right, y 0-100 top-bottom.
// Cavity radius r and piece radius pr are in the same percentage units (x scale).
var MECH_PIECES = [
  { id: 'bolt',   name: 'Cracked drum bolt',   spot: 'drum',      pay: 60,  x: 41, y: 30, r: 6.4, icon: 'B' },
  { id: 'pin',    name: 'Stuck chute pin',     spot: 'chute',     pay: 50,  x: 9,  y: 42, r: 6.0, icon: 'P' },
  { id: 'keys',   name: 'Keys in the hopper',  spot: 'hopper',    pay: 80,  x: 17, y: 22, r: 5.6, icon: 'K' },
  { id: 'rock',   name: 'Rock in the tire',    spot: 'tire',      pay: 40,  x: 24, y: 77, r: 6.8, icon: 'R' },
  { id: 'clamp',  name: 'Busted hose clamp',   spot: 'engine',    pay: 90,  x: 75, y: 63, r: 5.4, icon: 'C' },
  { id: 'filter', name: 'Clogged fuel filter', spot: 'fuel tank', pay: 70,  x: 56, y: 75, r: 5.8, icon: 'F' },
  { id: 'rung',   name: 'Bent ladder rung',    spot: 'ladder',    pay: 50,  x: 21.8, y: 57, r: 6.0, icon: 'L' },
  { id: 'flap',   name: 'Torn mud flap bolt',  spot: 'mud flap',  pay: 60,  x: 31.4, y: 79, r: 5.8, icon: 'M' },
  { id: 'soot',   name: 'Soot ball in exhaust', spot: 'exhaust',  pay: 100, x: 67.4, y: 26, r: 5.0, icon: 'S' },
  { id: 'coffee', name: 'Coffee cup in the cab', spot: 'cab',     pay: 80,  x: 79, y: 43, r: 5.6, icon: 'J' },
  { id: 'chipping', name: 'Chipping the drum', spot: 'drum',    pay: 150, x: 29.5, y: 47, r: 4.8, icon: '3', chunks: 3 }
];
var MECH_PIECE_R = 2.6;
function mechDist(x1, y1, x2, y2) {
  var dx = x1 - x2; var dy = y1 - y2;
  return Math.sqrt(dx * dx + dy * dy);
}
// The opening is at the top of the cavity. Crossing the metal ring anywhere
// except through that opening cone is an edge touch (buzz).
function mechHitsEdge(px, py, cavity, pieceR) {
  var d = mechDist(px, py, cavity.x, cavity.y);
  var ringInner = cavity.r - pieceR;
  var ringOuter = cavity.r + pieceR;
  if (d <= ringInner) return false;          // still safely inside
  if (d >= ringOuter) return false;          // fully out
  var angle = Math.atan2(py - cavity.y, px - cavity.x) * 180 / Math.PI; // -90 = straight up
  var fromTop = Math.abs(angle + 90);
  if (fromTop > 180) fromTop = 360 - fromTop;
  return fromTop > 38;                        // outside the opening cone
}
function mechIsOut(px, py, cavity, pieceR) {
  return mechDist(px, py, cavity.x, cavity.y) >= cavity.r + pieceR;
}
function mechInTray(py) { return py >= 104; } // tray sits below the stage
function mechTimeBonus(secondsOnJob) {
  var b = 30 - Math.floor(secondsOnJob) * 2;
  return b > 0 ? b : 0;
}
function mechScoreFor(piece, secondsOnJob) {
  return piece.pay + mechTimeBonus(secondsOnJob);
}
function mechChunksFor(piece) {
  return piece && piece.chunks ? piece.chunks : 1;
}
// Pull one chunk out of a multi-chunk job. Returns chunks still in the drum;
// 0 means the job is complete and can be scored with mechApplyFix.
function mechApplyChunk(chunksLeft) {
  return chunksLeft > 0 ? chunksLeft - 1 : 0;
}
function mechApplyStrike(state) {
  state.strikes += 1;
  state.shiftOver = state.strikes >= 3;
  return state;
}
function mechApplyFix(state, piece, secondsOnJob) {
  state.score += mechScoreFor(piece, secondsOnJob);
  state.fixed += 1;
  state.master = state.fixed >= MECH_PIECES.length;
  return state;
}
function mechShuffle(arr, rand) {
  var a = arr.slice();
  var r = rand || Math.random;
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(r() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
/*MECH-LOGIC-END*/

function el(id) { return document.getElementById(id); }
var state = null;
var deck = [];
var current = null;
var dragging = false;
var extracted = false;
var piecePos = { x: 0, y: 0 };
var jobStart = 0;
var chunksLeft = 0;
var shiftStart = 0;
var timerId = null;
var muted = false;
var audioCtx = null;
var best = 0;
try { best = Number(localStorage.getItem('mixerMechanicBest') || 0) || 0; } catch (e) { best = 0; }

function fmtTime(sec) {
  var m = Math.floor(sec / 60); var s = Math.floor(sec % 60);
  return m + ':' + (s < 10 ? '0' : '') + s;
}
function renderCavities() {
  var stage = el('stage');
  var w = stage.clientWidth;
  var html = '';
  MECH_PIECES.forEach(function(p) {
    var done = state && state.doneIds[p.id];
    var active = current && current.id === p.id;
    var size = (p.r * 2 / 100) * w;
    html += '<div class="cavity' + (active ? ' active' : '') + (done ? ' done' : '') + '" style="left:' + p.x + '%;top:' + p.y + '%;width:' + size + 'px;height:' + size + 'px"><div class="gap"></div></div>';
  });
  el('cavities').innerHTML = html;
}
function placePiece() {
  var stage = el('stage');
  var piece = el('piece');
  var size = (MECH_PIECE_R * 2 / 100) * stage.clientWidth;
  piece.style.width = size + 'px';
  piece.style.height = size + 'px';
  piece.style.fontSize = Math.max(13, size * 0.5) + 'px';
  piece.style.left = piecePos.x + '%';
  piece.style.top = piecePos.y + '%';
}
function renderHud() {
  el('scoreLbl').textContent = state.score;
  el('fixedLbl').textContent = state.fixed + ' / 11';
  var strikes = '';
  for (var i = 0; i < 3; i++) strikes += i < state.strikes ? 'X' : '-';
  el('strikeLbl').textContent = strikes;
  el('bestLbl').textContent = best;
}
function msg(t) { el('gameMsg').textContent = t || ''; }
function newShift() {
  state = { score: 0, fixed: 0, strikes: 0, shiftOver: false, master: false, doneIds: {} };
  deck = mechShuffle(MECH_PIECES);
  current = null;
  chunksLeft = 0;
  dragging = false;
  extracted = false;
  shiftStart = Date.now();
  el('piece').classList.add('hidden');
  el('jobLbl').textContent = 'Draw a repair card to start your shift';
  el('payLbl').textContent = '11 jobs on the board. 3 strikes and your shift is over.';
  el('drawBtn').disabled = false;
  el('drawBtn').textContent = 'Draw repair card';
  msg('');
  renderHud();
  renderCavities();
  if (timerId) clearInterval(timerId);
  timerId = setInterval(function() {
    el('timeLbl').textContent = fmtTime((Date.now() - shiftStart) / 1000);
  }, 500);
  el('timeLbl').textContent = '0:00';
}
function drawCard() {
  if (!deck.length || state.shiftOver || state.master) return;
  current = deck.pop();
  chunksLeft = mechChunksFor(current);
  extracted = false;
  dragging = false;
  jobStart = Date.now();
  piecePos = { x: current.x, y: current.y };
  el('jobLbl').textContent = current.name;
  el('payLbl').textContent = current.chunks
    ? 'Pays ' + current.pay + ' loads. Hardened concrete in the drum — chip out all ' + current.chunks + ' chunks, one at a time, tightest hole on the truck.'
    : 'Pays ' + current.pay + ' loads. It is in the ' + current.spot + '. Pull it up and out, steady now.';
  el('drawBtn').disabled = true;
  var piece = el('piece');
  piece.textContent = current.chunks ? String(chunksLeft) : current.icon;
  piece.classList.toggle('chunk', !!current.chunks);
  piece.classList.remove('hidden');
  placePiece();
  renderCavities();
  msg(current.chunks ? 'Drag chunk 1 of ' + current.chunks + ' up through the opening, then down to the tray.' : 'Drag the part up through the opening, then down to the tray.');
}
function saveBest() {
  if (state.score > best) {
    best = state.score;
    try { localStorage.setItem('mixerMechanicBest', String(best)); } catch (e) {}
  }
  renderHud();
}
function endShift(won) {
  saveBest();
  current = null;
  el('piece').classList.add('hidden');
  el('drawBtn').disabled = true;
  var secs = (Date.now() - shiftStart) / 1000;
  if (won) {
    el('jobLbl').textContent = 'MASTER MECHANIC';
    el('payLbl').textContent = 'All 11 jobs fixed in ' + fmtTime(secs) + '. You earned ' + state.score + ' loads.';
    msg('Truck 314 rolls again because of you.');
  } else {
    el('jobLbl').textContent = 'Shift over';
    el('payLbl').textContent = 'Three strikes. You fixed ' + state.fixed + ' of 11 and earned ' + state.score + ' loads in ' + fmtTime(secs) + '.';
    msg('Clock out, shake your hands out, run it back.');
  }
  el('drawBtn').textContent = 'Draw repair card';
  renderCavities();
}
function buzz() {
  var stage = el('stage');
  stage.classList.remove('shake');
  void stage.offsetWidth;
  stage.classList.add('shake');
  el('hornFlash').classList.add('on');
  setTimeout(function() { el('hornFlash').classList.remove('on'); }, 500);
  if (navigator.vibrate) navigator.vibrate(220);
  if (!muted) {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      var o = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      o.type = 'square';
      o.frequency.value = 138;
      g.gain.setValueAtTime(0.22, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.42);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + 0.45);
    } catch (e) {}
  }
}
function strike() {
  dragging = false;
  el('piece').classList.remove('dragging');
  buzz();
  mechApplyStrike(state);
  renderHud();
  if (state.shiftOver) { endShift(false); return; }
  // part drops back into its cavity; same job stays on the card
  extracted = false;
  piecePos = { x: current.x, y: current.y };
  placePiece();
  msg('HORN. You touched the edge. Strike ' + state.strikes + ' of 3 — ' + (current.chunks ? 'the chunk drops back in the drum, ' + chunksLeft + ' still to chip out.' : 'same job, try again steadier.'));
}
function fixDone() {
  if (current.chunks) {
    chunksLeft = mechApplyChunk(chunksLeft);
    el('tray').classList.remove('hot');
    if (chunksLeft > 0) {
      var doneCount = current.chunks - chunksLeft;
      extracted = false;
      dragging = false;
      piecePos = { x: current.x, y: current.y };
      var pieceEl = el('piece');
      pieceEl.textContent = String(chunksLeft);
      placePiece();
      el('payLbl').textContent = 'Chipping the drum: ' + doneCount + ' of ' + current.chunks + ' chunks out. ' + chunksLeft + ' to go for ' + current.pay + ' loads.';
      msg('Chunk out and in the tray. Back in the drum — ' + chunksLeft + ' more, steady now.');
      return;
    }
  }
  var secs = (Date.now() - jobStart) / 1000;
  var earned = mechScoreFor(current, secs);
  mechApplyFix(state, current, secs);
  state.doneIds[current.id] = true;
  var name = current.name;
  current = null;
  dragging = false;
  el('piece').classList.add('hidden');
  el('piece').classList.remove('chunk');
  el('tray').classList.remove('hot');
  renderHud();
  renderCavities();
  if (state.master) { endShift(true); return; }
  el('jobLbl').textContent = name + ' — fixed';
  el('payLbl').textContent = 'Plus ' + earned + ' loads (speed bonus included). Draw the next card.';
  el('drawBtn').disabled = false;
  msg('Clean pull. That is how a mechanic does it.');
}
function stagePoint(evt) {
  var rect = el('stage').getBoundingClientRect();
  var x = (evt.clientX - rect.left) / rect.width * 100;
  var y = (evt.clientY - rect.top) / rect.height * 100;
  return { x: x, y: y };
}
function onDown(evt) {
  if (!current || state.shiftOver || state.master) return;
  var p = stagePoint(evt);
  if (mechDist(p.x, p.y, piecePos.x, piecePos.y) > MECH_PIECE_R + 4) return;
  dragging = true;
  el('piece').classList.add('dragging');
  if (el('stage').setPointerCapture && evt.pointerId !== undefined) {
    try { el('stage').setPointerCapture(evt.pointerId); } catch (e) {}
  }
  evt.preventDefault();
}
function onMove(evt) {
  if (!dragging || !current) return;
  var p = stagePoint(evt);
  if (el('tremorIn').checked && state.fixed >= 2) {
    var amp = 0.35 + state.fixed * 0.12;
    p.x += Math.sin(Date.now() / 47) * amp;
    p.y += Math.cos(Date.now() / 39) * amp;
  }
  piecePos = p;
  placePiece();
  el('tray').classList.toggle('hot', mechInTray(p.y));
  if (!extracted) {
    if (mechHitsEdge(p.x, p.y, current, MECH_PIECE_R)) { strike(); return; }
    if (mechIsOut(p.x, p.y, current, MECH_PIECE_R)) {
      extracted = true;
      msg('It is out. Now carry it to the parts tray and let go.');
    }
  }
  evt.preventDefault();
}
function onUp(evt) {
  if (!dragging || !current) return;
  dragging = false;
  el('piece').classList.remove('dragging');
  var p = stagePoint(evt);
  if (extracted && mechInTray(p.y)) { fixDone(); return; }
  if (!extracted) {
    piecePos = { x: current.x, y: current.y };
    placePiece();
    msg('Part settled back in. Pull it all the way up and out first.');
  } else {
    msg('Almost — drop it in the tray to finish the job.');
  }
  el('tray').classList.remove('hot');
}
el('stage').addEventListener('pointerdown', onDown);
el('stage').addEventListener('pointermove', onMove);
el('stage').addEventListener('pointerup', onUp);
el('stage').addEventListener('pointercancel', onUp);
el('drawBtn').onclick = drawCard;
el('restartBtn').onclick = newShift;
el('muteBtn').onclick = function() {
  muted = !muted;
  el('muteBtn').textContent = muted ? 'Sound: off' : 'Sound: on';
};
window.addEventListener('resize', function() { renderCavities(); if (current) placePiece(); });
newShift();
</script>
</body></html>`;
