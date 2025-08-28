// store.ts
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import userReducer from "./Slices/userSlice";
import { api } from "./services/productApi";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["user"], // persist only user slice
};

const rootReducer = combineReducers({
  user: userReducer,
  [api.reducerPath]: api.reducer, // 👈 add RTK Query reducer
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // needed for redux-persist
    }).concat(api.middleware), // 👈 add RTK Query middleware,
});

export const persistor = persistStore(store);

// Infer types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
