const wishBtn = document.getElementById('wish-btn');
const flames = document.querySelectorAll('.flame-3d');
const smokes = document.querySelectorAll('.smoke-wisp');
const wishFeedback = document.getElementById('wish-feedback');
const timerStatus = document.getElementById('timer-status');
const petalContainer = document.getElementById('petal-container');

let isBlown = false;
let isCounting = false;
let secondsLeft = 40;
let countdownInterval = null;

function releaseFloralDrift(count = 20) {
    if (!petalContainer) return;
    const blooms = ['🌷', '🌸', '🤍'];

    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const bloom = document.createElement('div');
            bloom.classList.add('petal');
            bloom.innerText = blooms[Math.floor(Math.random() * blooms.length)];

            bloom.style.left = Math.random() * 100 + 'vw';
            bloom.style.fontSize = (Math.random() * 0.6 + 1) + 'rem';
            bloom.style.animationDuration = (Math.random() * 3 + 4) + 's';

            petalContainer.appendChild(bloom);

            setTimeout(() => {
                bloom.remove();
            }, 7200);
        }, i * 110);
    }
}

function blowOutCandles() {
    clearInterval(countdownInterval);
    isCounting = false;
    isBlown = true;

    flames.forEach(flame => flame.classList.add('blown'));
    smokes.forEach(smoke => {
        smoke.classList.remove('puff');
        void smoke.offsetWidth;
        smoke.classList.add('puff');
    });

    if (timerStatus) timerStatus.innerText = 'Wish made! Candles are out ✨';
    if (wishFeedback) wishFeedback.classList.remove('hidden');
    if (wishBtn) wishBtn.innerText = 'Relight Candles 🕯️';
    releaseFloralDrift(32);
}

function startWishCountdown() {
    clearInterval(countdownInterval);
    isCounting = true;
    secondsLeft = 40;
    if (timerStatus) timerStatus.innerText = `Close your eyes & make your wish... ${secondsLeft}s left`;
    if (wishBtn) wishBtn.innerText = 'Counting Down (40s)... 🕯️';

    countdownInterval = setInterval(() => {
        secondsLeft -= 1;
        if (secondsLeft > 0) {
            if (timerStatus) timerStatus.innerText = `Close your eyes & make your wish... ${secondsLeft}s left`;
            if (wishBtn) wishBtn.innerText = `Counting Down (${secondsLeft}s)... 🕯️`;
        } else {
            blowOutCandles();
        }
    }, 1000);
}

if (wishBtn && flames.length > 0) {
    wishBtn.addEventListener('click', () => {
        if (!isBlown && !isCounting) {
            startWishCountdown();
        } else if (isBlown) {
            flames.forEach(flame => flame.classList.remove('blown'));
            if (wishFeedback) wishFeedback.classList.add('hidden');
            if (timerStatus) timerStatus.innerText = 'Ready when you are — 40s wish timer';
            wishBtn.innerText = 'Start 40s Wish & Blow Out ✨';
            isBlown = false;
        }
    });
}

window.addEventListener('load', () => {
    releaseFloralDrift(14);
});