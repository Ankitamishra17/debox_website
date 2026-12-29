import React from "react";
import { motion } from "framer-motion";

const container = {
  hidden: {},
  visible: (delay) => ({ transition: { staggerChildren: 0.15, delayChildren: delay } }),
};

const word = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function WordReveal({ text, as = "p", className = "", delay = 0 }) {
  const Tag = motion[as];

  return (
    <Tag
      className={className}
      variants={container}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      {text.split(" ").map((w, i) => (
        <React.Fragment key={i}>
          <motion.span variants={word} className="inline-block">
            {w}
          </motion.span>{" "}
        </React.Fragment>
      ))}
    </Tag>
  );
}