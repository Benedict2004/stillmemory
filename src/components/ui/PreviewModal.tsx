"use client";

import { useEffect, useState } from "react";
import { X, Play, Pause, RotateCcw, Download, Check } from "lucide-react";
import { Button } from "./Button";
import { PaystackCheckoutButton } from "@/components/PaystackCheckoutButton";
import { playAudio, stopAudio } from "@/lib/audioPreview";
import { exportTributeVideo } from "@/lib/exportVideo";

interface PreviewPhoto {
    id: string;
    file: File;
    preview: string;
}

interface PreviewModalProps {
    open: boolean;
    onClose: () => void;
    onCheckoutToggle?: (open: boolean) => void;
    recipientName: string;
    years: string;
    memory: string;
    music: string;
    aspectRatio: string;
    photos: PreviewPhoto[];
}

const MUSIC_LABELS: Record<string, string> = {
    "soft-piano": "Soft Piano",
    "warm-acoustic": "Warm Acoustic",
    "strings-reflection": "Strings & Reflection",
};

export function PreviewModal({
    open,
    onClose,
    onCheckoutToggle,
    recipientName,
    years,
    memory,
    music,
    aspectRatio,
    photos,
}: PreviewModalProps) {
    const [index, setIndex] = useState(0);
    const [playing, setPlaying] = useState(true);
    const [showCheckout, setShowCheckout] = useState(false);
    const [exporting, setExporting] = useState(false);
    const [exportProgress, setExportProgress] = useState(0);
    const [email, setEmail] = useState("");

    const musicLabel = MUSIC_LABELS[music] ?? music;

    useEffect(() => {
        if (!open) return;
        setIndex(0);
        setPlaying(true);
        setShowCheckout(false);
        setExporting(false);
        setExportProgress(0);
        setEmail("");
        onCheckoutToggle?.(false);
    }, [open, onCheckoutToggle]);

    useEffect(() => {
        if (!open || !playing || showCheckout || photos.length === 0) return;
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % photos.length);
        }, 3500);
        return () => clearInterval(timer);
    }, [open, playing, showCheckout, photos.length]);

    useEffect(() => {
        if (open && playing && !showCheckout) {
            playAudio(music);
        } else {
            stopAudio();
        }
        return () => stopAudio();
    }, [open, playing, showCheckout, music]);

    if (!open) return null;

    const toggleCheckout = (next: boolean) => {
        setShowCheckout(next);
        onCheckoutToggle?.(next);
    };

    const handleExport = async () => {
        setExporting(true);
        setExportProgress(0);
        try {
            const blob = await exportTributeVideo({
                recipientName,
                years,
                memory,
                music,
                aspectRatio,
                photos,
                watermark: false,
                onProgress: setExportProgress,
            });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `${recipientName.replace(/\s+/g, "-").toLowerCase()}-tribute.webm`;
            a.click();
            URL.revokeObjectURL(url);
        } finally {
            setExporting(false);
        }
    };

    const isVertical = aspectRatio === "9:16";
    const isSquare = aspectRatio === "1:1";
    const frameClass = isVertical
        ? "aspect-[9/16] max-h-[60vh] mx-auto"
        : isSquare
            ? "aspect-square max-h-[60vh] mx-auto"
            : "aspect-video w-full";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/70 p-4 backdrop-blur-sm">
            <div className="relative w-full max-w-2xl rounded-2xl border border-hairline bg-card p-6 shadow-xl">
                <div className="mb-4 flex items-center justify-between">
                    <div>
                        <h2 className="font-serif text-2xl font-normal text-charcoal">
                            {showCheckout ? "Download HD Tribute" : "Free Tribute Preview"}
                        </h2>
                        <p className="text-xs text-stone">
                            {showCheckout
                                ? `No watermark • Full 1080p MP4 • ${recipientName}`
                                : `Watermarked preview • ${photos.length} photos • ${musicLabel}`}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg border border-hairline p-2 text-stone transition-colors hover:bg-charcoal/5 hover:text-charcoal"
                        aria-label="Close preview"
                    >
                        <X size={16} />
                    </button>
                </div>

                {showCheckout ? (
                    <div className="flex flex-col gap-5 py-2">
                        <div className="rounded-xl border border-gold/40 bg-alabaster p-5">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="text-sm font-semibold text-charcoal">
                                        StillMemory HD Export
                                    </p>
                                    <p className="mt-1 text-xs text-stone">
                                        Ready to share at services, with family, or keep forever.
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="font-serif text-3xl text-charcoal">$19</p>
                                    <p className="text-[10px] uppercase tracking-wider text-stone">
                                        One-time
                                    </p>
                                </div>
                            </div>

                            <ul className="mt-4 flex flex-col gap-2 text-xs text-charcoal">
                                <li className="flex items-center gap-2">
                                    <Check size={14} className="text-gold" /> Watermark removed
                                </li>
                                <li className="flex items-center gap-2">
                                    <Check size={14} className="text-gold" /> Full 1080p HD MP4 ({aspectRatio})
                                </li>
                                <li className="flex items-center gap-2">
                                    <Check size={14} className="text-gold" /> High-bitrate music mix ({musicLabel})
                                </li>
                                <li className="flex items-center gap-2">
                                    <Check size={14} className="text-gold" /> Instant download &amp; unlimited replays
                                </li>
                            </ul>

                            <div className="mt-4">
                                <label className="mb-1 block text-xs font-medium text-charcoal">
                                    Email for receipt (optional)
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    disabled={exporting}
                                    className="w-full rounded-lg border border-hairline bg-card px-3 py-2 text-xs text-charcoal placeholder:text-stone/60 focus:border-gold focus:outline-none disabled:opacity-50"
                                />
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <button
                                type="button"
                                onClick={() => toggleCheckout(false)}
                                disabled={exporting}
                                className="rounded-lg border border-hairline bg-card px-4 py-2 text-xs font-medium text-charcoal transition-colors hover:bg-charcoal/5 disabled:opacity-50"
                            >
                                Back to Preview
                            </button>

                            {exporting ? (
                                <Button type="button" variant="primary" disabled>
                                    {`Rendering HD… ${exportProgress}%`}
                                </Button>
                            ) : (
                                <PaystackCheckoutButton
                                    email={email.trim() || "customer@stillmemory.vercel.app"}
                                    label="Pay $19 & Export HD"
                                    className="rounded-lg bg-charcoal px-5 py-2.5 text-xs font-medium text-white transition-opacity hover:opacity-90 cursor-pointer"
                                    onSuccess={() => {
                                        void handleExport();
                                    }}
                                />
                            )}
                        </div>
                    </div>
                ) : (
                    <>
                        {/* Video Frame */}
                        <div className={`relative overflow-hidden rounded-xl bg-charcoal ${frameClass}`}>
                            {photos.map((photo, i) => (
                                <img
                                    key={photo.id}
                                    src={photo.preview}
                                    alt={`Tribute slide ${i + 1}`}
                                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-in-out ${i === index ? "opacity-100 scale-105" : "opacity-0 scale-100"
                                        }`}
                                />
                            ))}

                            {/* Dark gradient scrim */}
                            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />

                            {/* Watermark */}
                            <div className="absolute top-3 right-3 rounded-full border border-white/25 bg-charcoal/50 px-2.5 py-1 text-[10px] font-medium tracking-wide text-white/80 backdrop-blur-sm">
                                StillMemory Preview
                            </div>

                            {/* Caption Overlay */}
                            <div className="absolute inset-x-0 bottom-0 p-5 text-center text-white">
                                <p className="font-serif text-2xl sm:text-3xl tracking-tight">
                                    {recipientName}
                                </p>
                                {years && (
                                    <p className="mt-1 text-xs uppercase tracking-widest text-white/80">
                                        {years}
                                    </p>
                                )}
                                {memory && index === 0 && (
                                    <p className="mx-auto mt-2 max-w-md text-xs italic text-white/85">
                                        “{memory}”
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Controls */}
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => setPlaying((p) => !p)}
                                    className="inline-flex items-center rounded-lg border border-hairline bg-card px-3 py-1.5 text-xs font-medium text-charcoal transition-colors hover:bg-charcoal/5"
                                >
                                    {playing ? (
                                        <>
                                            <Pause size={13} className="mr-1.5" /> Pause
                                        </>
                                    ) : (
                                        <>
                                            <Play size={13} className="mr-1.5" /> Play
                                        </>
                                    )}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIndex(0);
                                        setPlaying(true);
                                    }}
                                    className="inline-flex items-center rounded-lg border border-hairline bg-card px-3 py-1.5 text-xs font-medium text-charcoal transition-colors hover:bg-charcoal/5"
                                >
                                    <RotateCcw size={13} className="mr-1.5" /> Restart
                                </button>
                                <span className="ml-1 text-xs text-stone">
                                    {index + 1} / {photos.length}
                                </span>
                            </div>

                            <Button
                                type="button"
                                variant="primary"
                                onClick={() => toggleCheckout(true)}
                            >
                                <Download size={14} className="mr-1.5" /> Download HD (No Watermark)
                            </Button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}