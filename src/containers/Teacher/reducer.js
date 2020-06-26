import {
  TEACHER_DATA_FETCH_SUCCESS,
  TEACHER_DATA_FETCH_FAILURE,
} from './types';

const initialState = {
  teacherData: [],
  loading: true,
  error: null,
};

export default function (state = initialState, action) {
  const { type, payload } = action;

  switch (type) {
    case TEACHER_DATA_FETCH_SUCCESS:
      return {
        ...state,
        teacherData: payload.data,
        loading: false,
      };
    case TEACHER_DATA_FETCH_FAILURE:
      return {
        ...state,
        teacherData: [],
        loading: false,
        error: payload,
      };
    default:
      return state;
  }
}
