import {
  STUDENT_DATA_FETCH_SUCCESS,
  STUDENT_DATA_FETCH_FAILURE,
} from "./types";

const initialState = {
  studentData: [],
  loading: true,
  error: null,
};

export default function (state = initialState, action) {
  const { type, payload } = action;

  switch (type) {
    case STUDENT_DATA_FETCH_SUCCESS:
      return {
        ...state,
        studentData: payload.data,
        loading: false,
      };
    case STUDENT_DATA_FETCH_FAILURE:
      return {
        ...state,
        studentData: [],
        loading: false,
        error: payload,
      };
    default:
      return state;
  }
}
