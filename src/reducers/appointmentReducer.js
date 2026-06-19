export const initialState = {
  appointments: []
};


export function appointmentReducer(state, action) {

  switch(action.type) {

    case "ADD":
      return {
        ...state,
        appointments:[
          ...state.appointments,
          action.payload
        ]
      };


    case "DELETE":
      return {
        ...state,
        appointments:
          state.appointments.filter(
            item => item.id !== action.payload
          )
      };


    default:
      return state;
  }

}