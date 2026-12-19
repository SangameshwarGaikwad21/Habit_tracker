import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./fetures/auth.Slice";
import habitReducer from "./fetures/habit.slice";
import routineReducer from "./fetures/routine.slice";
import taskReducer from "./fetures/task.Slice";
import challangesReducer from "./fetures/challanges.slice";

export const store = configureStore({
  reducer: {
      auth: authReducer,
      habit: habitReducer,
      routine:routineReducer,
      task:taskReducer,
      challanges:challangesReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
