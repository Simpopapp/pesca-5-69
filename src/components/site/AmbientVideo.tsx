import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * Cena animada com som sob pedido.
 *
 * O vídeo entra mudo, em loop e sem autoplay com áudio — política de autoplay dos
 * navegadores e bom senso com quem está lendo. O som só toca quando o visitante
 * pede, e o botão diz o estado real (`aria-pressed`).
 *
 * Sem `src`, a moldura mostra a foto estática: a cena nunca fica vazia.
 */
export function AmbientVideo({
  src,
  poster,
  alt,
  audio,
  className,
  ratio = "4 / 5",
  caption,
  soundLabel = "Ouvir a lenha",
  muteLabel = "Silenciar a lenha",
}: {
  src?: string | undefined;
  poster: string;
  alt: string;
  audio?: string | undefined;
  className?: string | undefined;
  ratio?: string | undefined;
  caption?: string | undefined;
  soundLabel?: string | undefined;
  muteLabel?: string | undefined;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const attempt = video.play();
    if (typeof attempt?.catch === "function") attempt.catch(() => undefined);
  }, [src]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const toggleSound = () => {
    const el = audioRef.current;
    if (!el) return;

    if (soundOn) {
      el.pause();
      setSoundOn(false);
      return;
    }

    el.play()
      .then(() => {
        setSoundOn(true);
        setUnavailable(false);
      })
      .catch(() => {
        setSoundOn(false);
        setUnavailable(true);
      });
  };

  const media = (
    <div className="image-frame" style={{ aspectRatio: ratio }}>
      {src ? (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="ambient-video"
        />
      ) : (
        <img
          src={poster}
          alt=""
          loading="lazy"
          decoding="async"
          className="image-frame__img is-loaded"
        />
      )}
    </div>
  );

  return (
    <figure className={className}>
      {media}
      <span className="sr-only">{alt}</span>

      {audio ? (
        <>
          <audio ref={audioRef} src={audio} loop preload="none" />
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundOn}
            className={cn(
              "mt-4 inline-flex min-h-11 items-center gap-3 border px-4 font-sans text-sm font-medium transition-colors",
              soundOn
                ? "border-clay bg-clay text-primary-foreground"
                : "border-moss text-moss hover:bg-moss hover:text-primary-foreground",
            )}
          >
            <span
              aria-hidden="true"
              className={cn("inline-flex items-end gap-0.5", soundOn && "ambient-bars")}
            >
              <span className="h-2 w-0.5 bg-current" />
              <span className="h-3 w-0.5 bg-current" />
              <span className="h-1.5 w-0.5 bg-current" />
            </span>
            {soundOn ? muteLabel : soundLabel}
          </button>
          {unavailable ? (
            <p className="mt-2 font-sans text-xs text-muted-foreground">
              O áudio não pôde ser carregado agora.
            </p>
          ) : null}
        </>
      ) : null}

      {caption ? <figcaption className="type-data mt-3">{caption}</figcaption> : null}
    </figure>
  );
}
