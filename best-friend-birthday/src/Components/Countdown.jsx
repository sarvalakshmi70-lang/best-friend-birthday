import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function getNextBirthday() {

  const now = new Date();

  let year = now.getFullYear();

  let birthday = new Date(
    year,
    7,
    19,
    0,
    0,
    0
  );

  if (now > birthday) {

    birthday = new Date(
      year + 1,
      7,
      19,
      0,
      0,
      0
    );

  }

  return birthday;
}


function calculateTime() {

  const now = new Date();

  if (
    now.getMonth() === 7 &&
    now.getDate() === 19
  ) {

    return {
      today: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    };

  }

  const birthday = getNextBirthday();

  const difference =
    birthday.getTime() - now.getTime();

  const totalSeconds =
    Math.floor(difference / 1000);

  return {

    today: false,

    days: Math.floor(
      totalSeconds / 86400
    ),

    hours: Math.floor(
      (totalSeconds % 86400) / 3600
    ),

    minutes: Math.floor(
      (totalSeconds % 3600) / 60
    ),

    seconds:
      totalSeconds % 60
  };
}


function Countdown() {

  const [time, setTime] =
    useState(calculateTime());

  useEffect(() => {

    const timer = setInterval(() => {

      setTime(calculateTime());

    }, 1000);

    return () => clearInterval(timer);

  }, []);


  return (

    <section
      id="countdown"
      className="section soft-section"
    >

      <div className="section-heading">

        <span>🎂</span>

        <h2>
          Counting Down to Your Special Day
        </h2>

        <p>
          Because one day of celebrating
          you is never enough ✨
        </p>

      </div>


      {time.today ? (

        <motion.div
          className="today-card"
          initial={{
            scale: 0.8,
            opacity: 0
          }}
          whileInView={{
            scale: 1,
            opacity: 1
          }}
          viewport={{
            once: true
          }}
        >

          Today is Your Special Day!
          🎉🎂

        </motion.div>

      ) : (

        <div className="countdown-grid">

          <div className="count-box">
            <strong>
              {String(time.days).padStart(2, "0")}
            </strong>
            <span>Days</span>
          </div>

          <div className="count-box">
            <strong>
              {String(time.hours).padStart(2, "0")}
            </strong>
            <span>Hours</span>
          </div>

          <div className="count-box">
            <strong>
              {String(time.minutes).padStart(2, "0")}
            </strong>
            <span>Minutes</span>
          </div>

          <div className="count-box">
            <strong>
              {String(time.seconds).padStart(2, "0")}
            </strong>
            <span>Seconds</span>
          </div>

        </div>

      )}

    </section>
  );
}

export default Countdown;