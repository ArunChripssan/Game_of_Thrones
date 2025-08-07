import {
    Box,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    TextField,
} from "@mui/material";
import React from "react";
import { useAppDispatch, useAppSelector } from "../../store/hook";
import { selectSearchTerm, setSearchTerm } from "../../features/Characters/CharacterSlice";

const SearchFilter: React.FC = () => {
    const dispatch = useAppDispatch();
    const searchTerm = useAppSelector(selectSearchTerm)
    const [family, setFamily] = React.useState<string>("All");

    // console.log(searchTerm);

    return (
        <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: "40px" }}>
            <TextField
                label="Character Name"
                value={searchTerm}
                onChange={(event) => {
                    dispatch(setSearchTerm(event.target.value));
                }}
                placeholder="Search for characters..."
                fullWidth
            />
            <FormControl fullWidth>
                <InputLabel id="family-select-label">Family</InputLabel>
                <Select
                    labelId="family-select-label"
                    id="family-select"
                    value={family}
                    label="Family"
                    onChange={(e) => setFamily(e.target.value as "da" | "ff")}
                >
                    <MenuItem value="da">da</MenuItem>
                    <MenuItem value="da">da</MenuItem>
                    <MenuItem value="ff">ff</MenuItem>
                </Select>
            </FormControl>
        </Box>
    );
};

export default SearchFilter;
