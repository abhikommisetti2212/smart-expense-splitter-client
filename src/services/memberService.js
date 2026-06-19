import axios from "axios";

const API_URL =
"https://smart-expense-splitter-server.onrender.com/api/members";

export const addMember =
  async (
    memberData,
    token
  ) => {

    const response =
      await axios.post(
        API_URL,
        memberData,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data;
  };

export const getMembers =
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

export const deleteMember =
  async (
    memberId,
    token
  ) => {

    const response =
      await axios.delete(
        `${API_URL}/${memberId}`,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data;
  };