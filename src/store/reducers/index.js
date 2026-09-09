import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "./authReducer";
import locationTabReducer from "./locationTabReducer";

const rootReducer = combineReducers({
  auth: authReducer,
   locationTab: locationTabReducer,
});

export default rootReducer;
