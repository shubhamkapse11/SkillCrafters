import { createSlice } from "@reduxjs/toolkit";

// The login token lives in sessionStorage, not localStorage, so nobody is
// logged in by default when the app is opened in a new tab/window (e.g. after
// `npm run dev`). It still survives a page refresh within the same tab.
// Clear any token left in localStorage by older versions of the app.
localStorage.removeItem("token");
localStorage.removeItem("user");

const storedToken = sessionStorage.getItem("token");

const initialState = {
  signupData: null,
  loading: false,
  token: storedToken ? JSON.parse(storedToken) : null,
};

const authSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    setSignupData(state, value) {
      state.signupData = value.payload;
    },
    setLoading(state, value) {
      state.loading = value.payload;
    },
    setToken(state, value) {
      state.token = value.payload;
    },
  },
});

export const { setSignupData, setLoading, setToken } = authSlice.actions;

export default authSlice.reducer;
