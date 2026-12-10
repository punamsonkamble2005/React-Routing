import React from "react";
import data from "./players.json";
import PlayerCheckBoxList from "./PlayerCheckBoxList";

const FilterByTeam = () => {
  const teams = [
    ...new Set(
      data.categories.flatMap((cat) => cat.players.map((p) => p.team)),
    ),
  ];

  return (
    <>
      <h3>Filter By Team</h3>
      <PlayerCheckBoxList items={teams} paramName="team" />
    </>
  );
};

export default FilterByTeam;
