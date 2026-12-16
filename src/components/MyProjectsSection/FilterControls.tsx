import React from "react";
import { useProjectFilters } from "../../hooks/useProjectFilters";
import type { AppliedFilters } from "./../../types/AppliedFilters";

export default function FilterControls() {
  const {
    activeCategory,
    setActiveCategory,
    currentSubFilters,
    handleSubFilterClick,
    flatAppliedFilters,
    removeFilter,
    clearAllFilters,
    appliedFilters,
    categoryTagFilters,
    normalize,
  } = useProjectFilters();

  return (
    <section className="max-w-[800px] flex flex-col gap-2 md:gap-4">
      <div className="flex justify-between gap-2 flex-wrap w-auto md:w-[800px] bg-primary-500/50 rounded-2xl px-4 py-2">
        <div className="flex md:gap-5 gap-2 flex-wrap">
          {categoryTagFilters?.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={` px-2 hover:bg-secondary-500 text-sm sm:text-base hover:text-light-500 duration-300  py-1 rounded-xl ${category === activeCategory ? "dark:bg-primary-400/70 bg-primary-500 text-light-500 dark:text-dark-400 font-bold" : "bg-light-500 text-dark-400 dark:bg-dark-500 dark:text-light-500"} `}
            >
              {category}
            </button>
          ))}
        </div>
        <button
          className="text-light-500 px-4 border-1 border-dark-400 p-1 rounded-2xl active:bg-secondary-500 active:text-light-500"
          onClick={clearAllFilters}
        >
          Clear All Filters
        </button>
      </div>
      {activeCategory !== "All" && currentSubFilters.length > 0 && (
        <div className="flex-wrap flex gap-2 bg-secondary-400/50 rounded-2xl px-4 py-2">
          {activeCategory &&
            currentSubFilters?.map((val) => {
              const categoryKey = activeCategory as keyof AppliedFilters;
              const activeFilter = appliedFilters[categoryKey]?.has(
                normalize(val),
              );
              return (
                <button
                  key={val}
                  rounded-2xl
                  font-bold
                  onClick={() => handleSubFilterClick(val)}
                  className={`px-2 text-sm sm:text-base py-1 rounded-xl  hover:text-light-500 hover:bg-secondary-500 ${activeFilter ? "bg-primary-400/70 text-dark-500 border-1 border-dark-400" : "bg-light-500 dark:bg-dark-500 dark:text-light-500 text-secondary-500"}`}
                >
                  {val}
                </button>
              );
            })}
        </div>
      )}
      {/* <hr /> */}
      {flatAppliedFilters.length > 0 && (
        <div className="max-w-[600px] flex flex-col gap-4">
          <h4>Applied Filters:</h4>
          <div className="flex flex-wrap gap-2 bg-primary-500/50 px-4 py-2 rounded-xl">
            {flatAppliedFilters.map(({ category, value }) => (
              <div
                className=" rounded-[4px] text-xs px-4 py-2 font-bold bg-light-500 text-sm sm:text-base dark:bg-dark-500  dark:text-light-500"
                key={`${category}-${value}`}
                onClick={() =>
                  removeFilter(value as keyof AppliedFilters, value)
                }
              >
                {category}: {value}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
