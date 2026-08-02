"use client";

import { useEffect, useRef, useState } from "react";
import { FiLink } from "react-icons/fi";
import { FaFacebook, FaXTwitter } from "react-icons/fa6";
import { AnimatePresence, motion } from "motion/react";
import { Upload } from "lucide-react";

const Sharebutton = () => {
  const items = [
    {
      label: "Copy Link",
      icon: <FiLink className="size-4" />,
    },
    {
      label: "Share on X",
      icon: <FaXTwitter className="size-4" />,
    },
    {
      label: "Share on Facebook",
      icon: <FaFacebook className="size-4 text-blue-600" />,
    },
  ];

  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (menuRef.current?.contains(target)) return;
      if (buttonRef.current?.contains(target)) return;

      setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="flex h-screen w-full items-center justify-center">
      <motion.button
        ref={buttonRef}
        onClick={() => setOpen((prev) => !prev)}
        layoutId="sharebutton"
        className=" absolute rounded-[10px]  px-2 py-2 shadow-xs ring-1 ring-neutral-300 transition-all duration-200 hover:bg-neutral-100 active:scale-95"
      >
        <Upload className="size-4" />
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
              y: 2,
            }}
            animate={{
              opacity: 1,

              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.95,
              y: -2,
            }}
            style={{
              transformOrigin: "top center",
            }}
            className="relative top-25 left-15 flex h-full  items-center justify-center"
          >
            {/* ref belongs here */}
            <div
              ref={menuRef}
              className="rounded-xl px-1 border border-neutral-200 bg-white py-2 shadow-sm"
            >
              {items.map((item, index) => (
                <div
                  key={index}
                  className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 transition-colors hover:bg-neutral-100"
                >
                  {item.icon}
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Sharebutton;
