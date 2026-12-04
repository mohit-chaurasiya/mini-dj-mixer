const r = require("raylib");
const config = require("./config");

const running = () => {
    return !r.WindowShouldClose();
};

const initializeWindow = ({ width, height, fps, title }) => {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(width, height, title);
    r.InitAudioDevice();

    r.SetTargetFPS(fps);
};

const setup = () => {
    const screen = config.screen();
    const musics = config.musics;

    const current = 0;
    const next = 1;

    initializeWindow(screen);

    const song1 = r.LoadMusicStream("./assets/believer.mp3");
    const song2 = r.LoadMusicStream(musics[next].path);

    let isPause = false;

    console.log("in", song1);

    r.PlayMusicStream(song1);
    r.PlayMusicStream(song2);
    return {
        screen,

        songs: {
            song1,
            song2,
        },
        currentSong: {
            current,
            volume: 0.1,
        },
        nextSong: {
            current,
            volume: 0.5,
        },

        isPause,
    };
};

const update = (world) => {
    const { songs, currentSong, nextSong } = world;
    const { song1, song2 } = songs;

    const time = r.GetFrameTime();
    if (r.IsKeyPressed(r.KEY_A)) {
        currentSong.volume -= Math.abs(time);
    }
    if (r.IsKeyPressed(r.KEY_D)) {
        currentSong.volume += Math.abs(time);
    }

    if (r.IsKeyPressed(r.KEY_J)) {
        nextSong.volume -= Math.abs(time);
    }
    if (r.IsKeyPressed(r.KEY_L)) {
        nextSong.volume += Math.abs(time);
    }

    r.UpdateMusicStream(song1);
    r.UpdateMusicStream(song2);

    r.SetMusicVolume(song1, currentSong.volume);
    r.SetMusicVolume(song2, nextSong.volume);

    if (r.IsKeyPressed(r.KEY_SPACE)) {
        world.isPause = !world.isPause;
        if (world.isPause) {
            r.PauseMusicStream(song1);
            r.PauseMusicStream(song2);
        } else {
            r.ResumeMusicStream(song1);
            r.ResumeMusicStream(song2);
        }
    }
};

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
