const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const pauseBtn = document.getElementById("pause");
const forwardBtn = document.getElementById("forward");
const backwardBtn = document.getElementById("backward");
const muteBtn = document.getElementById("mute");
const loopBtn = document.getElementById("loop");
const volumeSlider = document.getElementById("volume");

playBtn.onclick = () => audio.play();
pauseBtn.onclick = () => audio.pause();

volumeSlider.oninput = function () {
    audio.volume = this.value;
};

muteBtn.onclick = function () {
    audio.muted = !audio.muted;
    muteBtn.textContent = audio.muted ? "Unmute" : "Mute";
};

loopBtn.onclick = function () {
    audio.loop = !audio.loop;
    loopBtn.textContent = audio.loop ? "Loop: On" : "Loop: Off";
};

forwardBtn.onclick = () => audio.currentTime += 10;
backwardBtn.onclick = () => audio.currentTime -= 10;