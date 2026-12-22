let audioCtx: AudioContext | null = null;
let stopCurrent: (() => void) | null = null;

function getContext(): AudioContext {
    if (!audioCtx) {
        const Ctx =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext: typeof AudioContext })
                .webkitAudioContext;
        audioCtx = new Ctx();
    }
    if (audioCtx.state === "suspended") {
        audioCtx.resume();
    }
    return audioCtx;
}

const CHORDS: Record<string, number[][]> = {
    "soft-piano": [
        [261.63, 329.63, 392.0, 493.88], // Cmaj7
        [220.0, 261.63, 329.63, 392.0],  // Am7
        [174.61, 220.0, 261.63, 329.63], // Fmaj7
        [196.0, 246.94, 293.66, 392.0],  // G
    ],
    "warm-acoustic": [
        [293.66, 369.99, 440.0], // D
        [246.94, 293.66, 369.99], // Bm
        [196.0, 246.94, 293.66], // G
        [220.0, 277.18, 329.63], // A
    ],
    "strings-reflection": [
        [220.0, 261.63, 329.63], // Am
        [174.61, 220.0, 261.63], // F
        [261.63, 329.63, 392.0], // C
        [196.0, 246.94, 293.66], // G
    ],
};

function startProgression(
    ctx: AudioContext,
    destination: AudioNode,
    trackId: string,
    volume: number
) {
    const progression = CHORDS[trackId] ?? CHORDS["soft-piano"];
    const master = ctx.createGain();
    master.gain.setValueAtTime(volume, ctx.currentTime);
    master.connect(destination);

    let step = 0;
    let activeOscs: OscillatorNode[] = [];

    const playChord = () => {
        const now = ctx.currentTime;
        const notes = progression[step % progression.length];
        step += 1;

        notes.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            if (trackId === "strings-reflection") {
                osc.type = "triangle";
                gain.gain.setValueAtTime(0.001, now);
                gain.gain.linearRampToValueAtTime(0.35 / notes.length, now + 1.2);
                gain.gain.linearRampToValueAtTime(0.001, now + 4.2);
            } else if (trackId === "warm-acoustic") {
                osc.type = "sine";
                const delay = idx * 0.18;
                gain.gain.setValueAtTime(0.001, now + delay);
                gain.gain.linearRampToValueAtTime(0.45 / notes.length, now + delay + 0.05);
                gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 3.0);
            } else {
                // soft-piano
                osc.type = "sine";
                gain.gain.setValueAtTime(0.001, now);
                gain.gain.linearRampToValueAtTime(0.4 / notes.length, now + 0.06);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 3.6);
            }

            osc.frequency.setValueAtTime(freq, now);
            osc.connect(gain);
            gain.connect(master);
            osc.start(now);
            osc.stop(now + 4.5);
            activeOscs.push(osc);
        });
    };

    playChord();
    const interval = window.setInterval(playChord, 3800);

    return () => {
        window.clearInterval(interval);
        activeOscs.forEach((osc) => {
            try {
                osc.stop();
            } catch {
                // already stopped
            }
        });
        activeOscs = [];
        master.disconnect();
    };
}

export function stopAudio() {
    if (stopCurrent) {
        stopCurrent();
        stopCurrent = null;
    }
}

export function playAudio(trackId: string) {
    stopAudio();
    const ctx = getContext();
    stopCurrent = startProgression(ctx, ctx.destination, trackId, 0.08);
}

export function createAudioTrackStream(trackId: string): {
    stream: MediaStream;
    stop: () => void;
} {
    const ctx = getContext();
    const dest = ctx.createMediaStreamDestination();
    const stop = startProgression(ctx, dest, trackId, 0.18);
    return { stream: dest.stream, stop };
}