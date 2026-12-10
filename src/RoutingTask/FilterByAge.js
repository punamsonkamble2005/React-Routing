import React from "react";
import data from "./players.json";
import PlayerCheckBoxList from "./PlayerCheckBoxList";

const FilterByAge = () => {
  const ages = [
    ...new Set(data.categories.flatMap((cat) => cat.players.map((p) => p.age))),
  ];

  return (
    <>
      <h3>Filter By Team</h3>
      <PlayerCheckBoxList items={ages} paramName="age" />
    </>
  );
};

export default FilterByAge;
