const r = require("raylib");

const screen = () => {
    return {
        height: r.GetScreenHeight(),
        width: r.GetScreenWidth(),
        fps: 60,
        title: "Mini DJ",
    };
};

const musics = [
    { name: "Zing Zing Zingat", path: "./assets/zingzing.mp3" },
    { name: "Believer", path: "./assets/believer.mp3" },
    { name: "Faded", path: "./assets/faded.mp3" },
    { name: "Onekiss", path: "./assets/onekiss.mp3" },
    { name: "Naino wale ne", path: "./assets/nainowalene.mp3" },
    { name: "People", path: "./assets/people.mp3" },
];

const leftTrackControllers = {
    previous: r.KEY_Q,
    next: r.KEY_W,
    volumeUp: r.KEY_A,
    volumeDown: r.KEY_D,
    skipForward: r.KEY_C,
    skipBackward: r.KEY_Z,
};

const rightTrackControllers = {
    previous: r.KEY_O,
    next: r.KEY_P,
    volumeUp: r.KEY_J,
    volumeDown: r.KEY_L,
    skipForward: r.KEY_M,
    skipBackward: r.KEY_B,
};

module.exports = {
    screen,
    musics,
    leftTrackControllers,
    rightTrackControllers,
};
