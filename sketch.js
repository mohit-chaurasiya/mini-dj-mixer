const r = require("raylib");
const config = require("./config");

const {
    createParticles,
    drawParticles,
    drawVisualizer,
    keys,
    drawCrossfader,
} = require("./visual");

const running = () => {
    return !r.WindowShouldClose();
};

const initializeWindow = ({ width, height, fps, title }) => {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(width, height, title);
    r.InitAudioDevice();

    r.SetTargetFPS(fps);
};

const changeSongA = (world, directon, leftSong, musics, currentSong) => {
    r.StopMusicStream(leftSong);
    r.UnloadMusicStream(leftSong);

    world.leftSongIndex = (world.leftSongIndex + directon) % musics.length;
    world.leftSong = r.LoadMusicStream(musics.at(world.leftSongIndex).path);
    const outputVolume = currentSong.volume * (1 - world.crossFader);

    r.SetMusicVolume(world.leftSong, outputVolume);

    r.PlayMusicStream(world.leftSong);
};

const changeSongB = (world, directon, song, musics, nextSong) => {
    r.StopMusicStream(song);
    r.UnloadMusicStream(song);

    world.rightSongIndex = (world.rightSongIndex + directon) % musics.length;
    world.rightSong = r.LoadMusicStream(musics.at(world.rightSongIndex).path);

    r.PlayMusicStream(world.rightSong);
    const outputVolume = nextSong.volume * world.crossFader;

    r.SetMusicVolume(world.rightSong, outputVolume);
};

const setup = () => {
    const screen = config.screen();
    const musics = config.musics;

    const leftSongIndex = 0;
    const rightSongIndex = 1;

    const particles = createParticles();

    initializeWindow(screen);

    const leftSong = r.LoadMusicStream(musics.at(leftSongIndex).path);
    const rightSong = r.LoadMusicStream(musics.at(rightSongIndex).path);

    r.PlayMusicStream(leftSong);
    r.PlayMusicStream(rightSong);

    return {
        musics,
        time: 0,
        screen,
        leftSong,
        rightSong,
        leftSongIndex,
        rightSongIndex,
        crossFader: 0.5,
        currentSong: {
            volume: 0.5,
        },
        nextSong: {
            rightSongIndex,
            volume: 0.5,
        },

        isPaused: false,
        particles,
    };
};

const handleSong = (
    changeSong,
    musics,
    world,
    songIndex,
    controller,
    time,
    song,
) => {
    if (r.IsKeyPressed(controller.previous)) {
        changeSong(world, -1, song, musics, songIndex);
    }
    if (r.IsKeyPressed(controller.next)) {
        changeSong(world, 1, song, musics, songIndex);
    }

    if (r.IsKeyPressed(controller.volumeUp)) {
        songIndex.volume -= Math.abs(time);
    }
    if (r.IsKeyPressed(controller.volumeDown)) {
        songIndex.volume += Math.abs(time);
    }
};

const jumpToNextPosition = (song, direction) => {
    r.SeekMusicStream(song, r.GetMusicTimePlayed(song) + direction);
};

const update = (world) => {
    const { screen, musics, leftSong, rightSong, currentSong, nextSong } =
        world;

    const time = r.GetFrameTime();

    handleSong(
        changeSongA,
        musics,
        world,
        currentSong,
        config.leftSongControllers,
        time,
        leftSong,
    );
    handleSong(
        changeSongB,
        musics,
        world,
        nextSong,
        config.rightSongControllers,
        time,
        rightSong,
    );

    if (r.IsKeyDown(r.KEY_LEFT)) {
        world.crossFader -= time;
    }

    if (r.IsKeyDown(r.KEY_RIGHT)) {
        world.crossFader += time;
    }

    if (!world.isPaused) {
        world.particles.forEach((particle) => {
            particle.x += 0.2;
            particle.y += 0.2;
        });
    }

    if (r.IsKeyPressed(r.KEY_C)) {
        jumpToNextPosition(leftSong, 10);
    }
    if (r.IsKeyPressed(r.KEY_Z)) {
        jumpToNextPosition(leftSong, -10);
    }
    if (r.IsKeyPressed(r.KEY_B)) {
        jumpToNextPosition(rightSong, -10);
    }
    if (r.IsKeyPressed(r.KEY_M)) {
        jumpToNextPosition(rightSong, 10);
    }

    world.time += 1 / screen.fps;

    if (Math.floor(world.time) % 5 === 0 && !world.isPaused) {
        world.particles = createParticles();
    }

    currentSong.volume = Math.max(0, Math.min(1, currentSong.volume));
    nextSong.volume = Math.max(0, Math.min(1, nextSong.volume));
    world.crossFader = Math.max(0, Math.min(1, world.crossFader));

    const finalVolumeA = currentSong.volume * (1 - world.crossFader);
    const finalVolumeB = nextSong.volume * world.crossFader;

    r.UpdateMusicStream(leftSong);
    r.UpdateMusicStream(rightSong);

    r.SetMusicVolume(leftSong, finalVolumeA);
    r.SetMusicVolume(rightSong, finalVolumeB);

    if (r.IsKeyPressed(r.KEY_SPACE)) {
        world.isPaused = !world.isPaused;
        if (world.isPaused) {
            r.PauseMusicStream(leftSong);
            r.PauseMusicStream(rightSong);
        } else {
            r.ResumeMusicStream(leftSong);
            r.ResumeMusicStream(rightSong);
        }
    }
};

const draw = (world) => {
    const { currentSong, nextSong, musics } = world;

    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    drawParticles(world.particles);

    drawVisualizer(100, 400, 15, 0, world.isPaused);
    drawVisualizer(100, 1000, 15, 2, world.isPaused);
    drawCrossfader(world.crossFader);

    r.DrawText(
        `${musics.at(world.leftSongIndex).name} x ${musics.at(world.rightSongIndex).name}`,
        300,
        500,
        36,
        r.WHITE,
    );

    r.DrawText(
        "Volume A: " + Math.round(currentSong.volume * 100) + "%",
        1000,
        350,
        18,
        r.SKYBLUE,
    );

    r.DrawText(
        `Song A: ${Math.round(
            r.GetMusicTimePlayed(world.leftSong),
        )} / ${Math.round(r.GetMusicTimeLength(world.leftSong))} sec `,
        1000,
        375,
        24,
        r.SKYBLUE,
    );
    r.DrawRectangle(1000, 325, 180, 12, r.DARKGRAY);
    r.DrawRectangle(1000, 325, 180 * currentSong.volume, 12, r.SKYBLUE);

    r.DrawText(
        "Volume B: " + Math.round(nextSong.volume * 100) + "%",
        1000,
        750,
        18,
        r.PINK,
    );
    r.DrawRectangle(1000, 725, 180, 12, r.DARKGRAY);
    r.DrawRectangle(1000, 725, 180 * nextSong.volume, 12, r.PINK);
    r.DrawText(
        `Song B: ${Math.round(r.GetMusicTimePlayed(world.rightSong))} / ${Math.round(r.GetMusicTimeLength(world.rightSong))}  sec `,

        1000,
        775,
        24,
        r.PINK,
    );

    keys();

    r.EndDrawing();
};
const teardown = (world) => {
    r.CloseWindow();
    r.StopMusicStream(world.leftSong);
    r.UnloadMusicStream(world.leftSong);
    r.StopMusicStream(world.rightSong);
    r.UnloadMusicStream(world.rightSong);
};

module.exports = {
    setup,
    draw,
    update,
    running,
    teardown,
};
