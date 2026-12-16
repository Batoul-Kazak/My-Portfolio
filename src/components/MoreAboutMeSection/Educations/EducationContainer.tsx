import React from "react";
import Education from "./Education";
import { MY_EDUCATION } from "../../../constants/MyEducation";

export default function EducationContainer() {
  return (
    <section className="flex flex-col gap-10  md:place-items-center">
      <h2 className="dark:text-secondary-400 text-secondary-500 sm:text-4xl text-3xl ">
        My Education
      </h2>
      {MY_EDUCATION.map((edu) => (
        <Education
          key={edu.id}
          dateRange={edu.dateRange}
          name={edu.name}
          average={edu.average}
          university={edu.university}
          description={edu.description}
        />
      ))}
      <div className="w-full h-1 md:w-0 px-10 dark:bg-light-500 bg-dark-500"></div>
    </section>
  );
}
