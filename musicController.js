const r = require("raylib");
const {
    musics,
    leftTrackControllers,
    rightTrackControllers,
} = require("./config");

const jumpToNextPosition = (music, direction) => {
    r.SeekMusicStream(music, r.GetMusicTimePlayed(music) + direction);
};

const changeSong = (track, directon, crossFader) => {
    r.StopMusicStream(track.music);
    r.UnloadMusicStream(track.music);

    track.index = (track.index + directon) % musics.length;
    track.music = r.LoadMusicStream(musics.at(track.index).path);

    const faders = track.music === "leftMusic" ? 1 - crossFader : crossFader;
    const mixedVolume = track.volume * faders;

    r.SetMusicVolume(track.music, mixedVolume);
    r.PlayMusicStream(track.music);
};

const updateTrack = (track, controller, time, crossFader) => {
    if (r.IsKeyPressed(controller.previous)) {
        changeSong(track, -1, crossFader);
    }

    if (r.IsKeyPressed(controller.next)) {
        changeSong(track, 1, crossFader);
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
    updateTrack(leftTrack, leftTrackControllers, time, crossFader);
    updateTrack(rightTrack, rightTrackControllers, time, crossFader);
};

module.exports = {
    update,
};
