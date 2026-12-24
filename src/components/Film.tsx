import {films} from '@/lib/linked-data';
import {asset} from '@/lib/site';

// A film: its poster, a play button, then the browser's own player. Nothing plays until asked.
// Files: media/<id>.webp, media/<id>-av1.mp4 and media/<id>.mp4 (H.264, for Apple devices and older browsers).
export function Film({id, title, length, tall, captions}: {id: string; title: string; length: string; tall?: boolean; captions?: boolean}) {
  const about = Object.values(films).flat().find(([file]) => file === id)?.[2];
  return (
    <figure className={tall ? 'film tall' : 'film'} data-film="">
      <video poster={asset(`media/${id}.webp`)} preload="none" playsInline controlsList="nodownload" width={tall ? 1080 : 1280} height={tall ? 1350 : 720} title={title} aria-describedby={about && `film-${id}-about`}>
        <source src={asset(`media/${id}-av1.mp4`)} type='video/mp4; codecs="av01.0.05M.10, opus"' />
        <source src={asset(`media/${id}.mp4`)} type="video/mp4" />
        {captions && <track kind="captions" src={asset(`media/${id}.vtt`)} srcLang="en" label="English" default />}
      </video>
      {/* For visitors who use a screen reader: what the film shows. */}
      {about && <p className="sr" id={`film-${id}-about`}>{about}</p>}
      <button type="button" aria-label={`Play the film ${length}: ${title}`}><i aria-hidden="true" /><small aria-hidden="true">{length}</small></button>
    </figure>
  );
}
