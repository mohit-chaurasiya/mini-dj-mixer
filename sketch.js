const r = require("raylib");
const config = require("./config");

const { drawVisualizer, keys, drawCrossfader } = require("./visulal");

const running = () => {
    return !r.WindowShouldClose();
};

const initializeWindow = ({ width, height, fps, title }) => {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(width, height, title);
    r.InitAudioDevice();

    r.SetTargetFPS(fps);
};

const createParticles = () => {
    const colors = [r.PINK, r.PURPLE, r.SKYBLUE, r.YELLOW, r.ORANGE, r.LIME];
    const particles = [];

    for (let i = 0; i < 1000; i++) {
        particles.push({
            x: Math.random() * 1800,
            y: Math.random() * 1400,
            radius: r.GetRandomValue(1, 2),
            color: colors[r.GetRandomValue(0, colors.length - 1)],
            velocity: 0.5,
        });
    }

    return particles;
};

const spreadParticles = (particles) => {
    particles.forEach((particle) => {
        r.DrawCircle(particle.x, particle.y, particle.radius, particle.color);
    });
};

const changeSongA = (world, directon, song1, musics, currentSong) => {
    r.StopMusicStream(song1);
    r.UnloadMusicStream(song1);

    world.current = (world.current + directon) % musics.length;
    world.song1 = r.LoadMusicStream(musics.at(world.current).path);
    const outputVolume = currentSong.volume * (1 - world.crossFader);

    r.SetMusicVolume(world.song1, outputVolume);

    r.PlayMusicStream(world.song1);
};

const changeSongB = (world, directon, song, musics, nextSong) => {
    r.StopMusicStream(song);
    r.UnloadMusicStream(song);

    world.next = (world.next + directon) % musics.length;
    world.song2 = r.LoadMusicStream(musics.at(world.next).path);

    r.PlayMusicStream(world.song2);
    const outputVolume = nextSong.volume * world.crossFader;

    r.SetMusicVolume(world.song2, outputVolume);
};

const setup = () => {
    const screen = config.screen();
    const musics = config.musics;

    const current = 0;
    const next = 1;

    const particles = createParticles();

    initializeWindow(screen);

    const song1 = r.LoadMusicStream(musics.at(current).path);
    const song2 = r.LoadMusicStream(musics.at(next).path);

    r.PlayMusicStream(song1);
    r.PlayMusicStream(song2);

    return {
        musics,
        time: 0,
        screen,
        current,
        next,
        song1,
        song2,
        crossFader: 0.5,
        currentSong: {
            volume: 0.5,
        },
        nextSong: {
            next,
            volume: 0.5,
        },

        isPaused: false,
        particles,
    };
};

const handleFirstSong = (musics, world, currentSong, time, songA) => {
    if (r.IsKeyPressed(r.KEY_Q)) {
        changeSongA(world, -1, songA, musics, currentSong);
    }
    if (r.IsKeyPressed(r.KEY_W)) {
        changeSongA(world, 1, songA, musics, currentSong);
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
        changeSongB(world, -1, songB, musics, nextSong);
    }
    if (r.IsKeyPressed(r.KEY_P)) {
        changeSongB(world, 1, songB, musics, nextSong);
    }

    if (r.IsKeyPressed(r.KEY_J)) {
        nextSong.volume -= Math.abs(time);
    }
    if (r.IsKeyPressed(r.KEY_L)) {
        nextSong.volume += Math.abs(time);
    }
};

const jumpToNextPosition = (song, direction) => {
    r.SeekMusicStream(song, r.GetMusicTimePlayed(song) + direction);
};

const update = (world) => {
    const { screen, musics, song1, song2, currentSong, nextSong } = world;

    const time = r.GetFrameTime();

    handleFirstSong(musics, world, currentSong, time, song1);
    handleSecondSong(musics, world, nextSong, time, song2);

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
        jumpToNextPosition(song1, 10);
    }
    if (r.IsKeyPressed(r.KEY_Z)) {
        jumpToNextPosition(song1, -10);
    }
    if (r.IsKeyPressed(r.KEY_B)) {
        jumpToNextPosition(song2, -10);
    }
    if (r.IsKeyPressed(r.KEY_M)) {
        jumpToNextPosition(song2, 10);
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

    r.UpdateMusicStream(song1);
    r.UpdateMusicStream(song2);

    r.SetMusicVolume(song1, finalVolumeA);
    r.SetMusicVolume(song2, finalVolumeB);

    if (r.IsKeyPressed(r.KEY_SPACE)) {
        world.isPaused = !world.isPaused;
        if (world.isPaused) {
            r.PauseMusicStream(song1);
            r.PauseMusicStream(song2);
        } else {
            r.ResumeMusicStream(song1);
            r.ResumeMusicStream(song2);
        }
    }
};

const draw = (world) => {
    const { currentSong, nextSong, musics } = world;

    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    spreadParticles(world.particles);

    drawVisualizer(100, 400, 15, 0, world.isPaused);
    drawVisualizer(100, 1000, 15, 2, world.isPaused);
    drawCrossfader(world.crossFader);

    r.DrawText(
        `${musics.at(world.current).name} x ${musics.at(world.next).name}`,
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
        `Song A: ${Math.round(r.GetMusicTimePlayed(world.song1))} / ${Math.round(r.GetMusicTimeLength(world.song1))} sec `,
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
        `Song B: ${Math.round(r.GetMusicTimePlayed(world.song2))} / ${Math.round(r.GetMusicTimeLength(world.song2))}  sec `,

        1000,
        775,
        24,
        r.PINK,
    );

    keys();

    r.EndDrawing();
};
const teardown = () => {
    r.CloseWindow();
    r.StopMusicStream(song);
    r.UnloadMusicStream(song);
};

module.exports = {
    setup,
    draw,
    update,
    running,
    teardown,
};
