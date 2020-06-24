import { OVERDUE_FETCH_SUCCESS, OVERDUE_FETCH_FAILURE } from "./types";

const initialState = {
  overDueData: [],
  loading: true,
  error: null,
};

export default function (state = initialState, action) {
  const { type, payload } = action;

  switch (type) {
    case OVERDUE_FETCH_SUCCESS:
      return {
        ...state,
        overDueData: payload.data,
        loading: false,
      };
    case OVERDUE_FETCH_FAILURE:
      return {
        ...state,
        overDueData: [],
        loading: false,
        error: payload,
      };
    default:
      return state;
  }
}
