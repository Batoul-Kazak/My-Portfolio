import React from 'react'
import { useProjectFilters } from '../../../../hooks/useProjectFilters'

export default function SkillsAndTechnologies({ project }) {
    const { expandedProjectSkills,
        setExpandedProjectSkills } = useProjectFilters();
    return (
        <div className="flex flex-col gap-2 ">
            <p className="font-bold text-primary-400">Skills and Technologies</p>
            <div className="flex gap-2 flex-wrap">{project.skills.map((skill: string, i) =>
                ((i < 5 && expandedProjectSkills != project.id) || expandedProjectSkills == project.id) &&
                (
                    <span key={skill} className="sm:p-2 p-1 px-2 text-xs font-bold transition-all rounded-sm duration-300 hover:shadow-lg dark:bg-light-500 text-light-500 dark:text-primary-500 bg-dark-400">{skill}</span>)
            )
            }
                {project.skills.length >= 5 && <button className="text-sm text-secondary-500" onClick={() => setExpandedProjectSkills(projectSkill => projectSkill === project.id ? null : project.id)}>{expandedProjectSkills === project.id ? "show less skills" : "show more skills"}</button>}
            </div>
        </div>
    )
}
