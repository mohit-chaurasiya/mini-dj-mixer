const r = require("raylib");
const config = require("./config");
const music = require("./musicController");

const {
    createParticles,
    drawParticles,
    drawVisualizer,
    drawInstructions,
    drawCrossfader,
    drawLeftTrackStats,
    drawRightTrackStats,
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

const setup = () => {
    const screen = config.screen();
    const musics = config.musics;

    const leftMusicIndex = 0;
    const rightMusicIndex = 1;

    const particles = createParticles(1000);

    initializeWindow(screen);

    const leftMusic = r.LoadMusicStream(musics.at(leftMusicIndex).path);
    const rightMusic = r.LoadMusicStream(musics.at(rightMusicIndex).path);

    r.PlayMusicStream(leftMusic);
    r.PlayMusicStream(rightMusic);

    return {
        musics,
        time: 0,
        screen,
        crossFader: 0.5,
        leftTrack: {
            music: leftMusic,
            index: 0,
            volume: 0.5,
        },
        rightTrack: {
            music: rightMusic,
            index: 1,
            volume: 0.5,
        },

        isPaused: false,
        particles,
    };
};

const clamp = (volume) => Math.max(0, Math.min(1, volume));

const update = (world) => {
    const { screen, leftTrack, rightTrack, crossFader } = world;
    const time = r.GetFrameTime();

    music.update(leftTrack, rightTrack, time, crossFader);

    if (r.IsKeyDown(r.KEY_LEFT)) {
        world.crossFader -= time;
    }

    if (r.IsKeyDown(r.KEY_RIGHT)) {
        world.crossFader += time;
    }

    if (!world.isPaused) {
        world.particles.forEach((particle) => {
            particle.x += particle.velocity;
            particle.y += particle.velocity;
        });
    }

    world.time += 1 / screen.fps;

    if (Math.floor(world.time) % 5 === 0 && !world.isPaused) {
        world.particles = createParticles(1000);
    }

    leftTrack.volume = clamp(leftTrack.volume);
    rightTrack.volume = clamp(rightTrack.volume);
    world.crossFader = clamp(world.crossFader);

    const leftTrackVolume = leftTrack.volume * (1 - world.crossFader);
    const rightTrackVolume = rightTrack.volume * world.crossFader;

    r.UpdateMusicStream(leftTrack.music);
    r.UpdateMusicStream(rightTrack.music);

    r.SetMusicVolume(leftTrack.music, leftTrackVolume);
    r.SetMusicVolume(rightTrack.music, rightTrackVolume);

    if (r.IsKeyPressed(r.KEY_SPACE)) {
        world.isPaused = !world.isPaused;
        if (world.isPaused) {
            r.PauseMusicStream(leftTrack.music);
            r.PauseMusicStream(rightTrack.music);
        } else {
            r.ResumeMusicStream(leftTrack.music);
            r.ResumeMusicStream(rightTrack.music);
        }
    }
};

const draw = (world) => {
    const { leftTrack, rightTrack, musics } = world;

    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    drawParticles(world.particles);
    drawVisualizer(100, 400, 15, 0, world.isPaused);
    drawVisualizer(100, 1000, 15, 2, world.isPaused);
    drawLeftTrackStats(leftTrack);
    drawRightTrackStats(rightTrack);
    drawCrossfader(world.crossFader);

    r.DrawText(
        `${musics.at(leftTrack.index).name} x ${musics.at(rightTrack.index).name}`,
        300,
        500,
        36,
        r.WHITE,
    );

    drawInstructions();

    r.EndDrawing();
};
const teardown = (world) => {
    const { leftTrack, rightTrack } = world;

    r.CloseWindow();
    r.StopMusicStream(leftTrack.music);
    r.UnloadMusicStream(leftTrack.music);
    r.StopMusicStream(rightTrack.music);
    r.UnloadMusicStream(rightTrack.music);
};

module.exports = {
    setup,
    draw,
    update,
    running,
    teardown,
};
