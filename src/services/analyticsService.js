import axios from "axios";

const API_URL =
"https://smart-expense-splitter-server.onrender.com/api/analytics";

export const getAnalytics =
  async (token) => {

    const response =
      await axios.get(
        API,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data;
  };