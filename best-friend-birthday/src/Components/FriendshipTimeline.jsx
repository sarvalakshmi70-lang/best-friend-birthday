import { motion } from "framer-motion";

const timeline = [

  [
    "Then",
    "Two people becoming friends... 🌱"
  ],

  [
    "Memories",
    "Collecting little moments that became huge memories. 📸"
  ],

  [
    "Laughs",
    "Laughing until we forgot what started it. 😂"
  ],

  [
    "Adventures",
    "More places, more stories, more chaos. ✈️"
  ],

  [
    "Today",
    "Celebrating the amazing person you are. 🎂"
  ],

  [
    "Forever",
    "Still best friends, no matter what. 🫶"
  ]

];


function FriendshipTimeline() {

  return (

    <section
      id="friendship"
      className="section timeline-section"
    >

      <div className="section-heading">

        <span>💕</span>

        <h2>
          Our Friendship Journey
        </h2>

        <p>
          Then → Memories → Laughs →
          Adventures → Today → Forever
        </p>

      </div>


      <div className="timeline">

        {timeline.map(
          ([title, text], index) => (

            <motion.div
              className={`timeline-item ${
                index % 2
                  ? "right"
                  : "left"
              }`}
              key={title}
              initial={{
                opacity: 0,
                x: index % 2
                  ? 35
                  : -35
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true
              }}
            >

              <div className="timeline-dot">
                {index + 1}
              </div>

              <div className="timeline-card">

                <span>
                  {title}
                </span>

                <p>
                  {text}
                </p>

              </div>

            </motion.div>

          )
        )}

      </div>

    </section>
  );
}

export default FriendshipTimeline;