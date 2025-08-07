import { createAsyncThunk } from "@reduxjs/toolkit";
import type { Character } from "../interface/CharacterInterface";
import axios from "axios";

export const BASE_URL = "https://thronesapi.com/api/v2";

export const fetchAllCharacters = createAsyncThunk<Character[], void>(
    "fetchAllCharacters",async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get<Character[]>(`${BASE_URL}/Characters`);
            return response.data;
            
        } catch (error) {
            if (axios.isAxiosError(error) && error.message) {
                return rejectWithValue(error.message);
            }
            return rejectWithValue("An unknown error occurred");
        }
    }
);


