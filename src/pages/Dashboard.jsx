import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getProfile } from "../services/authService";

import {
  createGroup,
  getGroups,
  deleteGroup,
} from "../services/groupService";

import {
  getAnalytics,
} from "../services/analyticsService";

import {
  FaUsers,
  FaWallet,
  FaChartPie,
} from "react-icons/fa";

function Dashboard() {

  const [user, setUser] =
    useState(null);

  const [groups, setGroups] =
    useState([]);

  const [groupName, setGroupName] =
    useState("");

  const [searchTerm, setSearchTerm] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  const [stats, setStats] =
    useState({
      totalGroups: 0,
      totalMembers: 0,
      totalExpenses: 0,
    });

  const [darkMode, setDarkMode] =
    useState(
      localStorage.getItem("theme") === "dark"
    );

  useEffect(() => {

    if (darkMode) {

      document.documentElement.classList.add(
        "dark"
      );

      localStorage.setItem(
        "theme",
        "dark"
      );

    } else {

      document.documentElement.classList.remove(
        "dark"
      );

      localStorage.setItem(
        "theme",
        "light"
      );
    }

  }, [darkMode]);

  useEffect(() => {

    const fetchUser =
      async () => {

        try {

          setLoading(true);

          const token =
            localStorage.getItem(
              "token"
            );

          const userData =
            await getProfile(
              token
            );

          setUser(
            userData.user
          );

          const groupData =
            await getGroups(
              token
            );

          setGroups(
            groupData.groups
          );

          setStats({
            totalGroups:
              groupData.groups.length,
            totalMembers: 0,
            totalExpenses: 0,
          });

          setLoading(false);

        } catch (error) {

          localStorage.removeItem(
            "token"
          );

          window.location.href =
            "/login";
        }
      };

    fetchUser();

  }, []);

  const handleLogout =
    () => {

      localStorage.removeItem(
        "token"
      );

      window.location.href =
        "/login";
    };

  const handleCreateGroup =
    async () => {

      try {

        if (!groupName.trim()) {
          alert(
            "Please enter group name"
          );
          return;
        }

        const token =
          localStorage.getItem(
            "token"
          );

        const data =
          await createGroup(
            {
              groupName,
            },
            token
          );

        setGroups([
          ...groups,
          data.group,
        ]);

        setStats({
          ...stats,
          totalGroups:
            groups.length + 1,
        });

        setGroupName("");

      } catch (error) {

        console.log(error);

        alert(
          "Failed to create group"
        );
      }
    };

  const handleDeleteGroup =
    async (
      groupId
    ) => {

      const confirmDelete =
        window.confirm(
          "Delete Group?"
        );

      if (!confirmDelete)
        return;

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        await deleteGroup(
          groupId,
          token
        );

        setGroups(
          groups.filter(
            (group) =>
              group._id !==
              groupId
          )
        );

        setStats({
          ...stats,
          totalGroups:
            groups.length - 1,
        });

      } catch (error) {

        console.log(error);
      }
    };

  const filteredGroups =
    groups.filter(
      (group) =>
        group.groupName
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          )
    );

  if (loading) {

    return (
      <div className="h-screen flex justify-center items-center">
        <h1 className="text-3xl font-bold">
          Loading...
        </h1>
      </div>
    );
  }

  return (

    <div
      className="
      min-h-screen
      bg-gradient-to-br
      from-slate-100
      to-indigo-100
      dark:from-slate-900
      dark:to-slate-800
      transition-all
      duration-300
      "
    >

      <nav className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white p-5 flex justify-between items-center shadow-lg">

        <h1 className="text-2xl font-extrabold">
          Smart Expense Splitter
        </h1>

        <div className="flex gap-3">

          <button
            onClick={() =>
              setDarkMode(
                !darkMode
              )
            }
            className="bg-gray-800 text-white px-4 py-2 rounded"
          >
            {darkMode
              ? "☀️ Light"
              : "🌙 Dark"}
          </button>

          <button
            onClick={
              handleLogout
            }
            className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>

        </div>

      </nav>

      <div className="max-w-6xl mx-auto p-8">

        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow mb-6">

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome Back 👋
          </h1>

          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Manage expenses, groups and settlements efficiently.
          </p>

        </div>

        <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow">

          <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
            Dashboard
          </h2>

          {user && (
            <>
              <p className="text-lg dark:text-white">
                <strong>Name:</strong> {user.name}
              </p>

              <p className="text-lg dark:text-white">
                <strong>Email:</strong> {user.email}
              </p>
            </>
          )}

        </div>

        <div className="grid md:grid-cols-3 gap-4 mt-6">

          <div className="bg-indigo-600 text-white p-6 rounded-xl shadow">
            <FaUsers size={35} />
            <h3 className="mt-3 text-lg">
              Total Groups
            </h3>
            <h1 className="text-4xl font-bold">
              {stats.totalGroups}
            </h1>
          </div>

          <div className="bg-green-600 text-white p-6 rounded-xl shadow">
            <FaWallet size={35} />
            <h3 className="mt-3 text-lg">
              Total Members
            </h3>
            <h1 className="text-4xl font-bold">
              {stats.totalMembers}
            </h1>
          </div>

          <div className="bg-orange-600 text-white p-6 rounded-xl shadow">
            <FaChartPie size={35} />
            <h3 className="mt-3 text-lg">
              Total Expenses
            </h3>
            <h1 className="text-4xl font-bold">
              ₹{stats.totalExpenses}
            </h1>
          </div>

        </div>

        <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow mt-6">

          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
            Create Group
          </h2>

          <input
            type="text"
            placeholder="Enter Group Name"
            value={groupName}
            onChange={(e) =>
              setGroupName(
                e.target.value
              )
            }
            className="border p-3 rounded w-full dark:bg-slate-700 dark:text-white"
          />

          <button
            onClick={
              handleCreateGroup
            }
            className="bg-green-600 text-white px-5 py-3 rounded mt-4 hover:bg-green-700"
          >
            Create Group
          </button>

        </div>

        <div className="mt-6">

          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
            My Groups
          </h2>

          <input
            type="text"
            placeholder="Search Groups..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(
                e.target.value
              )
            }
            className="border p-3 rounded w-full mb-4 dark:bg-slate-700 dark:text-white"
          />

          {filteredGroups.length === 0 ? (

            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow text-center dark:text-white">
              No Groups Found
            </div>

          ) : (

            <div className="grid md:grid-cols-3 gap-4">

              {filteredGroups.map(
                (group) => (

                  <div
                    key={group._id}
                    className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow hover:shadow-xl hover:-translate-y-1 transition duration-300"
                  >

                    <Link
                      to={`/group/${group._id}`}
                    >
                      <h3 className="font-bold text-lg text-indigo-600 hover:text-indigo-800">
                        {group.groupName}
                      </h3>
                    </Link>

                    <button
                      onClick={() =>
                        handleDeleteGroup(
                          group._id
                        )
                      }
                      className="bg-red-500 text-white px-3 py-2 rounded mt-3 hover:bg-red-600"
                    >
                      Delete Group
                    </button>

                    <p className="text-sm text-gray-500 dark:text-gray-300 mt-2">
                      Click to manage members and expenses
                    </p>

                  </div>

                )
              )}

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;
