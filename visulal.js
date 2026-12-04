const r = require("raylib");
let time = 0;

const drawVisualizer = function (startX, baseY, barCount, animationOffset) {
    const barWidth = 45;
    const gap = 15;
    time += r.GetFrameTime();

    for (let i = 0; i < barCount; i++) {
        const wave = Math.sin(time * 5 + i * 0.3 + animationOffset);
        const height = 190 + Math.abs(wave) * 150;

        const x = startX + i * (barWidth + gap);
        const y = baseY - height;

        r.DrawRectangle(
            x,
            y,
            barWidth,
            height,
            animationOffset === 0 ? r.SKYBLUE : r.PINK,
        );
    }
};

const keys = () => {
    r.DrawText(
        "Instructions\n[SPACE] : Pause\nFirst Song\n[O] : Previous\n[P] : Next\n[A] : Decrease\n[D] : Increase\nSecond Song\n[Q] : Previous\n[W] : Next\n[J] : Decrease\n[L] : Increase",
        1500,
        600,
        23,
        r.WHITE,
    );
};

module.exports = {
    drawVisualizer,
    keys,
};
