import { useState } from "react";

const tracks = [
  {
    id: 1,
    title: "Sample Track 1",
    artist: "Artist One",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/300?1",
  },
  {
    id: 2,
    title: "Sample Track 2",
    artist: "Artist Two",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/300?2",
  },
];

export default function App() {
  const [current, setCurrent] = useState(tracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    const audio = document.getElementById("player");
    if (!audio) return;
    if (isPlaying) audio.pause();
    else audio.play();
    setIsPlaying(!isPlaying);
  };

  const selectTrack = (track) => {
    setCurrent(track);
    setIsPlaying(false);
    setTimeout(() => {
      const audio = document.getElementById("player");
      audio.play();
      setIsPlaying(true);
    }, 100);
  };

  return (
    <div style={{ display: "flex", height: "100vh", background: "#111", color: "white" }}>
      <div style={{ width: 250, background: "#222", padding: 20 }}>
        <h2>MyMusic</h2>
        {tracks.map((t) => (
          <div
            key={t.id}
            onClick={() => selectTrack(t)}
            style={{ cursor: "pointer", marginBottom: 10 }}
          >
            <strong>{t.title}</strong>
            <div style={{ fontSize: 12, color: "#aaa" }}>{t.artist}</div>
          </div>
        ))}
      </div>

      <div style={{ padding: 40 }}>
        <img src={current.cover} width={250} />
        <h1>{current.title}</h1>
        <p>{current.artist}</p>

        <button onClick={togglePlay}>
          {isPlaying ? "Pause" : "Play"}
        </button>

        <audio id="player" src={current.url} />
      </div>
    </div>
  );
}