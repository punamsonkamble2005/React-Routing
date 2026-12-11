import React, { useState, useEffect } from "react";
import Stack from "@mui/material/Stack";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import data from "./players.json";
import { useSearchParams } from "react-router";

const FilterByAge = () => {
  const [age, setAge] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();

  const ages = [
    ...new Set(data.categories.flatMap((cat) => cat.players.map((p) => p.age))),
  ];

  useEffect(() => {
    const params = new URLSearchParams(searchParams);

    params.delete("age");

    age.forEach((a) => params.append("age", a));

    setSearchParams(params);
  }, [age]);

  const handleChange = (value) => {
    if (age.includes(value)) {
      setAge(age.filter((a) => a !== value));
    } else {
      setAge([...age, value]);
    }
  };

  return (
    <Stack>
      <h3>Filter By Age</h3>

      {ages.map((a) => (
        <FormControlLabel
          key={a}
          label={a}
          control={
            <Checkbox
              checked={age.includes(a)}
              onChange={() => handleChange(a)}
            />
          }
        />
      ))}
    </Stack>
  );
};

export default FilterByAge;
