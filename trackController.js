const r = require("raylib");
const config = require("./config");

const jumpToNextPosition = (music, direction) => {
    r.SeekMusicStream(music, r.GetMusicTimePlayed(music) + direction);
};

const initializeNewMusic = (track, directon, crossFader) => {
    r.StopMusicStream(track.music);
    r.UnloadMusicStream(track.music);

    track.index = (track.index + directon) % config.musics.length;
    track.music = r.LoadMusicStream(config.musics.at(track.index).path);

    const fader = track.music === "leftMusic" ? 1 - crossFader : crossFader;
    const mixedVolume = track.volume * fader;

    r.SetMusicVolume(track.music, mixedVolume);
    r.PlayMusicStream(track.music);
};

const initializeMusic = (leftTrack, rightTrack, crossFader) => {
    const leftTrackVolume = leftTrack.volume * (1 - crossFader);
    const rightTrackVolume = rightTrack.volume * crossFader;

    r.UpdateMusicStream(leftTrack.music);
    r.UpdateMusicStream(rightTrack.music);

    r.SetMusicVolume(leftTrack.music, leftTrackVolume);
    r.SetMusicVolume(rightTrack.music, rightTrackVolume);
};

const toogleMusicPlayback = (isPaused, leftTrack, rightTrack) => {
    if (isPaused) {
        r.PauseMusicStream(leftTrack.music);
        r.PauseMusicStream(rightTrack.music);
    } else {
        r.ResumeMusicStream(leftTrack.music);
        r.ResumeMusicStream(rightTrack.music);
    }
};

const updateTrack = (track, controller, time, crossFader) => {
    if (r.IsKeyPressed(controller.previous)) {
        initializeNewMusic(track, -1, crossFader);
    }

    if (r.IsKeyPressed(controller.next)) {
        initializeNewMusic(track, 1, crossFader);
    }

    if (r.IsKeyPressed(controller.volumeUp)) {
        track.volume -= Math.abs(time);
    }

    if (r.IsKeyPressed(controller.volumeDown)) {
        track.volume += Math.abs(time);
    }

    if (r.IsKeyPressed(controller.skipForward)) {
        jumpToNextPosition(track.music, 10);
    }

    if (r.IsKeyPressed(controller.skipBackward)) {
        jumpToNextPosition(track.music, -10);
    }
};

const update = (leftTrack, rightTrack, time, crossFader) => {
    updateTrack(leftTrack, config.leftTrack.controllers, time, crossFader);
    updateTrack(rightTrack, config.rightTrack.controllers, time, crossFader);
};

module.exports = {
    update,
    initializeMusic,
    toogleMusicPlayback,
};
