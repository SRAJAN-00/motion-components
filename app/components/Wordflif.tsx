"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { filter, span } from "motion/react-m";

const WORD = ["Developer", "Designer", "Creator"];

function Wordflip() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setI((p) => (p + 1) % WORD.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const LONGEST_WORD = WORD.reduce((a, b) => (a.length > b.length ? a : b));

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center">
      {" "}
      <HatchLine className="h-10 w-full z-10" />
      <br></br>
      <div className="   bg-neutral-100 min-w-xl  shadow-sm mx-auto  border  border-neutral-200  flex flex-col items-center justify-center rounded-2xl h-80 mb-6 ">
        <p className="self-start pl-4">Text Flif</p>
        <div className=" bg-neutral-50 h-[90%]  w-[568px] rounded-[14px]  border   border-neutral-200 shadow-xs flex justify-center items-center">
          <span className="text-4xl font-medium text-neutral-600 ">
            I am a{" "}
          </span>

          <span className="inline-grid ml-2 ">
            <span
              className="invisible col-start-1 row-start-1 text-4xl font-bold"
              aria-hidden="true"
            >
              {LONGEST_WORD}
            </span>

            <AnimatePresence mode="wait">
              <motion.span
                key={WORD[i]}
                initial={{ opacity: 0, y: "-20%", filter: "blur(2px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: "20%", filter: "blur(2px)" }}
                transition={{ duration: 0.3 }}
                className="col-start-1 row-start-1   text-4xl font-medium text-neutral-900"
              >
                {WORD[i]}
              </motion.span>
            </AnimatePresence>
          </span>
        </div>
      </div>
      <HatchLine className="h-10 w-full z-10" />
      <HatchLine className="absolute top-0 left-80 h-full w-10 z-50" />
      <HatchLine className="absolute top-0 right-80 h-full w-10 z-50" />
    </div>
  );
}

export default Wordflip;
function HatchLine({ className = "" }) {
  return (
    <div
      className={`[background-image:repeating-linear-gradient(45deg,transparent,transparent_4px,#e5e5e5_4px,#e5e5e5_5px)] ${className}`}
    />
  );
}
