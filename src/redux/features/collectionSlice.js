import { createSlice } from "@reduxjs/toolkit";
import { Bounce, toast } from "react-toastify";

const initialState = {
  items: JSON.parse(localStorage.getItem("collection")) || [],
};

export const collectionSlice = createSlice({
  name: "collections",
  initialState,
  reducers: {
    addCollections(state, action) {
      const alreadyExist = state.items.find(
        (item) => item.id === action.payload.id,
      );
      if (!alreadyExist) {
        state.items.push(action.payload);
        localStorage.setItem("collection", JSON.stringify(state.items));
      } 
    },
    removefromCollections(state, action) {
      state.items = state.items.filter((item) => item.id != action.payload);
      localStorage.setItem("collection", JSON.stringify(state.items));
    },
    clearCollections(state) {
      state.items = [];
      localStorage.removeItem("collection");
    },
    tostysucess(state, action) {
      toast.success(action.payload, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
    },
    tostyinfo(state, action) {
      toast.info(action.payload, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
    },
  },
});

export const { addCollections, removefromCollections,clearCollections, tostysucess,tostyinfo } =
  collectionSlice.actions;
export default collectionSlice.reducer;
