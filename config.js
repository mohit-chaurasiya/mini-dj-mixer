const screen = () => {
    return {
        height: 700,
        width: 800,
        fps: 60,
        title: "Mini DJ",
    };
};

const musics = [
    { name: "believer", path: "./assets/believer.mp3" },
    { name: "faded", path: "./assets/faded.mp3" },
    { name: "iwasneverther", path: "./assets/iwasneverthere.mp3" },
];

module.exports = {
    screen,
    musics,
};
