import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Character } from "../../interface/CharacterInterface";
import type { RootState } from "../../store/store";
import { fetchAllCharacters } from "../../api/CharacterApi";

interface CharacterState {
    characters: Character[];
    status: 'idle' | 'loading' | 'success' | 'failed';
    error: string | null;
    searchTerm: string;
}

const initialState: CharacterState = {
    characters: [],
    status: 'idle',
    error: null,
    searchTerm: ""
};

const characterSlice = createSlice({
    name: "characters",
    initialState,
    reducers: {
        setSearchTerm: (state, action: PayloadAction<string>) => {
            state.searchTerm = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchAllCharacters.pending, (state) => {
                state.status = 'loading'
                state.error = null
            })
            .addCase(fetchAllCharacters.fulfilled, (state, action: PayloadAction<Character[]>) => {
                state.status = 'success'
                state.characters = action.payload
            })
            .addCase(fetchAllCharacters.rejected, (state, action) => {
                state.status = 'failed';
                state.error = (action.payload as string) || action.error.message || 'Something went wrong';
            })
    },
});

export const { setSearchTerm } = characterSlice.actions;

export const selectAllCharacters = (state: RootState) => state.characters.characters;
export const selectCharacterStatus = (state: RootState) => state.characters.status;
export const selectCharacterError = (state: RootState) => state.characters.error;
export const selectSearchTerm = (state: RootState) => state.characters.searchTerm;

export default characterSlice.reducer;
