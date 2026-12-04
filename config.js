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
    { name: "believer", path: "./assets/believer.mp3" },
    { name: "faded", path: "./assets/faded.mp3" },
    { name: "iwasneverther", path: "./assets/iwasneverthere.mp3" },
    { name: "onekiss", path: "./assets/onekiss.mp3" },
    { name: "nainowalene", path: "./assets/nainowalene.mp3" },
    { name: "people", path: "./assets/people.mp3" },
];

module.exports = {
    screen,
    musics,
};
