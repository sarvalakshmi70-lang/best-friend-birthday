import { motion } from "framer-motion";

function Hero({ onCelebrate, celebrated }) {

  return (

    <section id="home" className="hero section">

      <div className="cloud cloud-one">
        ☁️
      </div>

      <div className="cloud cloud-two">
        ☁️
      </div>

      <div className="balloon balloon-one">
        🎈
      </div>

      <div className="balloon balloon-two">
        🎈
      </div>

      <div className="butterfly">
        🦋
      </div>

      <div className="hero-sparkles">
        ✦ ✧ ✨
      </div>

      <motion.div
        className="hero-content"
        initial={{
          opacity: 0,
          y: 35
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.8
        }}
      >

        <div className="cute-girl">

          <div className="hair">
            🧸
          </div>

          <div className="face">
            ◕‿◕
          </div>

          <div className="dress">
            👗
          </div>

          <div className="heart-badge">
            ♥
          </div>

        </div>

        <p className="eyebrow">
          A tiny website made with a giant heart 💌
        </p>

        <h1>
          Happy 20th Birthday,
          My Best Friend! 🎂💖
        </h1>

        <p className="hero-subtitle">
          20 years of being amazing ✨
        </p>

        <p className="hero-message">

          From childhood memories to all
          the crazy moments, I'm so lucky
          to have you as my best friend.
          Today is all about celebrating YOU! 💕

        </p>

        <motion.button
          className="primary-btn"
          whileHover={{
            scale: 1.06
          }}
          whileTap={{
            scale: 0.96
          }}
          onClick={onCelebrate}
        >

          {celebrated
            ? "Yay! It's Your Day! 🎉"
            : "Celebrate 🎉"
          }

        </motion.button>

      </motion.div>

    </section>
  );
}

export default Hero;