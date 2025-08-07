import "./App.css";
import SearchFilter from "./components/SearchFilter/SearchFilter";
import { Box, CircularProgress, Container, Typography } from "@mui/material";
import { useEffect } from "react";
import { fetchAllCharacters } from "./api/CharacterApi";
import { useAppDispatch, useAppSelector } from "./store/hook";
import {
    selectAllCharacters,
    selectCharacterError,
    selectCharacterStatus,
    selectSearchTerm,
} from "./features/Characters/CharacterSlice";
import CharacterCard from "./components/CharacterCard/CharacterCard";

function App() {
    const dispatch = useAppDispatch();
    const characters = useAppSelector(selectAllCharacters);
    const status = useAppSelector(selectCharacterStatus);
    const error = useAppSelector(selectCharacterError);
    const searchTerm = useAppSelector(selectSearchTerm);

    useEffect(() => {
        if (status == "idle") {
            dispatch(fetchAllCharacters());
        }
    }, [status, dispatch]);

    const filteredData = characters.filter((character) => {
        character.fullName.toLowerCase().includes(searchTerm.toLowerCase())
    })
    console.log(searchTerm);
    

    let content;
    if (status === "idle" || status === "loading") {
        content = (
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100%",
                }}
            >
                <CircularProgress size={60} sx={{ color: "#3f51b5" }} />
                <Typography variant="h6" sx={{ ml: 2, mt: 2, color: "#555" }}>
                    Loading characters...
                </Typography>
            </Box>
        );
    } else if (status === "success") {
        content = (
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, 1fr)",
                        md: "repeat(3, 1fr)",
                        lg: "repeat(4, 1fr)",
                    },
                    gap: 2,
                    mt: 4,
                }}
            >
                {characters.map((character) => (
                    <CharacterCard key={character.id} {...character} />
                ))}
            </Box>
        );
    } else if (status === "failed") {
        content = <Typography color="error">Error: {error}</Typography>;
    }

    return (
        <Container sx={{ display: "flex", flexDirection: "column" }}>
            <Typography
                variant="h1"
                sx={{ fontWeight: "bold" }}
                textAlign={"center"}
            >
                Game Of Thrones
            </Typography>
            <SearchFilter />
            <Box sx={{height:'100%', display:'flex', alignItems: 'center', justifyContent: 'center'}}>{content}</Box>
        </Container>
    );
}

export default App;
