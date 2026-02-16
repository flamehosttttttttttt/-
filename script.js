let step = 0;
const mainBox = document.getElementById("main-box");
const questionText = document.getElementById("question-text");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const valentineName = document.getElementById("valentine-name");

valentineName.textContent = CONFIG.valentineName;
document.title = CONFIG.pageTitle;

const bgMusic = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");
bgMusic.src = CONFIG.music.musicUrl;
bgMusic.volume = CONFIG.music.volume;

if(CONFIG.music.enabled && CONFIG.music.autoplay) bgMusic.play().catch(()=>{});

musicBtn.textContent = CONFIG.music.startText;
musicBtn.onclick = () => {
    if(bgMusic.paused){
        bgMusic.play();
        musicBtn.textContent = CONFIG.music.stopText;
    } else {
        bgMusic.pause();
        musicBtn.textContent = CONFIG.music.startText;
    }
};

function showStep() {
    if(step === 0){
        questionText.textContent = CONFIG.first.text;
        yesBtn.textContent = CONFIG.first.yesBtn;
        noBtn.textContent = CONFIG.first.noBtn;
    } else if(step === 1){
        questionText.textContent = CONFIG.second.text;
        yesBtn.textContent = CONFIG.second.startText;
        noBtn.textContent = CONFIG.second.nextBtn;
    } else if(step === 2){
        questionText.textContent = CONFIG.third.text;
        yesBtn.textContent = CONFIG.third.yesBtn;
        noBtn.textContent = CONFIG.third.noBtn;
    } else {
        questionText.textContent = "🎉 Thank you! 🎉";
        yesBtn.style.display = "none";
        noBtn.style.display = "none";
    }
}

yesBtn.onclick = () => {
    step++;
    showStep();
};

noBtn.onclick = () => {
    if(step===0){
        alert(CONFIG.first.secretAnswer);
    } else {
        step++;
        showStep();
    }
};

showStep();
