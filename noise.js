const r = require("raylib");

const SAMPLE_RATE = 44100;
const BUFFER_SIZE = 4096;

const createNoise = () => {
    const stream = r.LoadAudioStream(SAMPLE_RATE, 32, 1);

    const samples = new Float32Array(BUFFER_SIZE);

    let volume = 0.15;
    let enabled = false;

    const generate = () => {
        for (let i = 0; i < BUFFER_SIZE; i++) {
            // White noise: random values between -1 and 1
            samples[i] = Math.random() * 2 - 1;
        }
    };

    const update = () => {
        if (!enabled) return;

        if (r.IsAudioStreamProcessed(stream)) {
            generate();
            r.UpdateAudioStream(stream, samples, BUFFER_SIZE);
        }

        r.SetAudioStreamVolume(stream, volume);
    };

    const play = () => {
        if (!enabled) {
            enabled = true;
            r.PlayAudioStream(stream);
        }
    };

    const pause = () => {
        if (enabled) {
            enabled = false;
            r.PauseAudioStream(stream);
        }
    };

    const setVolume = (value) => {
        volume = Math.max(0, Math.min(1, value));
        r.SetAudioStreamVolume(stream, volume);
    };

    const destroy = () => {
        r.StopAudioStream(stream);
        r.UnloadAudioStream(stream);
    };

    return {
        update,
        play,
        pause,
        setVolume,
        destroy,
    };
};

module.exports = createNoise;
