import React from "react";
import Box from "@mui/material/Box";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import List from "@mui/material/List";
import { useSearchParams } from "react-router";

const PlayerCheckBoxList = ({ items = [], paramName = "team" }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedParam = searchParams.get(paramName);
  const selectedItems = React.useMemo(
    () => (selectedParam ? selectedParam.split(",").filter(Boolean) : []),
    [selectedParam],
  );

  const updateSelection = (nextSelected) => {
    const nextParams = new URLSearchParams(searchParams);
    if (nextSelected.length > 0) {
      nextParams.set(paramName, nextSelected.join(","));
    } else {
      nextParams.delete(paramName);
    }
    setSearchParams(nextParams);
  };

  const handleToggleAll = (event) => {
    updateSelection(event.target.checked ? [...items] : []);
  };

  const handleToggleItem = (item) => (event) => {
    if (event.target.checked) {
      if (!selectedItems.includes(item)) {
        updateSelection([...selectedItems, item]);
      }
    } else {
      updateSelection(selectedItems.filter((val) => val !== item));
    }
  };

  const allChecked =
    items.length > 0 && items.every((item) => selectedItems.includes(item));
  const someChecked =
    items.some((item) => selectedItems.includes(item)) && !allChecked;

  return (
    <Box>
      <List sx={{ width: "100%", maxWidth: 360, bgcolor: "background.paper" }}>
        {items.length > 0 && (
          <FormControlLabel
            label="All"
            control={
              <Checkbox
                checked={allChecked}
                indeterminate={someChecked}
                onChange={handleToggleAll}
              />
            }
          />
        )}
        <Box sx={{ display: "flex", flexDirection: "column", ml: 3 }}>
          {items.map((item) => (
            <FormControlLabel
              key={item}
              label={item}
              control={
                <Checkbox
                  checked={selectedItems.includes(item)}
                  onChange={handleToggleItem(item)}
                />
              }
            />
          ))}
        </Box>
      </List>
    </Box>
  );
};

export default PlayerCheckBoxList;
