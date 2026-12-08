import { useState } from 'react'

// Click-to-play YouTube embed: shows the thumbnail first, then swaps in the player
// (autoplay) so the video plays right inside the recipe without leaving CraveFinds.
function VideoPlayer({ videoId, title }) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="mt-6">
      <h4 className="mb-2 text-sm font-medium text-[#a9ba70]">Watch How to Cook</h4>
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${title}`}
            className="group absolute inset-0 cursor-pointer"
          >
            <img
              src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover opacity-90 transition group-hover:opacity-100"
            />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cf-orange text-2xl text-white shadow-lg transition group-hover:scale-110">
              <i className="fa-solid fa-play ml-1" />
            </span>
          </button>
        )}
      </div>
      <p className="mt-2 text-[11px] leading-snug text-[#d0c6b7]">{title}</p>
      <a
        href={`https://www.youtube.com/watch?v=${videoId}`}
        target="_blank"
        rel="noreferrer"
        className="text-[11px] text-[#a9ba70] hover:underline"
      >
        Video not playing? Open on YouTube ↗
      </a>
    </div>
  )
}

export default VideoPlayer
