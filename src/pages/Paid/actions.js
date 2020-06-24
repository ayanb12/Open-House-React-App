import { PAID_FETCH_SUCCESS, PAID_FETCH_FAILURE } from "./types";
import axios from "axios";

// loading paid page data
export const getAllPaidData = () => async (dispatch) => {
  try {
    const response = await axios.get(
      "https://dev.openhouse.study/mock_finance"
    );
    dispatch({
      type: PAID_FETCH_SUCCESS,
      payload: response.data,
    });
  } catch (err) {
    dispatch({
      type: PAID_FETCH_FAILURE,
      payload: err,
    });
  }
};
