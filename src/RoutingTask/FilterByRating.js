import React, { useEffect, useState } from "react";
import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useSearchParams } from "react-router";
import Box from "@mui/material/Box";

const FilterByRating = () => {
  const [selected, setSelected] = useState(0);
  const [searchParams, setSearchParams] = useSearchParams();
  useEffect(() => {
    if (selected > 0 && selected <= 5) {
      searchParams.set("rating", selected);
    } else {
      searchParams.delete("rating");
    }
    setSearchParams(searchParams);
  }, [selected]);
  return (
    <Stack spacing={2}>
      <Typography onClick={() => setSelected(0)}>Clear </Typography>
      <Box onClick={() => setSelected(1)}>
        <Rating name="read-only" value={1} readOnly />
      </Box>
      <Box onClick={() => setSelected(2)}>
        <Rating name="read-only" value={2} readOnly />
      </Box>
      <Box onClick={() => setSelected(3)}>
        <Rating name="read-only" value={3} readOnly />
      </Box>
      <Box
        sx={{ display: "flex", alignItems: "center" }}
        onClick={() => setSelected(4)}
      >
        <Rating name="read-only" value={4} readOnly /> <span> &amp; above</span>
      </Box>
    </Stack>
  );
};

export default FilterByRating;
