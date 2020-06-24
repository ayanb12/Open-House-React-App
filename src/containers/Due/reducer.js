import { DUE_FETCH_SUCCESS, DUE_FETCH_FAILURE } from "./types";

const initialState = {
  dueData: [],
  loading: true,
  error: null,
};

export default function (state = initialState, action) {
  const { type, payload } = action;

  switch (type) {
    case DUE_FETCH_SUCCESS:
      return {
        ...state,
        dueData: payload.data,
        loading: false,
      };
    case DUE_FETCH_FAILURE:
      return {
        ...state,
        dueData: [],
        loading: false,
        error: payload,
      };
    default:
      return state;
  }
}
