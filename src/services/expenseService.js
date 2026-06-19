import axios from "axios";

const API_URL =
"https://smart-expense-splitter-server.onrender.com/api/expenses";

export const addExpense =
  async (
    expenseData,
    token
  ) => {

    const response =
      await axios.post(
        API_URL,
        expenseData,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data;
  };

export const getExpenses =
  async (
    groupId,
    token
  ) => {

    const response =
      await axios.get(
        `${API_URL}/${groupId}`,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data;
  };

export const deleteExpense =
  async (
    expenseId,
    token
  ) => {

    const response =
      await axios.delete(
        `${API_URL}/${expenseId}`,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data;
  };

export const updateExpense =
  async (
    expenseId,
    expenseData,
    token
  ) => {

    const response =
      await axios.put(
        `${API_URL}/${expenseId}`,
        expenseData,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data;
  };