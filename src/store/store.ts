import { configureStore } from '@reduxjs/toolkit'
import characterReducer from '../features/Characters/CharacterSlice'

const store = configureStore({
    reducer: {
        characters: characterReducer
    },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;

export default store;