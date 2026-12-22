"use client";

import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { ArrowRight, Sparkles, Film } from "lucide-react";
import { Button } from "../ui/Button";
import { InputField } from "../ui/InputField";
import { PhotoDrop } from "../ui/PhotoDrop";
import { MusicSelector } from "../ui/MusicSelector";
import { AspectRatioToggle } from "../ui/AspectRatioToggle";
import { StepBar } from "../ui/StepBar";
import { PreviewModal } from "../ui/PreviewModal";

interface CreatorFormValues {
  recipientName: string;
  years: string;
  memory: string;
  photos: { id: string; file: File; preview: string }[];
  music: string;
  aspectRatio: string;
}

const STEPS = [
  { id: "photos-story", label: "Photos & Story" },
  { id: "music-preview", label: "Music & Preview" },
  { id: "download-hd", label: "Download HD" },
];

const MUSIC_LABELS: Record<string, string> = {
  "soft-piano": "Soft Piano",
  "warm-acoustic": "Warm Acoustic",
  "strings-reflection": "Strings & Reflection",
};

export function CreatorCard() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const methods = useForm<CreatorFormValues>({
    defaultValues: {
      recipientName: "",
      years: "",
      memory: "",
      photos: [],
      music: "soft-piano",
      aspectRatio: "16:9",
    },
  });

  const {
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = methods;

  const photos = watch("photos");
  const recipientName = watch("recipientName");
  const years = watch("years");
  const memory = watch("memory");
  const music = watch("music");
  const aspectRatio = watch("aspectRatio");

  const isValid = recipientName.trim().length > 0 && photos.length > 0;
  const musicLabel = MUSIC_LABELS[music] ?? music;

  const frameClass =
    aspectRatio === "9:16"
      ? "aspect-[9/16] max-w-[260px] mx-auto"
      : aspectRatio === "1:1"
        ? "aspect-square max-w-[340px] mx-auto"
        : "aspect-video w-full";

  const onSubmit = () => {
    setPreviewOpen(true);
  };

  return (
    <FormProvider {...methods}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT: Editorial Form Card */}
        <div className="lg:col-span-7 rounded-2xl border border-hairline bg-card shadow-[0_8px_40px_-16px_rgba(28,25,23,0.08)] p-6 sm:p-8 md:p-10">
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
            <StepBar
              steps={STEPS}
              activeIndex={checkoutOpen ? 2 : previewOpen ? 1 : 0}
            />

            <div className="h-px w-full bg-hairline/80" />

            <div className="grid gap-4 sm:grid-cols-2">
              <InputField
                label="Recipient's Full Name"
                name="recipientName"
                placeholder="e.g. Eleanor Whitmore"
                error={errors.recipientName?.message}
              />
              <InputField
                label="Years"
                name="years"
                placeholder="1948 – 2026"
                hint="Birth – passing year"
                error={errors.years?.message}
              />
            </div>

            <InputField
              as="textarea"
              label="Memory or short quote (optional)"
              name="memory"
              placeholder="A few words to open the tribute…"
              rows={3}
            />

            <section className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-charcoal">Photos</h3>
                <span className="rounded-full bg-alabaster border border-hairline px-2.5 py-0.5 text-[11px] font-medium text-stone">
                  {photos.length} / 12
                </span>
              </div>
              <PhotoDrop value={photos} onChange={(p) => setValue("photos", p)} />
            </section>

            <section className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold text-charcoal">
                Background Music
              </h3>
              <MusicSelector
                value={music}
                onChange={(id) => setValue("music", id)}
              />
            </section>

            <section className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold text-charcoal">
                Aspect Ratio
              </h3>
              <AspectRatioToggle
                value={aspectRatio}
                onChange={(id) => setValue("aspectRatio", id)}
              />
            </section>

            <Button
              type="submit"
              variant="primary"
              className="w-full py-3.5 text-sm shadow-sm"
              disabled={!isValid}
            >
              Generate Free Preview <ArrowRight size={16} className="ml-1.5" />
            </Button>
          </form>
        </div>

        {/* RIGHT: Sticky Live Tribute Monitor */}
        <aside className="lg:col-span-5 lg:sticky lg:top-8 flex flex-col gap-4">
          <div className="rounded-2xl border border-hairline bg-card p-5 shadow-[0_8px_40px_-16px_rgba(28,25,23,0.08)]">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Film size={15} className="text-gold" />
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
                  Live Tribute Monitor
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-alabaster border border-hairline px-2 py-0.5 text-[10px] font-medium text-stone">
                {aspectRatio}
              </span>
            </div>

            <div
              className={`relative overflow-hidden rounded-xl bg-charcoal transition-all duration-300 ${frameClass}`}
            >
              {photos.length > 0 ? (
                <img
                  src={photos[0].preview}
                  alt="Live tribute preview"
                  className="absolute inset-0 h-full w-full object-cover opacity-90"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#292524] via-charcoal to-[#141210] px-6 text-center">
                  <Sparkles size={22} className="text-gold/70 mb-3" />
                  <p className="font-serif text-xl text-white/90">
                    Your tribute will appear here
                  </p>
                  <p className="mt-1.5 text-[11px] text-white/50">
                    Add a name and photo on the left to see it come to life.
                  </p>
                </div>
              )}

              {/* Subtle gradient scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent" />

              {/* Watermark */}
              <div className="absolute top-3 right-3 rounded-full border border-white/20 bg-charcoal/50 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-white/80 backdrop-blur-sm">
                StillMemory Preview
              </div>

              {/* Live Typography Overlay */}
              {(recipientName || years || memory) && (
                <div className="absolute inset-x-0 bottom-0 p-5 text-center text-white">
                  <p className="font-serif text-2xl sm:text-3xl leading-tight tracking-tight">
                    {recipientName || "Recipient's Name"}
                  </p>
                  {years && (
                    <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-white/80">
                      {years}
                    </p>
                  )}
                  {memory && (
                    <p className="mx-auto mt-2 max-w-xs text-[11px] italic text-white/85 line-clamp-2">
                      “{memory}”
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-alabaster border border-hairline/80 p-3 text-center">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-stone">
                  Photos
                </p>
                <p className="mt-0.5 text-xs font-semibold text-charcoal">
                  {photos.length} / 12
                </p>
              </div>
              <div className="border-x border-hairline/80">
                <p className="text-[10px] uppercase tracking-wider text-stone">
                  Music
                </p>
                <p className="mt-0.5 text-xs font-semibold text-charcoal truncate px-1">
                  {musicLabel}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-stone">
                  Format
                </p>
                <p className="mt-0.5 text-xs font-semibold text-charcoal">
                  1080p MP4
                </p>
              </div>
            </div>
          </div>

          <p className="px-2 text-center text-[11px] text-stone">
            Your photos are processed privately in your browser for this preview.
          </p>
        </aside>
      </div>

      <PreviewModal
        open={previewOpen}
        onClose={() => {
          setPreviewOpen(false);
          setCheckoutOpen(false);
        }}
        onCheckoutToggle={setCheckoutOpen}
        recipientName={recipientName}
        years={years}
        memory={memory}
        music={music}
        aspectRatio={aspectRatio}
        photos={photos}
      />
    </FormProvider>
  );
}