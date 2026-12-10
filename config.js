const r = require("raylib");

const screen = () => {
    return {
        height: r.GetScreenHeight(),
        width: r.GetScreenWidth(),
        fps: 60,
        title: "Mini DJ",
    };
};

const leftTrack = {
    bar: {
        startX: 100,
        baseY: 400,
        barCount: 15,
        animationOffset: 0,
    },
    volume: {
        x: 1000,
        y: 350,
        font: 18,
        color: r.SKYBLUE,
    },
    playTime: {
        x: 1000,
        y: 375,
        font: 24,
        color: r.SKYBLUE,
    },
    placeholder: {
        dim: { x: 1000, y: 325, width: 180, height: 12 },
        color: r.DARKGRAY,
    },
    progressBar: {
        x: 1000,
        y: 325,
        width: 180,
        height: 12,
        color: r.SKYBLUE,
    },
    controllers: {
        previous: r.KEY_Q,
        next: r.KEY_W,
        volumeUp: r.KEY_A,
        volumeDown: r.KEY_D,
        skipForward: r.KEY_C,
        skipBackward: r.KEY_Z,
    },
};

const rightTrack = {
    bar: {
        startX: 100,
        baseY: 1000,
        barCount: 15,
        animationOffset: 2,
    },
    volume: {
        x: 1000,
        y: 750,
        font: 18,
        color: r.PINK,
    },
    playTime: {
        x: 1000,
        y: 775,
        font: 24,
        color: r.PINK,
    },
    placeholder: {
        dim: { x: 1000, y: 725, width: 180, height: 12 },
        color: r.DARKGRAY,
    },
    progressBar: {
        x: 1000,
        y: 725,
        width: 180,
        height: 12,
        color: r.PINK,
    },
    controllers: {
        previous: r.KEY_O,
        next: r.KEY_P,
        volumeUp: r.KEY_J,
        volumeDown: r.KEY_L,
        skipForward: r.KEY_M,
        skipBackward: r.KEY_B,
    },
};

const musics = [
    { name: "Zing Zing Zingat", path: "./assets/zingzing.mp3" },
    { name: "Believer", path: "./assets/believer.mp3" },
    { name: "Faded", path: "./assets/faded.mp3" },
    { name: "Onekiss", path: "./assets/onekiss.mp3" },
    { name: "Naino wale ne", path: "./assets/nainowalene.mp3" },
    { name: "People", path: "./assets/people.mp3" },
];

module.exports = {
    screen,
    musics,
    leftTrack,
    rightTrack,
};
