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
    { name: "Believer", path: "./assets/believer.mp3" },
    { name: "Faded", path: "./assets/faded.mp3" },
    { name: "I was never there", path: "./assets/iwasneverthere.mp3" },
    { name: "Onekiss", path: "./assets/onekiss.mp3" },
    { name: "Naino wale ne", path: "./assets/nainowalene.mp3" },
    { name: "People", path: "./assets/people.mp3" },
];

module.exports = {
    screen,
    musics,
};
