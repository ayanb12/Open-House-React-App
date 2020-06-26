import {
  STUDENT_DATA_FETCH_SUCCESS,
  STUDENT_DATA_FETCH_FAILURE,
} from "./types";
import axios from "axios";

export const getAllStudentData = () => async (dispatch) => {
  try {
    const response = await axios.get(
      "https://dev.openhouse.study/mock_summary"
    );

    dispatch({
      type: STUDENT_DATA_FETCH_SUCCESS,
      payload: response.data,
    });
  } catch (err) {
    dispatch({
      type: STUDENT_DATA_FETCH_FAILURE,
      payload: err,
    });
  }
};
