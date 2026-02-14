import { useMemo, useState } from "react";
import { MY_PROJECTS } from "../constants/MyProjects";
import type { AppliedFilters } from "./../types/AppliedFilters"


const categoryTagFilters = ["All", "Tags", "Year", "Rating", "Skills", "Status"];


const normalize = (str: string) => String(str).toLowerCase().trim();

export function useProjectFilters()
{
    const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);
    const [expandedProjectSkills, setExpandedProjectSkills] = useState<string | null>(null);

    const allTags = [...new Set(MY_PROJECTS.map(project => project.tag))].sort();
    const allYears = [...new Set(MY_PROJECTS.map(project => project.year))].sort((a, b) => (b - a));
    const allRatings = [...new Set(MY_PROJECTS.map(project => project.myRating))].sort((a, b) => (b - a));
    const allSkills = [...new Set(MY_PROJECTS.flatMap(project => project.skills))].sort();
    const allStatus = [...new Set(MY_PROJECTS.flatMap(project => project.status))].sort();

    const [activeCategory, setActiveCategory] = useState<string | null>("All");
    const [appliedFilters, setAppliedFilters] = useState<AppliedFilters>({
        Tags: new Set(),
        Year: new Set(),
        Rating: new Set(),
        Skills: new Set(),
        Status: new Set(),
    });

    const currentSubFilters = useMemo(() => {
        if (!activeCategory) return [];
        switch (activeCategory) {
            case 'Tags': return allTags;
            case 'Year': return allYears;
            case 'Rating': return allRatings;
            case 'Skills': return allSkills;
            case 'Status': return allStatus;
        }
    }, [activeCategory, allTags, allYears, allSkills, allRatings, allStatus]);

    const handleSubFilterClick = (value: string) => {
        if (!activeCategory) return;
        const normalizedValue = normalize(value);

        setAppliedFilters(prev => {
            const currentSet = prev[activeCategory];
            const newSet = new Set(currentSet);

            if (newSet.has(normalizedValue)) {
                newSet.delete(normalizedValue);
            } else {
                newSet.add(normalizedValue);
            }

            return {
                ...prev,
                [activeCategory]: newSet
            };
        });
    };

    const removeFilter = (category: keyof AppliedFilters, value: string) => {
        const normalizedValue = normalize(value);
        setAppliedFilters(prev => {
            const newSet = new Set(prev[category]);
            newSet.delete(normalizedValue);
            return {
                ...prev,
                [category]: newSet
            };
        });
    };

    const clearAllFilters = () => {
        setActiveCategory("All");
        setAppliedFilters({
            Tags: new Set(),
            Year: new Set(),
            Rating: new Set(),
            Skills: new Set(),
            Status: new Set(),
        });
    };


    const flatAppliedFilters = useMemo(() => {
        const result: { category: string, value: string }[] = [];
        Object.entries(appliedFilters).forEach(([category, valueSet]) => {
            valueSet.forEach(value => {
                result.push({ category: category, value: value });
            })
        });
        return result;
    }, [appliedFilters]);

    const filteredProjects = useMemo(() => {
        return MY_PROJECTS.filter(project => {
            if (activeCategory === "All") {
                return MY_PROJECTS;
            }

            if (appliedFilters.Tags.size > 0 && !appliedFilters.Tags.has(normalize(project.tag))) return false;

            if (appliedFilters.Year.size > 0 && !appliedFilters.Year.has(String(project.year))) return false;

            if (appliedFilters.Rating.size > 0 && !appliedFilters.Rating.has(String(project.myRating))) return false;

            if (appliedFilters.Skills.size > 0 && !project.skills.some(skill => appliedFilters.Skills.has(normalize(skill)))) return false;

            if (appliedFilters.Status.size > 0 && !appliedFilters.Status.has(normalize(project.status))) return false;

            return true;
        })
    }, [appliedFilters]);

    return {
    activeCategory,
    setActiveCategory,
    appliedFilters,
    currentSubFilters,
    flatAppliedFilters,
    filteredProjects,

    handleSubFilterClick,
    removeFilter,
    clearAllFilters,

    categoryTagFilters,
    normalize,

    expandedProjectId,
    setExpandedProjectId,
    expandedProjectSkills,
    setExpandedProjectSkills,
  };
}