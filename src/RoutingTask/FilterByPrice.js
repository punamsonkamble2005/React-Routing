import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { useSearchParams } from "react-router";

const FilterByPrice = () => {
  const [min, setMin] = useState();
  const [max, setMax] = useState();
  const [searchParams, setSearchParams] = useSearchParams();
  useEffect(() => {
    if (min > 0) searchParams.set("minPrice", min);
    else searchParams.delete("minPrice");
    if (max > (min || 0)) searchParams.set("maxPrice", max);
    else searchParams.delete("maxPrice");
    setSearchParams(searchParams);
  }, [min, max]);

  return (
    <Stack spacing={2}>
      <Box>
        <TextField
          type="number"
          variant="outlined"
          size="small"
          label="Min.Price"
          onChange={(e) => setMin(parseInt(e?.target?.value))}
          slotProps={{
            htmlInput: {
              min: 1,
              step: 1,
            },
          }}
        ></TextField>
      </Box>

      <Box>
        <TextField
          type="number"
          variant="outlined"
          size="small"
          label="Max.Price"
          onChange={(e) => setMax(parseInt(e?.target?.value))}
          slotProps={{
            htmlInput: {
              min: 1,
              step: 1,
            },
          }}
        ></TextField>
      </Box>
    </Stack>
  );
};

export default FilterByPrice;
