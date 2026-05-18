import { useEffect, useRef, useState } from 'react'
import styles from './VideoPlayer.module.css'

interface VideoPlayerProps {
  youtubeId: string
  title: string
  caption?: string
}

export function VideoPlayer({ youtubeId, title, caption }: VideoPlayerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => setActive(Boolean(entry?.isIntersecting)),
      { threshold: 0.35 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const src = active
    ? `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&mute=0&rel=0&modestbranding=1`
    : undefined

  return (
    <figure className={styles.figure} ref={ref}>
      <div className={styles.frame}>
        {src ? (
          <iframe
            className={styles.iframe}
            src={src}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <button
            type="button"
            className={styles.placeholder}
            onClick={() => setActive(true)}
            aria-label={`Play video: ${title}`}
          >
            <span className={styles.playIcon} aria-hidden />
            <img
              src={`https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`}
              alt=""
              className={styles.thumb}
              loading="lazy"
              onError={(e) => {
                const img = e.currentTarget
                img.src = `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`
              }}
            />
          </button>
        )}
      </div>
      {(caption || title) && (
        <figcaption className={styles.caption}>
          {caption && <span className={styles.captionLabel}>{caption}</span>}
          <span>{title}</span>
        </figcaption>
      )}
    </figure>
  )
}
