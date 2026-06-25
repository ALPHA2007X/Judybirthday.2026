// =========================
// Elements
// =========================
const intro = document.getElementById("intro");
const welcome = document.getElementById("welcome");
const mainContent = document.getElementById("mainContent");
const ending = document.getElementById("ending");

const countdown = document.getElementById("countdown");
const welcomeText = document.getElementById("welcomeText");
const openGift = document.getElementById("openGift");

const arabicBtn = document.getElementById("arabicBtn");
const englishBtn = document.getElementById("englishBtn");
const arabicPage = document.getElementById("arabicPage");
const englishPage = document.getElementById("englishPage");

const playMusic = document.getElementById("playMusic");
const pauseMusic = document.getElementById("pauseMusic");
const music = document.getElementById("birthdayMusic");
const heartsContainer = document.getElementById("hearts-container");

// =========================
// Message Typing Setup
// =========================
const savedMessages = new Map();
const typedMessages = new Set();
const typingTimers = new Map();

["arabicMessage","englishMessage"].forEach((id) => {
const element = document.getElementById(id);
savedMessages.set(id, element.textContent.trim());
element.textContent = "";
});

function typeElement(id,speed){
const element = document.getElementById(id);
const text = savedMessages.get(id);

if(!element || !text || typedMessages.has(id) || typingTimers.has(id)){
return;
}

let i = 0;
element.textContent = "";

const typing = setInterval(() => {
element.textContent += text.charAt(i);
i++;

if(i >= text.length){
clearInterval(typing);
typingTimers.delete(id);
typedMessages.add(id);
}
},speed);

typingTimers.set(id,typing);
}

// =========================
// Countdown
// =========================
let count = 5;
countdown.textContent = count;

const countdownInterval = setInterval(() => {
count--;

if(count > 0){
countdown.textContent = count;
return;
}

clearInterval(countdownInterval);
intro.classList.add("hidden");
welcome.classList.remove("hidden");
typeWelcomeMessage();
},1000);

// =========================
// Typewriter Welcome
// =========================
const welcomeMessage = "في يوم 26 يونيو، الدنيا كسبت شخص مميز جدًا اسمه جودي ❤️";

function typeWelcomeMessage(){
let i = 0;
welcomeText.textContent = "";

const typing = setInterval(() => {
welcomeText.textContent += welcomeMessage.charAt(i);
i++;

if(i >= welcomeMessage.length){
clearInterval(typing);
}
},50);
}

// =========================
// Open Gift
// =========================
openGift.addEventListener("click",() => {
welcome.classList.add("hidden");
mainContent.classList.remove("hidden");
ending.classList.remove("hidden");

mainContent.scrollIntoView({
behavior:"smooth",
block:"start"
});

startMusic();
launchFireworks();
typeElement("arabicMessage",15);
});

// =========================
// Language Switch
// =========================
function switchLanguage(language){
const arabicActive = language === "arabic";

arabicPage.classList.toggle("active",arabicActive);
englishPage.classList.toggle("active",!arabicActive);

arabicBtn.classList.toggle("is-active",arabicActive);
englishBtn.classList.toggle("is-active",!arabicActive);

arabicBtn.setAttribute("aria-pressed",String(arabicActive));
englishBtn.setAttribute("aria-pressed",String(!arabicActive));

typeElement(arabicActive ? "arabicMessage" : "englishMessage",15);
}

arabicBtn.classList.add("is-active");
arabicBtn.addEventListener("click",() => switchLanguage("arabic"));
englishBtn.addEventListener("click",() => switchLanguage("english"));

// =========================
// Music Controls
// =========================
function startMusic(){
music.volume = 0.55;
const playRequest = music.play();

if(playRequest && typeof playRequest.catch === "function"){
playRequest.catch(() => {
// The page still works if music.mp3 is missing or the browser blocks playback.
});
}
}

playMusic.addEventListener("click",startMusic);

pauseMusic.addEventListener("click",() => {
music.pause();
});

// =========================
// Floating Hearts
// =========================
let lastHeartAt = 0;

document.addEventListener("pointermove",(event) => {
const now = Date.now();

if(now - lastHeartAt < 70){
return;
}

lastHeartAt = now;

const heart = document.createElement("div");
heart.classList.add("heart");
heart.textContent = Math.random() > .35 ? "❤️" : "💗";
heart.style.left = `${event.clientX}px`;
heart.style.top = `${event.clientY}px`;
heart.style.fontSize = `${18 + Math.random() * 12}px`;

heartsContainer.appendChild(heart);

setTimeout(() => {
heart.remove();
},3000);
});

// =========================
// Fireworks
// =========================
function launchFireworks(){
const existingCanvas = document.getElementById("fireworks");

if(existingCanvas){
existingCanvas.remove();
}

const canvas = document.createElement("canvas");
canvas.id = "fireworks";
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");
let particles = [];
let running = true;
let animationFrameId = null;

function resizeCanvas(){
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
}

resizeCanvas();

class Particle{
constructor(x,y){
this.x = x;
this.y = y;
this.radius = Math.random() * 3 + 2;
this.dx = (Math.random() - 0.5) * 8;
this.dy = (Math.random() - 0.5) * 8;
this.alpha = 1;
this.color = `hsl(${Math.random() * 360},100%,64%)`;
}

draw(){
ctx.save();
ctx.globalAlpha = this.alpha;
ctx.beginPath();
ctx.arc(this.x,this.y,this.radius,0,Math.PI * 2);
ctx.fillStyle = this.color;
ctx.fill();
ctx.restore();
}

update(){
this.x += this.dx;
this.y += this.dy;
this.dy += 0.018;
this.alpha -= 0.012;
this.draw();
}
}

function createExplosion(){
const x = Math.random() * canvas.width;
const y = Math.random() * canvas.height * 0.5;

for(let i = 0;i < 120;i++){
particles.push(new Particle(x,y));
}
}

const fireworkInterval = setInterval(createExplosion,700);
window.addEventListener("resize",resizeCanvas);
createExplosion();

function animate(){
if(!running){
return;
}

ctx.clearRect(0,0,canvas.width,canvas.height);

for(let i = particles.length - 1;i >= 0;i--){
particles[i].update();

if(particles[i].alpha <= 0){
particles.splice(i,1);
}
}

animationFrameId = requestAnimationFrame(animate);
}

animate();

setTimeout(() => {
clearInterval(fireworkInterval);

setTimeout(() => {
running = false;
cancelAnimationFrame(animationFrameId);
window.removeEventListener("resize",resizeCanvas);
canvas.remove();
},4200);
},7000);
}

// =========================
// Ending Reveal
// =========================
const endingObserver = new IntersectionObserver((entries) => {
entries.forEach((entry) => {
if(entry.isIntersecting){
ending.classList.add("visible");
}
});
},{
threshold:.35
});

endingObserver.observe(ending);
