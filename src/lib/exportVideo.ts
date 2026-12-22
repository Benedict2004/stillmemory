import { createAudioTrackStream } from "./audioPreview";

export interface ExportPhoto {
    id: string;
    file: File;
    preview: string;
}

export interface ExportOptions {
    recipientName: string;
    years: string;
    memory: string;
    music?: string;
    aspectRatio: string;
    photos: ExportPhoto[];
    watermark?: boolean;
    secondsPerPhoto?: number;
    onProgress?: (percent: number) => void;
}

function getDimensions(aspectRatio: string): { width: number; height: number } {
    if (aspectRatio === "9:16") return { width: 1080, height: 1920 };
    if (aspectRatio === "1:1") return { width: 1080, height: 1080 };
    return { width: 1920, height: 1080 }; // 16:9 HD
}

function loadImage(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });
}

function drawCover(
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement,
    width: number,
    height: number,
    scale = 1
) {
    const imgRatio = img.width / img.height;
    const canvasRatio = width / height;
    let drawW = width;
    let drawH = height;

    if (imgRatio > canvasRatio) {
        drawH = height;
        drawW = height * imgRatio;
    } else {
        drawW = width;
        drawH = width / imgRatio;
    }

    drawW *= scale;
    drawH *= scale;

    const x = (width - drawW) / 2;
    const y = (height - drawH) / 2;
    ctx.drawImage(img, x, y, drawW, drawH);
}

export async function exportTributeVideo({
    recipientName,
    years,
    memory,
    music = "soft-piano",
    aspectRatio,
    photos,
    watermark = false,
    secondsPerPhoto = 3.5,
    onProgress,
}: ExportOptions): Promise<Blob> {
    const { width, height } = getDimensions(aspectRatio);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Could not initialize canvas context");

    const loadedImages = await Promise.all(photos.map((p) => loadImage(p.preview)));

    const canvasStream = canvas.captureStream(30);
    const audioTrack = createAudioTrackStream(music);
    const stream = new MediaStream([
        ...canvasStream.getVideoTracks(),
        ...audioTrack.stream.getAudioTracks(),
    ]);

    const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
        ? "video/webm;codecs=vp9"
        : "video/webm";

    const recorder = new MediaRecorder(stream, {
        mimeType,
        videoBitsPerSecond: 6_000_000,
    });

    const chunks: BlobPart[] = [];
    recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
    };

    const recordingDone = new Promise<Blob>((resolve) => {
        recorder.onstop = () => {
            resolve(new Blob(chunks, { type: "video/webm" }));
        };
    });

    recorder.start();

    const fps = 30;
    const framesPerPhoto = Math.round(secondsPerPhoto * fps);
    const totalFrames = framesPerPhoto * loadedImages.length;
    const crossfadeFrames = Math.round(0.6 * fps);

    for (let i = 0; i < loadedImages.length; i++) {
        const img = loadedImages[i];
        const nextImg = loadedImages[i + 1];

        for (let f = 0; f < framesPerPhoto; f++) {
            const progressInSlide = f / framesPerPhoto;
            const scale = 1 + progressInSlide * 0.06; // subtle Ken Burns zoom

            ctx.fillStyle = "#1C1917";
            ctx.fillRect(0, 0, width, height);

            ctx.globalAlpha = 1;
            drawCover(ctx, img, width, height, scale);

            // Crossfade into next slide
            if (nextImg && f >= framesPerPhoto - crossfadeFrames) {
                const fade = (f - (framesPerPhoto - crossfadeFrames)) / crossfadeFrames;
                ctx.globalAlpha = fade;
                drawCover(ctx, nextImg, width, height, 1);
                ctx.globalAlpha = 1;
            }

            // Dark gradient scrim at bottom
            const grad = ctx.createLinearGradient(0, height * 0.45, 0, height);
            grad.addColorStop(0, "rgba(28, 25, 23, 0)");
            grad.addColorStop(1, "rgba(28, 25, 23, 0.85)");
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);

            // Recipient Name
            ctx.textAlign = "center";
            ctx.fillStyle = "#FFFFFF";
            ctx.font = `400 ${Math.round(height * 0.095)}px "Instrument Serif", Georgia, serif`;
            ctx.fillText(recipientName, width / 2, height * 0.84);

            // Years
            if (years) {
                ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
                ctx.font = `500 ${Math.round(height * 0.022)}px Inter, sans-serif`;
                ctx.fillText(years.toUpperCase(), width / 2, height * 0.89);
            }

            // Opening Quote on first slide
            if (memory && i === 0) {
                ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
                ctx.font = `italic 400 ${Math.round(height * 0.024)}px Inter, sans-serif`;
                ctx.fillText(`“${memory}”`, width / 2, height * 0.94);
            }

            // Optional watermark
            if (watermark) {
                ctx.textAlign = "right";
                ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
                ctx.font = `500 ${Math.round(height * 0.02)}px Inter, sans-serif`;
                ctx.fillText("StillMemory Preview", width - 40, 56);
            }

            const globalFrame = i * framesPerPhoto + f + 1;
            onProgress?.(Math.round((globalFrame / totalFrames) * 100));

            // Yield to browser so UI stays responsive & frames record at 30fps
            await new Promise((r) => setTimeout(r, 1000 / fps));
        }
    }

    audioTrack.stop();
    recorder.stop();
    return recordingDone;
}