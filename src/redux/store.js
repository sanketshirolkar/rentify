// src/redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";

export function makeStore(preloadedState) {
  return configureStore({
    reducer: {
      auth: authReducer,
    },
    preloadedState,
    // devTools defaults true in dev; fine to leave as-is
  });
}