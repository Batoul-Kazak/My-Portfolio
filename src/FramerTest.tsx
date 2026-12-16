import { motion } from "framer-motion";

export default function FramerTest() {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-50">
      <motion.div
        // The starting state (invisible and pushed down)
        initial={{ opacity: 0, y: 100, scale: 0.5 }}
        // The ending state (visible and in place)
        animate={{ opacity: 1, y: 0, scale: 1 }}
        // The animation physics
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="w-64 h-64 bg-indigo-600 rounded-2xl shadow-2xl flex items-center justify-center"
      >
        <h1 className="text-white text-2xl font-bold">Framer Works!</h1>
      </motion.div>
    </div>
  );
}
