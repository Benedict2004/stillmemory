"use client";

import React, { useCallback, useState } from "react";
import { X, ArrowLeft, ArrowRight, Image as ImageIcon } from "lucide-react";

interface Photo {
  id: string;
  file: File;
  preview: string;
}

interface PhotoDropProps {
  value: Photo[];
  onChange: (photos: Photo[]) => void;
  accept?: string;
  maxFiles?: number;
}

export function PhotoDrop({ value, onChange, accept = "image/*", maxFiles = 12 }: PhotoDropProps) {
  const [dragActive, setDragActive] = useState(false);

  const addFiles = useCallback(
    (files: File[]) => {
      const next: Photo[] = [];
      const remaining = maxFiles - value.length;
      if (remaining <= 0) return;
      const toAdd = files.slice(0, remaining);
      for (const file of toAdd) {
        next.push({
          id: crypto.randomUUID(),
          file,
          preview: URL.createObjectURL(file),
        });
      }
      onChange([...value, ...next]);
    },
    [maxFiles, value, onChange]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setDragActive(false);
      const files = Array.from(e.dataTransfer.files ?? []).filter(
        (f): f is File => f.type.startsWith("image/")
      );
      addFiles(files);
    },
    [addFiles]
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(true);
  }, []);

  const handleDragLeave = useCallback(() => setDragActive(false), []);

  const removePhoto = useCallback(
    (id: string) => {
      const photo = value.find((p) => p.id === id);
      if (photo) URL.revokeObjectURL(photo.preview);
      onChange(value.filter((p) => p.id !== id));
    },
    [value, onChange]
  );

  const movePhoto = useCallback(
    (id: string, dir: -1 | 1) => {
      const idx = value.findIndex((p) => p.id === id);
      if (idx === -1) return;
      const target = idx + dir;
      if (target < 0 || target >= value.length) return;
      const next = [...value];
      [next[idx], next[target]] = [next[target], next[idx]];
      onChange(next);
    },
    [value, onChange]
  );

  return (
    <div className="flex flex-col gap-3">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`rounded-xl border-2 border-dashed border-hairline bg-card min-h-[220px] flex flex-col items-center justify-center gap-2.5 px-6 py-8 transition-colors ${dragActive ? "border-gold bg-charcoal/5" : ""
          }`}
      >
        <p className="text-sm font-medium text-charcoal">Drop photos here</p>
        <p className="text-xs text-stone">Supports 5–12 images • JPG / PNG</p>
        <label className="cursor-pointer">
          <span className="text-sm font-medium text-gold underline underline-offset-4">
            Choose files
          </span>
          <input
            type="file"
            accept={accept}
            multiple
            className="sr-only"
            onChange={(e) => {
              const files = Array.from(e.target.files ?? []);
              if (files.length) addFiles(files);
            }}
          />
        </label>
      </div>

      {value.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
          {value.map((photo, index) => (
            <div key={photo.id} className="relative aspect-square group">
              <img
                src={photo.preview}
                alt=""
                className="rounded-lg w-full h-full object-cover border border-hairline"
              />
              <button
                type="button"
                onClick={() => removePhoto(photo.id)}
                className="absolute top-1.5 right-1.5 rounded-full bg-charcoal/80 p-1 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-charcoal"
                aria-label="Remove photo"
              >
                <X size={12} />
              </button>
              <div className="flex justify-between mt-1">
                <button
                  type="button"
                  onClick={() => movePhoto(photo.id, -1)}
                  disabled={index === 0}
                  className="rounded-md border border-hairline bg-card px-2 py-1 text-xs text-stone disabled:opacity-40 disabled:pointer-events-none"
                  aria-label="Move earlier"
                >
                  <ArrowLeft size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => movePhoto(photo.id, 1)}
                  disabled={index === value.length - 1}
                  className="rounded-md border border-hairline bg-card px-2 py-1 text-xs text-stone disabled:opacity-40 disabled:pointer-events-none"
                  aria-label="Move later"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-hairline bg-card p-6 text-center">
          <ImageIcon className="mx-auto h-6 w-6 text-stone/40 mb-2" />
          <p className="text-sm text-charcoal">No photos added yet</p>
          <p className="text-xs text-stone">Add 5–12 photos to begin</p>
        </div>
      )}
    </div>
  );
}