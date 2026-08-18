import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  ["Home", "home"],
  ["Countdown", "countdown"],
  ["Message", "message"],
  ["Memories", "memories"],
  ["Surprise", "surprise"],
  ["Cake", "cake"],
  ["Friendship", "friendship"]
];

function Navbar() {

  const [open, setOpen] = useState(false);

  const scrollToSection = (id) => {

    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth"
      });
    }

    setOpen(false);
  };

  return (
    <header className="navbar">

      <button
        className="brand"
        onClick={() => scrollToSection("home")}
      >
        Bestie<span>♥</span>
      </button>

      <nav className="desktop-nav">

        {links.map(([label, id]) => (

          <button
            key={id}
            onClick={() => scrollToSection(id)}
          >
            {label}
          </button>

        ))}

      </nav>

      <button
        className="menu-btn"
        onClick={() => setOpen(!open)}
      >
        {open ? "✕" : "☰"}
      </button>

      <AnimatePresence>

        {open && (

          <motion.nav
            className="mobile-nav"
            initial={{
              opacity: 0,
              y: -10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: -10
            }}
          >

            {links.map(([label, id]) => (

              <button
                key={id}
                onClick={() => scrollToSection(id)}
              >
                {label}
              </button>

            ))}

          </motion.nav>

        )}

      </AnimatePresence>

    </header>
  );
}

export default Navbar;