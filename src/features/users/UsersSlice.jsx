// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";

// // API URL
// const BASE_URL = "https://6987793c8bacd1d773ed7a69.mockapi.io/CurdApi";

// // GET all users
// export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
//   const response = await axios.get(BASE_URL);
//   return response.data;
// });

// // CREATE user
// export const createUser = createAsyncThunk(
//   "users/createUser",
//   async (userData) => {
//     const response = await axios.post(BASE_URL, userData);
//     return response.data;
//   }
// );

// // UPDATE user
// export const updateUser = createAsyncThunk(
//   "users/updateUser",
//   async ({ id, userData }) => {
//     const response = await axios.put(`${BASE_URL}/${id}`, userData);
//     return response.data;
//   }
// );

// // DELETE user
// export const deleteUser = createAsyncThunk(
//   "users/deleteUser",
//   async (id) => {
//     await axios.delete(`${BASE_URL}/${id}`);
//     return id;
//   }
// );

// const usersSlice = createSlice({
//   name: "users",
//   initialState: { users: [], status: null },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchUsers.fulfilled, (state, action) => {
//         state.users = action.payload;
//       })
//       .addCase(createUser.fulfilled, (state, action) => {
//         state.users.push(action.payload);
//       })
//       .addCase(updateUser.fulfilled, (state, action) => {
//         state.users = state.users.map((user) =>
//           user.id === action.payload.id ? action.payload : user
//         );
//       })
//       .addCase(deleteUser.fulfilled, (state, action) => {
//         state.users = state.users.filter((user) => user.id !== action.payload);
//       });
//   },
// });

// export default usersSlice.reducer;



import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL =
  "https://6987793c8bacd1d773ed7a69.mockapi.io/CurdApi";

// GET
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async () => {
    const res = await axios.get(BASE_URL);
    return res.data;
  }
);

// CREATE
export const createUser = createAsyncThunk(
  "users/createUser",
  async (userData) => {
    const res = await axios.post(BASE_URL, userData);
    return res.data;
  }
);

// UPDATE
export const updateUser = createAsyncThunk(
  "users/updateUser",
  async ({ id, userData }) => {
    const res = await axios.put(`${BASE_URL}/${id}`, userData);
    return res.data;
  }
);

// DELETE
export const deleteUser = createAsyncThunk(
  "users/deleteUser",
  async (id) => {
    await axios.delete(`${BASE_URL}/${id}`);
    return id;
  }
);

const usersSlice = createSlice({
  name: "users",
  initialState: {
    users: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.users = action.payload;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.users.push(action.payload);
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        const index = state.users.findIndex(
          (u) => u.id === action.payload.id
        );
        if (index !== -1) {
          state.users[index] = action.payload;
        }
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = state.users.filter(
          (u) => u.id !== action.payload
        );
      });
  },
});

export default usersSlice.reducer;
