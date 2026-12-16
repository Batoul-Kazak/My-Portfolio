// import type { Service } from "../../types/Service"
// type ServiceComponentType = {
//     index: number;
//     service: Service
// }

// export default function Service({ index, service }: ServiceComponentType) {
//     return (
//         <div className={` p-4 flex flex-col gap-5 rounded-2xl radical-gradient-dark ${index % 2 == 0 ? "md:-translate-y-10 rounded-none md:rounded-tl-2xl " : " rounded-none md:rounded-br-2xl"} ${index == 1 ? "md:rounded-tr-4xl" : index == 2 ? "md:rounded-bl-4xl" : ""}`}>
//             <h3 className="font-bold">{service.title}</h3>
//             <p>{service.description}</p>
//         </div>)
// }

import { motion, type Variants } from "framer-motion";
import type { Service } from "../../types/Service";

type ServiceComponentType = {
  index: number;
  service: Service;
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Service({ index, service }: ServiceComponentType) {
  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      transition={{ delay: index * 0.15 }}
      className={`p-4 flex flex-col border-2 border-double border-gray-400  gap-5 rounded-2xl radical-gradient-dark ${
        index % 2 == 0
          ? "md:-translate-y-10 rounded-none md:rounded-tl-2xl"
          : "rounded-none md:rounded-br-2xl"
      } ${
        index == 1 ? "md:rounded-tr-4xl" : index == 2 ? "md:rounded-bl-4xl" : ""
      }`}
    >
      <h3 className="font-bold">{service.title}</h3>
      <p>{service.description}</p>
    </motion.div>
  );
}
