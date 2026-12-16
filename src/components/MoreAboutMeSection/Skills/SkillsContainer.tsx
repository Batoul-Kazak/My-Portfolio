import React from "react";
import Skill from "./Skill";
import { MY_SKILLS } from "../../../constants/MySkills";
// import ScrollReveal from "../../ScrollReveal";

export default function SkillsContainer() {
  return (
    <div className="flex flex-col gap-4 md:col-span-2 lg:col-span-1 lg:px-0 md:px-30 justify-center">
      <h2 className="dark:text-secondary-400 text-secondary-500 sm:text-4xl text-3xl">
        My Skills
      </h2>
      <div>
        <h3 className="text-primary-500 font-bold">Web Development</h3>
        <hr />
        <div className="grid grid-cols-1 pt-4 lg:grid-cols-2 gap-4 place-content-center">
          {MY_SKILLS.map(
            (skill) =>
              skill.type == "web development" && (
                <Skill
                  key={skill.id}
                  name={skill.name}
                  estimation={skill.estimation}
                  showEstimation={true}
                />
              ),
          )}
        </div>
      </div>
      <div>
        <h3 className="text-primary-500 font-bold">General</h3>
        <hr />
        <div className="grid grid-cols-1 pt-4 lg:grid-cols-2 gap-4 place-content-center">
          {MY_SKILLS.map(
            (skill) =>
              skill.type == "general" && (
                <Skill
                  key={skill.id}
                  name={skill.name}
                  estimation={skill.estimation}
                  showEstimation={true}
                />
              ),
          )}
        </div>
      </div>
      <div className="w-full h-1 md:w-0 px-10 dark:bg-light-500 bg-dark-500"></div>
    </div>
  );
}
