import http from "../utils/http";
export const getData = async () => {
  return await http.get(`https://dev.openhouse.study/mock_finance`);
};
