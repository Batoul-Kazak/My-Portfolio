import React from "react";
import { motion } from "framer-motion";

export default function Certificate({
  date,
  grantedFrom,
  company,
  name,
  degree,
  description,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex flex-col gap-2"
    >
      <h3 className="text-primary-500 font-bold">{name}</h3>
      <div className="flex justify-between">
        <h4>{grantedFrom}</h4>
        <h4>{company}</h4>
        <h4>{date}</h4>
      </div>
      <p>{description}</p>
    </motion.div>
  );
}
