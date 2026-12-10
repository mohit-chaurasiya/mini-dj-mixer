const r = require("raylib");
const config = require("./config");
const track = require("./trackController");
const visual = require("./visual");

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

    const particles = visual.createParticles(1000);

    initializeWindow(screen);

    const leftMusic = r.LoadMusicStream(musics.at(leftMusicIndex).path);
    const rightMusic = r.LoadMusicStream(musics.at(rightMusicIndex).path);

    const leftTrack = {
        music: leftMusic,
        index: 0,
        volume: 0.5,
    };

    const rightTrack = {
        music: rightMusic,
        index: 1,
        volume: 0.5,
    };

    r.PlayMusicStream(leftMusic);
    r.PlayMusicStream(rightMusic);

    return {
        musics,
        time: 0,
        screen,
        crossFader: 0.5,
        leftTrack,
        rightTrack,
        isPaused: false,
        particles,
    };
};
const clamp = (volume) => Math.max(0, Math.min(1, volume));

const updateCrossFader = (crossFader, time, direction) => {
    return crossFader + time * direction;
};

const update = (world) => {
    const { screen, leftTrack, rightTrack, crossFader } = world;
    const time = r.GetFrameTime();
    world.time += 1 / screen.fps;

    track.update(leftTrack, rightTrack, time, crossFader);

    if (r.IsKeyPressed(r.KEY_SPACE)) {
        world.isPaused = !world.isPaused;
    }

    if (r.IsKeyDown(r.KEY_LEFT)) {
        world.crossFader = updateCrossFader(world.crossFader, time, -1);
    }

    if (r.IsKeyDown(r.KEY_RIGHT)) {
        world.crossFader = updateCrossFader(world.crossFader, time, 1);
    }

    if (!world.isPaused) {
        visual.moveParticles(world.particles);
    }

    if (Math.floor(world.time) % 3 === 0 && !world.isPaused) {
        world.particles = visual.createParticles(1000);
    }

    leftTrack.volume = clamp(leftTrack.volume);
    rightTrack.volume = clamp(rightTrack.volume);
    world.crossFader = clamp(world.crossFader);

    track.initializeMusic(leftTrack, rightTrack, world.crossFader);
    track.toogleMusicPlayback(world.isPaused, leftTrack, rightTrack);
};

const draw = (world) => {
    const { leftTrack, rightTrack, musics, particles } = world;

    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    visual.drawParticles(particles);
    visual.drawVisualizer(config.leftTrack.bar, world.isPaused);
    visual.drawVisualizer(config.rightTrack.bar, world.isPaused);

    visual.drawTrackStats(config.leftTrack, leftTrack);
    visual.drawTrackStats(config.rightTrack, rightTrack);

    visual.drawCrossfader(world.crossFader);
    visual.drawMusicsName(musics, leftTrack, rightTrack);

    visual.drawInstructions();

    r.EndDrawing();
};

const teardown = ({ leftTrack, rightTrack }) => {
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
