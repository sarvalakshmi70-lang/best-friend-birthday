import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

function BirthdayCake() {

  const [wished, setWished] =
    useState(false);


  const makeWish = () => {

    if (wished) {
      return;
    }

    setWished(true);

    confetti({
      particleCount: 170,
      spread: 90,
      origin: {
        y: 0.55
      }
    });

  };


  return (

    <section
      id="cake"
      className="section cake-section"
    >

      <div className="cake-card">

        <div className="section-heading">

          <span>🕯️</span>

          <h2>
            Make a Wish! 🕯️✨
          </h2>

          <p>
            Click the candles and
            make your birthday wish.
          </p>

        </div>


        <motion.button
          className="cake-button"
          onClick={makeWish}
          whileHover={{
            scale: 1.04
          }}
          whileTap={{
            scale: 0.96
          }}
        >

          <div className="flames">

            {wished
              ? "· · ·"
              : "🔥 🔥 🔥"
            }

          </div>

          <div className="candles">
            │ │ │
          </div>

          <div className="cake-top">
            🍓 🎂 🍓
          </div>

          <div className="cake-middle">
            🍰🍰🍰
          </div>

          <div className="cake-bottom">
            🧁🧁🧁
          </div>

        </motion.button>


        {wished && (

          <motion.div
            className="wish-result"
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
          >

            Wish Made! ✨
            May all your dreams
            come true! 💖

          </motion.div>

        )}

      </div>

    </section>
  );
}

export default BirthdayCake;