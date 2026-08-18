import { motion } from "framer-motion";

const memories = [

  [
    "😂",
    "Crazy Conversations",
    "Somehow our random talks always become stories."
  ],

  [
    "💕",
    "Endless Laughs",
    "The kind of laughter that makes your stomach hurt."
  ],

  [
    "🤫",
    "Our Secret Talks",
    "Little secrets, big dreams and everything between."
  ],

  [
    "✨",
    "Unforgettable Memories",
    "Tiny moments that became our favorite memories."
  ],

  [
    "🫶",
    "Always Together",
    "Different days, same friendship energy."
  ],

  [
    "💖",
    "Forever Best Friends",
    "No matter where life takes us."
  ]

];


function Memories() {

  return (

    <section
      id="memories"
      className="section"
    >

      <div className="section-heading">

        <span>📸</span>

        <h2>
          Our Friendship Memories
        </h2>

        <p>
          Cute placeholder memories
          until you add your real photos.
        </p>

      </div>


      <div className="memory-grid">

        {memories.map(
          ([emoji, title, text], index) => (

            <motion.article
              className="polaroid"
              key={title}
              initial={{
                opacity: 0,
                y: 35
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              whileHover={{
                y: -10,
                rotate: 0,
                scale: 1.03
              }}
            >

              <div className="memory-art">
                {emoji}
              </div>

              <h3>
                {title}
              </h3>

              <p>
                {text}
              </p>

              <small>
                Memory #{index + 1}
              </small>

            </motion.article>

          )
        )}

      </div>

    </section>
  );
}

export default Memories;