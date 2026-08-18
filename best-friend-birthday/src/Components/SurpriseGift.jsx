import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

function SurpriseGift() {

  const [opened, setOpened] =
    useState(false);


  const openGift = () => {

    setOpened(true);

    confetti({
      particleCount: 220,
      spread: 120,
      startVelocity: 35,
      origin: {
        y: 0.65
      }
    });

  };


  return (

    <section
      id="surprise"
      className="section surprise-section"
    >

      <div className="section-heading">

        <span>🎁</span>

        <h2>
          I Have A Little Surprise For You...
        </h2>

        <p>
          Okay bestie, no peeking until
          you click it 👀
        </p>

      </div>


      <motion.div
        className={`gift-box ${
          opened ? "opened" : ""
        }`}
        animate={
          opened
            ? {
                y: [0, -18, 0]
              }
            : {
                y: [0, -8, 0]
              }
        }
        transition={{
          duration: 1.1,
          repeat: opened ? 0 : Infinity
        }}
        onClick={openGift}
      >

        <div className="gift-lid">
          🎀
        </div>

        <div className="gift-body">
          🎁
        </div>

      </motion.div>


      {!opened && (

        <button
          className="primary-btn"
          onClick={openGift}
        >
          Open Your Gift 🎁
        </button>

      )}


      <AnimatePresence>

        {opened && (

          <motion.div
            className="surprise-message"
            initial={{
              opacity: 0,
              scale: 0.6,
              y: 30
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0
            }}
          >

            <div className="surprise-hearts">
              💖 💕 ❤️ 💗
            </div>

            <h3>
              Surprise! 🎉
            </h3>

            <p>

              You are one of the most
              special people in my life.
              Never forget how loved,
              appreciated and amazing
              you are. ❤️

            </p>

          </motion.div>

        )}

      </AnimatePresence>

    </section>
  );
}

export default SurpriseGift;