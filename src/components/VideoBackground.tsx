import { useEffect, useRef, useState } from 'react'
import styles from './VideoBackground.module.css'

interface VideoBackgroundProps {
  youtubeId: string
  title: string
  active?: boolean
  poster?: string
}

export function VideoBackground({
  youtubeId,
  title,
  active = true,
  poster,
}: VideoBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '100px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const src =
    shouldLoad && active
      ? `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${youtubeId}&playsinline=1&rel=0&modestbranding=1&showinfo=0`
      : undefined

  return (
    <div className={styles.wrap} ref={containerRef} aria-hidden={!active}>
      {poster && !shouldLoad && (
        <img src={poster} alt="" className={styles.poster} loading="eager" fetchPriority="high" />
      )}
      {src && (
        <iframe
          className={styles.iframe}
          src={src}
          title={title}
          allow="autoplay; encrypted-media"
          loading="lazy"
          tabIndex={-1}
        />
      )}
      <div className={styles.overlay} />
    </div>
  )
}
