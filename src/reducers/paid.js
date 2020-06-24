import { PAID_FETCH_SUCCESS, PAID_FETCH_FAILURE } from '../actions/types';

const initialState = {
  paidData: [],
  loading: true,
  error: null,
};

export default function (state = initialState, action) {
  const { type, payload } = action;

  switch (type) {
    case PAID_FETCH_SUCCESS:
      return {
        ...state,
        paidData: payload.data,
        loading: false,
      };
    case PAID_FETCH_FAILURE:
      return {
        ...state,
        paidData: [],
        loading: false,
        error: payload,
      };
    default:
      return state;
  }
}
