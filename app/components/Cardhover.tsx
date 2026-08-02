"use client";

import { motion, type Variants } from "motion/react";

interface CardConfig {
  rest: { x: number; y: number; rotate: number };
  hover: { x: number; y: number; rotate: number };
}

interface CardPreview {
  eyebrow: string;
  title: string;
  accent: string;
  surface: string;
  detail: string;
}

const CARDS: CardConfig[] = [
  { rest: { x: -3, y: 8, rotate: -6 }, hover: { x: -50, y: -50, rotate: -16 } },
  { rest: { x: -1, y: 9, rotate: -2 }, hover: { x: -10, y: -55, rotate: -12 } },
  { rest: { x: 1, y: 10, rotate: 2 }, hover: { x: 34, y: -60, rotate: 6 } },
  { rest: { x: 3, y: 11, rotate: 6 }, hover: { x: 76, y: -50, rotate: 16 } },
];

const CARD_SPRING = { type: "spring", stiffness: 400, damping: 20 } as const;
const FLAP_SPRING = { type: "spring", stiffness: 400, damping: 25 } as const;

const PREVIEWS: CardPreview[] = [
  {
    eyebrow: "Atlas",
    title: "Issue 04",
    accent: "bg-[#d95f33]",
    surface: "from-[#f8f1e3] via-[#efe4cf] to-[#d9ccb6]",
    detail: "bg-[#3a3128]",
  },
  {
    eyebrow: "Draft",
    title: "System",
    accent: "bg-[#1d5c63]",
    surface: "from-[#f4f5ef] via-[#dbe3da] to-[#b8c9bf]",
    detail: "bg-[#132b2d]",
  },
  {
    eyebrow: "North",
    title: "Launch",
    accent: "bg-[#2849c7]",
    surface: "from-[#f5efe8] via-[#e7d3c1] to-[#c6b0a1]",
    detail: "bg-[#211b17]",
  },
  {
    eyebrow: "Field",
    title: "Notes",
    accent: "bg-[#567a46]",
    surface: "from-[#f6f0dd] via-[#e4d8b6] to-[#cbc08d]",
    detail: "bg-[#303224]",
  },
];

const containerVariants: Variants = {
  rest: {},
  hover: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = (card: CardConfig): Variants => ({
  rest: { ...card.rest, scale: 0.85, opacity: 0.9 },
  hover: { ...card.hover, scale: 2, opacity: 1 },
});

const flapVariants: Variants = {
  rest: { y: 0, scaleY: 1, rotateX: 0 },
  hover: { y: 3, scaleY: 1.08, rotateX: -22 },
};

export default function CardFan() {
  return (
    <motion.div
      className="relative flex h-24 w-full items-center justify-center"
      variants={containerVariants}
      initial="rest"
      whileHover="hover"
    >
      <FolderBack />

      {CARDS.map((card, i) => (
        <motion.div
          key={i}
          className="absolute top-2 z-10 h-12 w-9 overflow-hidden rounded-[0.6rem] border border-black/8 bg-[#f8f2e8] p-[3px] shadow-[0_10px_24px_rgba(55,34,18,0.16)]"
          variants={cardVariants(card)}
          transition={CARD_SPRING}
        >
          <CardContent preview={PREVIEWS[i % PREVIEWS.length]} />
        </motion.div>
      ))}

      <FolderFlap />
    </motion.div>
  );
}

function CardContent({ preview }: { preview: CardPreview }) {
  return (
    <div
      className={`flex h-full flex-col justify-between rounded-[0.45rem] bg-gradient-to-br p-1 ${preview.surface}`}
    >
      <div>
        <div className="mb-1 flex items-center justify-between">
          <span className="text-[4px] font-semibold uppercase tracking-[0.18em] text-black/55">
            {preview.eyebrow}
          </span>
          <span className={`h-1.5 w-1.5 rounded-full ${preview.accent}`} />
        </div>

        <div className="rounded-[0.3rem] border border-black/6 bg-white/45 p-1 backdrop-blur-[1px]">
          <div className={`mb-1 h-3.5 rounded-[0.2rem] ${preview.detail}`} />
          <div className="h-[3px] w-5 rounded-full bg-black/65" />
          <div className="mt-0.5 h-[2px] w-4 rounded-full bg-black/25" />
        </div>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <div className="text-[5px] font-semibold uppercase tracking-[0.1em] text-black/75">
            {preview.title}
          </div>
          <div className="mt-0.5 h-[2px] w-6 rounded-full bg-black/20" />
        </div>
        <div className="grid grid-cols-2 gap-[2px]">
          <div className="h-[3px] w-[3px] rounded-[1px] bg-white/80" />
          <div className={`h-[3px] w-[3px] rounded-[1px] ${preview.accent}`} />
          <div className="h-[3px] w-[3px] rounded-[1px] bg-black/10" />
          <div className="h-[3px] w-[3px] rounded-[1px] bg-black/20" />
        </div>
      </div>
    </div>
  );
}

function FolderBack() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="absolute z-0 h-20 w-20"
      aria-hidden="true"
    >
      <path
        d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"
        fill="#E0900F"
      />
    </svg>
  );
}

function FolderFlap() {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className="absolute z-20 h-20 w-20"
      aria-hidden="true"
      variants={flapVariants}
      transition={FLAP_SPRING}
      style={{ transformOrigin: "50% 12%", transformPerspective: 500 }}
    >
      <path
        d="M2.7 10.4A1 1 0 0 1 3.66 9.7h17.68a1 1 0 0 1 .96 1.27l-1.8 6.4A2 2 0 0 1 18.58 19H5.42a2 2 0 0 1-1.93-1.63l-.79-7Z"
        fill="#F7B733"
      />
    </motion.svg>
  );
}
