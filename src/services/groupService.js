import axios from "axios";

const API_URL =
"https://smart-expense-splitter-server.onrender.com/api/groups";

export const createGroup = async (
  groupData,
  token
) => {

  const response = await axios.post(
    API_URL,
    groupData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const getGroups = async (
  token
) => {

  const response = await axios.get(
    API_URL,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};


export const deleteGroup =
  async (
    groupId,
    token
  ) => {

    const response =
      await axios.delete(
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