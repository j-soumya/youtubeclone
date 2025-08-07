import { configureStore } from "@reduxjs/toolkit";
import appSlice from './appSlice';
const store = configureStore({
    reducer: {
        // Add your reducers here
        app: appSlice,
    }
});

export default store;