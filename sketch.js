const r = require("raylib");
const config = require("./config");

const running = () => {
    return !r.WindowShouldClose();
};

const initializeWindow = ({ width, height, fps, title }) => {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(width, height, title);
    r.SetTargetFPS(fps);
};

const setup = () => {
    const screen = config.screen();
    const musics = config.musics;

    const current = 0;
    const next = 1;
    initializeWindow(screen);
    const song1 = r.LoadMusicStream(musics[current].path);
    const song2 = r.LoadMusicStream(musics[next].path);

    return {
        screen,

        songs: {
            song1,
            song2,
        },
    };
};

const update = () => {};

const draw = (world) => {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    r.DrawRectangle(10, 10, 100, 100, r.WHITE);

    r.EndDrawing();
};
const teardown = () => {
    return r.CloseWindow();
};

module.exports = {
    setup,
    draw,
    update,
    running,
    teardown,
};
