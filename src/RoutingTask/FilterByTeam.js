import React, { useState, useEffect } from "react";
import Stack from "@mui/material/Stack";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import data from "./players.json";
import { useSearchParams } from "react-router";

const FilterByTeam = () => {
  const [team, setTeam] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();

  const teams = [
    ...new Set(
      data.categories.flatMap((cat) => cat.players.map((p) => p.team)),
    ),
  ];

  const handleChange = (value) => {
    if (team.includes(value)) {
      setTeam(team.filter((t) => t !== value));
    } else {
      setTeam([...team, value]);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(searchParams);

    params.delete("team");

    team.forEach((t) => params.append("team", t));

    setSearchParams(params);
  }, [team]);

  return (
    <Stack>
      <h3>Filter By Team</h3>

      {teams.map((t) => (
        <FormControlLabel
          key={t}
          label={t}
          control={
            <Checkbox
              checked={team.includes(t)}
              onChange={() => handleChange(t)}
            />
          }
        />
      ))}
    </Stack>
  );
};

export default FilterByTeam;
