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

const changeSongA = (world, directon, song1, musics) => {
    r.StopMusicStream(song1);
    r.UnloadMusicStream(song1);

    world.current = (world.current + directon) % musics.length;
    world.song1 = r.LoadMusicStream(musics.at(world.current).path);

    r.PlayMusicStream(world.song1);
};

const changeSongB = (world, directon, song, musics) => {
    r.StopMusicStream(song);
    r.UnloadMusicStream(song);

    world.next = (world.next + directon) % musics.length;
    world.song2 = r.LoadMusicStream(musics.at(world.next).path);

    r.PlayMusicStream(world.song2);
};

const setup = () => {
    const screen = config.screen();
    const musics = config.musics;

    let current = 0;
    const next = 1;

    initializeWindow(screen);

    const song1 = r.LoadMusicStream(musics.at(current).path);
    const song2 = r.LoadMusicStream(musics.at(next).path);

    r.PlayMusicStream(song1);
    r.PlayMusicStream(song2);

    let isPause = false;

    return {
        musics,
        screen,
        current,
        next,
        song1,
        song2,
        currentSong: {
            volume: 0.5,
        },
        nextSong: {
            next,
            volume: 0.5,
        },

        isPause,
    };
};

const handleFirstSong = (musics, world, currentSong, time, songA) => {
    if (r.IsKeyPressed(r.KEY_Q)) {
        changeSongA(world, -1, songA, musics);
    }
    if (r.IsKeyPressed(r.KEY_W)) {
        changeSongA(world, 1, songA, musics);
    }

    if (r.IsKeyPressed(r.KEY_A)) {
        currentSong.volume -= Math.abs(time);
    }
    if (r.IsKeyPressed(r.KEY_D)) {
        currentSong.volume += Math.abs(time);
    }
};

const handleSecondSong = (musics, world, nextSong, time, songB) => {
    if (r.IsKeyPressed(r.KEY_O)) {
        changeSongB(world, -1, songB, musics);
    }
    if (r.IsKeyPressed(r.KEY_P)) {
        changeSongB(world, 1, songB, musics);
    }

    if (r.IsKeyPressed(r.KEY_J)) {
        nextSong.volume -= Math.abs(time);
    }
    if (r.IsKeyPressed(r.KEY_L)) {
        nextSong.volume += Math.abs(time);
    }
};

const update = (world) => {
    const { musics, song1, song2, currentSong, nextSong } = world;

    const time = r.GetFrameTime();

    handleFirstSong(musics, world, currentSong, time, song1);
    handleSecondSong(musics, world, nextSong, time, song2);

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
