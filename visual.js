const r = require("raylib");
let time = 0;

const drawVisualizer = function (
    { startX, baseY, barCount, animationOffset },
    isPaused,
) {
    const barWidth = 45;
    const gap = 15;
    time += r.GetFrameTime();

    if (isPaused) {
        time = r.GetFrameTime();
    }

    for (let i = 0; i < barCount; i++) {
        const wave = Math.sin(time * 1 + i * 0.3 + animationOffset);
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

const drawInstructions = () => {
    r.DrawText(
        "Instructions\n\n[Left Arrow] : Fade Second Song\n[Right Arrow] : Fade First Song\n[SPACE] : Pause\n\nFirst Song\n[Q] : Previous\n[W] : Next\n[A] : Decrease\n[D] : Increase\n[Z] : Move -10 sec\n[C] : Move +10 sec\n\nSecond Song\n[O] : Previous\n[P] : Next\n[J] : Decrease\n[L] : Increase\n[M] : Move +10 sec\n[B] : Move -10 sec",
        1350,
        300,
        23,
        r.WHITE,
    );
};

const drawCrossfader = (crossfader) => {
    const startX = 1000;
    const endX = 1330;
    const sliderY = 500;

    const sliderWidth = endX - startX;

    r.DrawRectangle(startX, sliderY - 4, sliderWidth, 8, r.DARKGRAY);

    r.DrawLine(
        startX + sliderWidth / 2,
        sliderY - 12,
        startX + sliderWidth / 2,
        sliderY + 12,
        r.GRAY,
    );

    const knobX = startX + sliderWidth * crossfader;

    r.DrawCircle(knobX, sliderY, 10, r.WHITE);

    r.DrawText("A", startX, 510, 16, r.SKYBLUE);
    r.DrawText("B", endX - 10, 510, 16, r.PINK);

    r.DrawText(
        "Crossfader: " + Math.round(crossfader * 100) + "%",
        startX + sliderWidth / 4,
        520,
        18,
        r.WHITE,
    );
};

const createParticles = (numberOfParticles) => {
    const colors = [r.PINK, r.PURPLE, r.SKYBLUE, r.YELLOW, r.ORANGE, r.LIME];
    const particles = [];

    for (let i = 0; i < numberOfParticles; i++) {
        particles.push({
            x: Math.random() * r.GetScreenWidth(),
            y: Math.random() * r.GetScreenHeight(),
            radius: r.GetRandomValue(1, 2),
            color: colors[r.GetRandomValue(0, colors.length - 1)],
            velocity: 0.2,
        });
    }

    return particles;
};

const drawParticles = (particles) => {
    particles.forEach((particle) => {
        r.DrawCircle(particle.x, particle.y, particle.radius, particle.color);
    });
};

const drawTrackStats = (trackData, track) => {
    const { playTime, volume, placeholder, progressBar } = trackData;

    r.DrawText(
        "Volume : " + Math.round(track.volume * 100) + "%",
        volume.x,
        volume.y,
        volume.font,
        volume.color,
    );

    r.DrawText(
        `Time: ${Math.round(
            r.GetMusicTimePlayed(track.music),
        )} / ${Math.round(r.GetMusicTimeLength(track.music))} sec `,
        playTime.x,
        playTime.y,
        playTime.font,
        playTime.color,
    );
    r.DrawRectangleRec(placeholder.dim, r.DARKGRAY);
    r.DrawRectangle(
        progressBar.x,
        progressBar.y,
        progressBar.width * track.volume,
        progressBar.height,
        progressBar.color,
    );
};

const drawMusicsName = (musics, leftTrack, rightTrack) => {
    r.DrawText(
        `${musics.at(leftTrack.index).name} x ${musics.at(rightTrack.index).name}`,
        300,
        500,
        36,
        r.WHITE,
    );
};

const moveParticles = (particles) => {
    particles.forEach((particle) => {
        particle.x += particle.velocity;
        particle.y += particle.velocity;
    });
};

module.exports = {
    drawVisualizer,
    drawInstructions,
    drawCrossfader,
    createParticles,
    drawParticles,
    drawTrackStats,
    drawMusicsName,
    moveParticles,
};
