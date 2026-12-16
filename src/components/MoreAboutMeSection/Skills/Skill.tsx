// export default function Skill({ name, estimation, showEstimation }) {

//     return (
//         <div className="flex flex-col gap-2 h-\[70px]\ ">
//             <h4 className="">{name}</h4>
//             {showEstimation && <div className="bg-dark-400 rounded-xl flex place-content-start place-items-center w-full h-2">
//                 <div className={`bg-primary-500 h-full rounded-3xl `} style={{ width: `${estimation}%` }}></div>
//             </div>}

//             {!showEstimation && <div>
//                 <div className={`bg-primary-500 rounded-2xl p-3 dark:text-light-500 text-dark-500}`}>{name}</div>
//             </div>
//             }
//         </div>
//     )
// }

import { motion } from "framer-motion";

interface SkillProps {
  name: string;
  estimation?: number;
  showEstimation?: boolean;
  index?: number;
}

export default function Skill({
  name,
  estimation = 0,
  showEstimation = true,
  index = 0,
}: SkillProps) {
  const delay = index * 0.1;

  return (
    <div className="flex flex-col gap-2 h-[70px]">
      <motion.h4
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.4, delay, ease: "easeOut" }}
      >
        {name}
      </motion.h4>

      {showEstimation && (
        <div className="bg-dark-400 rounded-xl flex place-content-start place-items-center w-full h-2">
          <motion.div
            className="bg-primary-500 h-full rounded-3xl"
            initial={{ width: 0 }}
            whileInView={{ width: `${estimation}%` }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 1, delay, ease: "easeOut" }}
          />
        </div>
      )}

      {!showEstimation && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.4, delay, ease: "easeOut" }}
        >
          <div className="bg-primary-500 rounded-2xl p-3 dark:text-light-500 text-dark-500">
            {name}
          </div>
        </motion.div>
      )}
    </div>
  );
}
