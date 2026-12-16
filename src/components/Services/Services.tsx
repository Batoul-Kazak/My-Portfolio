// import { MY_SERVICES } from "../../constants/MyServices"
// import { Link as ScrollLink } from 'react-scroll';
// import Service from "./Service"
// export default function Services() {
//     return (
//         <div id="services" className='grid grid-cols-1 md:grid-cols-2 md:grid-cols-[1fr_2fr] lg:grid-cols-[1fr_1fr] p-10 md:p-10 lg:p-30 pt-0 md:gap-2 lg:gap-20 gap-20'>
//             <section className='flex md:gap-15 gap-8 flex-col '>
//                 <h1 className="text-5xl">My <span className='text-primary-500'>Services</span></h1>
//                 <p className="md:px-4">I build fast, user first web interfaces that blend elegant design with robust functionality.
//                     Specializing in React, TypeScript, and responsive architecture for seamless cross device experiences.
//                     From concept to deployment clarity, performance, and accessibility at every step.</p>
//                 <div className='bg-primary-500 text-light-500 hover:scale-105 duration-300 cursor-pointer px-6 font-bold w-50 rounded-4xl py-4'>
//                     <ScrollLink to="projects-overview" smooth={true} duration={300} >View My Projects</ScrollLink>
//                 </div>
//             </section>
//             <section className="grid md:grid-cols-2 grid-cols-1 lg:gap-5 md:gap-2 gap-5 text-light-500 ">
//                 {MY_SERVICES.map((service, i) =>
//                     <Service key={service.title} index={i} service={service} />
//                 )}
//             </section>
//         </div>
//     )
// }

import { motion, type Variants } from "framer-motion";
import { MY_SERVICES } from "../../constants/MyServices";
import { Link as ScrollLink } from "react-scroll";
import Service from "./Service";

const leftSideVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const paragraphText =
  "I approach frontend development with a strict engineering mindset, prioritizing scalable architecture and maintainable code over simple implementation. Specializing in React and TypeScript, I build fast, user-first interfaces that blend elegant design with robust functionality to solve real-world problems. From initial concept to final deployment, I ensure clarity, high performance, and seamless accessibility at every step.";
//   "I build fast, user first web interfaces that blend elegant design with robust functionality. Specializing in React, TypeScript, and responsive architecture for seamless cross device experiences. From concept to deployment clarity, performance, and accessibility at every step.";
const words = paragraphText.split(" ");

export default function Services() {
  return (
    <div
      id="services"
      className="grid grid-cols-1 md:grid-cols-2 md:grid-cols-[1fr_2fr] lg:grid-cols-[1fr_1fr] p-10 md:p-10 lg:p-30 pt-0 md:gap-2 lg:gap-20 gap-20"
    >
      <motion.section
        className="flex md:gap-15 gap-8 flex-col"
        variants={leftSideVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
      >
        <motion.h1 className="text-5xl" variants={fadeUp}>
          My <span className="text-primary-500">Services</span>
        </motion.h1>

        <motion.p className="md:px-4 flex flex-wrap" variants={fadeUp}>
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.1, delay: i * 0.02 }}
              className="mr-1"
            >
              {word}
            </motion.span>
          ))}
        </motion.p>

        <motion.div
          className="bg-primary-500 text-light-500 hover:scale-105 duration-300 cursor-pointer px-6 font-bold w-50 rounded-4xl py-4"
          variants={fadeUp}
        >
          <ScrollLink to="projects-overview" smooth={true} duration={300}>
            View My Projects
          </ScrollLink>
        </motion.div>
      </motion.section>

      <section className="grid md:grid-cols-2 grid-cols-1 lg:gap-5 md:gap-2 gap-5 text-light-500 ">
        {MY_SERVICES.map((service, i) => (
          <Service key={service.title} index={i} service={service} />
        ))}
      </section>
    </div>
  );
}
