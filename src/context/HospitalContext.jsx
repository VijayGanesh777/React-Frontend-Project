import { createContext, useReducer } from "react";
import {
  appointmentReducer,
  initialState
} from "../reducers/appointmentReducer";


export const HospitalContext = createContext();


export function HospitalProvider({ children }) {

  const [state, dispatch] = useReducer(
    appointmentReducer,
    initialState
  );


  return (
    <HospitalContext.Provider
      value={{
        state,
        dispatch
      }}
    >
      {children}
    </HospitalContext.Provider>
  );
}