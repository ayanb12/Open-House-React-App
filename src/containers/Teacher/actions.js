import {
  TEACHER_DATA_FETCH_SUCCESS,
  TEACHER_DATA_FETCH_FAILURE,
} from './types';
import axios from 'axios';

export const getAllTeacherData = () => async (dispatch) => {
  try {
    const response = await axios.get(
      'https://dev.openhouse.study/mock_summary'
    );

    dispatch({
      type: TEACHER_DATA_FETCH_SUCCESS,
      payload: response.data,
    });
  } catch (err) {
    dispatch({
      type: TEACHER_DATA_FETCH_FAILURE,
      payload: err,
    });
  }
};
