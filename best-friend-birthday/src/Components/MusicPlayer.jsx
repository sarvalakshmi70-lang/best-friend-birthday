import { useRef, useState } from "react";

function MusicPlayer() {

  const audioRef = useRef(null);

  const [playing, setPlaying] =
    useState(false);


  const toggleMusic = async () => {

    if (!audioRef.current) {
      return;
    }

    if (playing) {

      audioRef.current.pause();

      setPlaying(false);

    } else {

      try {

        await audioRef.current.play();

        setPlaying(true);

      } catch (error) {

        alert(
          "Please add birthday-music.mp3 inside public/assets/"
        );

      }

    }
  };


  return (

    <section className="music-section">

      <audio
        ref={audioRef}
        src="/assets/birthday-music.mp3"
        loop
      />

      <div className="music-card">

        <div className="music-icon">
          {playing ? "🎶" : "🎵"}
        </div>

        <div>

          <h3>
            {playing
              ? "Birthday Music Playing..."
              : "A Little Birthday Tune"
            }
          </h3>

          <p>
            Music starts only when
            you press the button 💕
          </p>

        </div>

        <button
          className="music-btn"
          onClick={toggleMusic}
        >

          {playing
            ? "Pause ⏸️"
            : "Play Music 🎵"
          }

        </button>

      </div>

    </section>
  );
}

export default MusicPlayer;