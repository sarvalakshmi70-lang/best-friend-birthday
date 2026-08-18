import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Countdown from "./components/Countdown";
import BirthdayMessage from "./components/BirthdayMessage";
import Memories from "./components/Memories";
import MusicPlayer from "./components/MusicPlayer";
import SurpriseGift from "./components/SurpriseGift";
import BirthdayCake from "./components/BirthdayCake";
import FriendshipTimeline from "./components/FriendshipTimeline";
import Footer from "./components/Footer";

function App() {
  const [celebrated, setCelebrated] = useState(false);

  const celebrate = () => {
    setCelebrated(true);

    confetti({
      particleCount: 180,
      spread: 100,
      origin: {
        y: 0.6
      }
    });

    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 140,
        origin: {
          x: 0.15,
          y: 0.7
        }
      });

      confetti({
        particleCount: 100,
        spread: 140,
        origin: {
          x: 0.85,
          y: 0.7
        }
      });
    }, 300);
  };

  return (
    <div className="app">

      <Navbar />

      <main>

        <Hero
          onCelebrate={celebrate}
          celebrated={celebrated}
        />

        <Countdown />

        <MusicPlayer />

        <BirthdayMessage />

        <Memories />

        <SurpriseGift />

        <BirthdayCake />

        <FriendshipTimeline />

        <motion.section
          className="final-section"
          initial={{
            opacity: 0
          }}
          whileInView={{
            opacity: 1
          }}
          viewport={{
            once: true
          }}
        >

          <div className="final-stars">
            ✦ ✧ ★ ✧ ✦
          </div>

          <h2>
            Happy Birthday Once Again! 🎂❤️
          </h2>

          <p>
            Here's to 20 years of being YOU,
            and to many more beautiful memories together!
          </p>

          <div className="forever">
            Forever & Always,
            Your Best Friend 💕
          </div>

          <div className="final-decor">
            🎈 🦋 💖 ✨ 🎁 ⭐ 🎈
          </div>

        </motion.section>

      </main>

      <Footer />

    </div>
  );
}

export default App;