import React from "react";

export default function Education({
  dateRange,
  name,
  university,
  description,
  average,
}) {
  return (
    <div className="w-full">
      <h3 className="text-primary-500 font-bold ">
        {name} <span className="text-sm text-secondary-500">{average}%</span>
      </h3>
      <div className="flex justify-between w-full">
        <h4>{dateRange}</h4>
        <h4>{university}</h4>
      </div>
      <p>{description}</p>
    </div>
  );
}
