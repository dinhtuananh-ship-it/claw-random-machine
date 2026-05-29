const startBtn =
document.getElementById("startBtn");

const shuffleNamesBtn =
document.getElementById("shuffleNamesBtn");

const soundToggleBtn =
document.getElementById("soundToggleBtn");

const textarea =
document.getElementById("names");

const itemsContainer =
document.getElementById("itemsContainer");

const claw =
document.getElementById("claw");

const machine =
document.querySelector(".machine");

const winnerPopup =
document.getElementById("winnerPopup");

const popupName =
document.getElementById("popupName");

const closePopup =
document.getElementById("closePopup");



const bgMusic =
document.getElementById("bgMusic");

const clickSound =
document.getElementById("clickSound");

const grabSound =
document.getElementById("grabSound");

const winSound =
document.getElementById("winSound");



let soundEnabled = true;

let musicStarted = false;

let balls = [];

let isPlaying = false;



const colors = [
    "#ff4d4d",
    "#ffcc00",
    "#00ccff",
    "#00d68f",
    "#cc66ff",
    "#ff66cc",
    "#66a3ff",
    "#ff884d"
];



bgMusic.volume = 0.25;



document.addEventListener(
    "click",
    () => {

        if (
            !musicStarted &&
            soundEnabled
        ) {

            bgMusic.play();

            musicStarted = true;

        }

    },
    { once: true }
);



soundToggleBtn.onclick = () => {

    soundEnabled = !soundEnabled;

    if (soundEnabled) {

        soundToggleBtn.innerText =
            "🔊 ÂM THANH";

        bgMusic.play();

    } else {

        soundToggleBtn.innerText =
            "🔇 TẮT ÂM";

        bgMusic.pause();

    }

};



startBtn.onclick = () => {

    playSound(clickSound);

    const list =
        textarea.value
        .split("\n")
        .map(item => item.trim())
        .filter(item => item !== "");

    createBalls(list);

};



shuffleNamesBtn.onclick = () => {

    playSound(clickSound);

    let names =
        textarea.value
        .split("\n")
        .map(item => item.trim())
        .filter(item => item !== "");

    for (
        let i = names.length - 1;
        i > 0;
        i--
    ) {

        const j =
            Math.floor(
                Math.random() * (i + 1)
            );

        [names[i], names[j]] =
        [names[j], names[i]];

    }

    textarea.value =
        names.join("\n");

};



function createBalls(list) {

    itemsContainer.innerHTML = "";

    balls = [];

    list.forEach((name) => {

        const ball =
            document.createElement("div");

        ball.classList.add("ball");

        ball.dataset.name = name;

        const color =
            colors[
                Math.floor(
                    Math.random() * colors.length
                )
            ];

        ball.style.background = color;

        const x =
            Math.random() * 90;

        const y =
            Math.random() * 65;

        ball.style.left = `${x}%`;

        ball.style.top = `${y}%`;

        ball.style.zIndex =
            Math.floor(
                Math.random() * 100
            );

        itemsContainer.appendChild(ball);

        balls.push(ball);

    });

}



machine.onmousemove = (e) => {

    if (isPlaying) return;

    const rect =
        machine.getBoundingClientRect();

    const x =
        e.clientX - rect.left;

    claw.style.left = `${x}px`;

};



machine.onclick = (e) => {

    if (isPlaying) return;

    if (balls.length === 0) return;

    isPlaying = true;

    playSound(grabSound);

    const rect =
        machine.getBoundingClientRect();

    const clickX =
        e.clientX - rect.left;

    claw.style.left =
        `${clickX}px`;

    let nearestBall = null;

    let nearestDistance = Infinity;

    balls.forEach((ball) => {

        const ballRect =
            ball.getBoundingClientRect();

        const ballX =
            ballRect.left -
            rect.left +
            ballRect.width / 2;

        const distance =
            Math.abs(clickX - ballX);

        if (distance < nearestDistance) {

            nearestDistance =
                distance;

            nearestBall = ball;

        }

    });



    if (!nearestBall) {

        isPlaying = false;

        return;

    }



    const winner =
        nearestBall.dataset.name;



    setTimeout(() => {

        claw.style.top = "260px";

    }, 200);



    setTimeout(() => {

        nearestBall.style.left =
            `${clickX - 55}px`;

        nearestBall.style.top =
            "180px";

        nearestBall.style.zIndex =
            "99999";

    }, 1800);



    setTimeout(() => {

        claw.style.top = "0px";

        nearestBall.style.top =
            "-20px";

    }, 3200);



    setTimeout(() => {

        nearestBall.innerText =
            winner;

        nearestBall.style.fontSize =
            "18px";

        popupName.innerText =
            winner;

        winnerPopup.classList.add("show");

        playSound(winSound);

    }, 5000);



    setTimeout(() => {

        isPlaying = false;

    }, 5500);

};



closePopup.onclick = () => {

    winnerPopup.classList.remove("show");

};



function playSound(sound) {

    if (!soundEnabled) return;

    sound.currentTime = 0;

    sound.play();

}