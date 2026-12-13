import { FilmPlayer } from "../design/Evidence";
import { films } from "./films";

export function Film({ name }) {
  const film = films[name];
  const stem = "/media/films/" + name;
  const mp4 = name === "foundation" ? "/media/foundation-film-1080.mp4" : stem + ".mp4";
  return <FilmPlayer title={film.title} poster={stem + ".webp"}
    sources={[{ src: stem + ".webm", type: "video/webm" }, { src: mp4, type: "video/mp4" }]}
    captions={stem + ".vtt"} transcript={film.script} credit={film.source} />;
}
