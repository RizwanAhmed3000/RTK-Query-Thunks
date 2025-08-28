// userSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import type { RootState } from "../store";
// import { RootState } from "./store";

// Define user profile type
export interface UserProfile {
  id: number;
  name: string;
  email: string;
  avatar?: string;
}

// Slice state
interface UserState {
  profile: UserProfile | null;
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  profile: null,
  loading: false,
  error: null,
};

// Async thunk
export const fetchUserProfile = createAsyncThunk<
  UserProfile, // return type
  number, // argument type (userId)
  { rejectValue: string }
>("user/fetchProfile", async (userId, { rejectWithValue }) => {
  try {
    const response = await axios.get<UserProfile>(`/api/users/${userId}`);
    return response.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data || "Something went wrong");
  }
});

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    logout: (state) => {
      state.profile = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchUserProfile.fulfilled,
        (state, action: PayloadAction<UserProfile>) => {
          state.loading = false;
          state.profile = action.payload;
        }
      )
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to load profile";
      });
  },
});

export const { logout } = userSlice.actions;
export default userSlice.reducer;

// Selector (typed)
export const selectUser = (state: RootState) => state.user;
