import { motion } from "framer-motion";

function BirthdayMessage() {

  return (

    <section
      id="message"
      className="section message-section"
    >

      <div className="message-card">

        <div className="floating-hearts">
          ♥ ♡ ♥ ♡ ♥
        </div>

        <p className="eyebrow">
          Written just for you 💌
        </p>

        <h2>
          A Little Message From
          Your Best Friend 💌
        </h2>

        <motion.p
          className="handwritten"
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
        >

          Some people come into our lives
          and become a beautiful part of our
          story. You are one of those people
          for me. We've shared laughs, silly
          moments, secrets, arguments, memories
          and so many unforgettable moments.
          No matter how much life changes,
          I hope our friendship always stays
          the same. Thank you for being there,
          for understanding me, and for making
          ordinary days feel special. Happy
          Birthday to my forever best friend! ❤️

        </motion.p>

      </div>

    </section>
  );
}

export default BirthdayMessage;