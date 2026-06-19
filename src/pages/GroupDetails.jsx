
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import {
  addMember,
  getMembers,
  deleteMember,
} from "../services/memberService";

import {
  addExpense,
  getExpenses,
  deleteExpense,
  updateExpense,
} from "../services/expenseService";


import {
  exportExpensesCSV,
} from "../utils/exportCSV";

import ExpenseChart
from "../components/ExpenseChart";


function GroupDetails() {
  const { id } = useParams();

  const [members, setMembers] = useState([]);
  const [memberName, setMemberName] = useState("");

  const [expenses, setExpenses] = useState([]);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("");

  const [summary, setSummary] = useState([]);
  const [settlements, setSettlements] = useState([]);

  const [editingExpense,
  setEditingExpense] =
  useState(null);

const [editTitle,
  setEditTitle] =
  useState("");

const [editAmount,
  setEditAmount] =
  useState("");

const [editPaidBy,
  setEditPaidBy] =
  useState("");


  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    calculateSplit();
  }, [expenses, members]);

  useEffect(() => {
    calculateSettlements();
  }, [summary]);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");

      const memberData = await getMembers(
        id,
        token
      );

      setMembers(memberData.members);

      const expenseData = await getExpenses(
        id,
        token
      );

      setExpenses(expenseData.expenses);

    } catch (error) {
      console.log(error);
    }
  };

  const handleAddMember = async () => {
    try {

      if (!memberName.trim()) {
        alert("Enter Member Name");
        return;
      }

      const token =
        localStorage.getItem("token");

      const data = await addMember(
        {
          name: memberName,
          groupId: id,
        },
        token
      );

      setMembers([
        ...members,
        data.member,
      ]);

      setMemberName("");

    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteMember =
  async (memberId) => {

    const confirmDelete =
      window.confirm(
        "Delete Member?"
      );

    if (!confirmDelete)
      return;

    try {

      const token =
        localStorage.getItem(
          "token"
        );

      await deleteMember(
        memberId,
        token
      );

      setMembers(
        members.filter(
          (member) =>
            member._id !==
            memberId
        )
      );

    } catch (error) {
      console.log(error);
    }
  };

  const handleAddExpense = async () => {
    try {

      if (
        !title ||
        !amount ||
        !paidBy
      ) {
        alert("Fill All Fields");
        return;
      }

      const token =
        localStorage.getItem("token");

      const data = await addExpense(
        {
          title,
          amount,
          paidBy,
          groupId: id,
        },
        token
      );

      setExpenses([
        ...expenses,
        data.expense,
      ]);

      setTitle("");
      setAmount("");
      setPaidBy("");

    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteExpense =
    async (expenseId) => {

      const confirmDelete =
        window.confirm(
          "Delete Expense?"
        );

      if (!confirmDelete)
        return;

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        await deleteExpense(
          expenseId,
          token
        );

        setExpenses(
          expenses.filter(
            (expense) =>
              expense._id !==
              expenseId
          )
        );

      } catch (error) {
        console.log(error);
      }
    };

  const calculateSplit = () => {

    if (members.length === 0)
      return;

    const totalExpense =
      expenses.reduce(
        (sum, expense) =>
          sum +
          Number(
            expense.amount
          ),
        0
      );

    const sharePerPerson =
      totalExpense /
      members.length;

    const balances =
      members.map(
        (member) => {

          const paid =
            expenses
              .filter(
                (expense) =>
                  expense.paidBy ===
                  member.name
              )
              .reduce(
                (
                  sum,
                  expense
                ) =>
                  sum +
                  Number(
                    expense.amount
                  ),
                0
              );

          return {
            name:
              member.name,
            paid,
            shouldPay:
              sharePerPerson,
            balance:
              paid -
              sharePerPerson,
          };
        }
      );

    setSummary(
      balances
    );
  };

  const calculateSettlements =
    () => {

      const creditors =
        summary.filter(
          (person) =>
            person.balance > 0
        );

      const debtors =
        summary.filter(
          (person) =>
            person.balance < 0
        );

      const result = [];

      let creditorIndex = 0;
      let debtorIndex = 0;

      const creditorBalances =
        creditors.map(
          (c) => ({
            ...c,
          })
        );

      const debtorBalances =
        debtors.map(
          (d) => ({
            ...d,
            balance:
              Math.abs(
                d.balance
              ),
          })
        );

      while (
        creditorIndex <
          creditorBalances.length &&
        debtorIndex <
          debtorBalances.length
      ) {

        const creditor =
          creditorBalances[
            creditorIndex
          ];

        const debtor =
          debtorBalances[
            debtorIndex
          ];

        const amount =
          Math.min(
            creditor.balance,
            debtor.balance
          );

        result.push({
          from:
            debtor.name,
          to:
            creditor.name,
          amount:
            amount.toFixed(
              2
            ),
        });

        creditor.balance -=
          amount;

        debtor.balance -=
          amount;

        if (
          creditor.balance <=
          0.01
        ) {
          creditorIndex++;
        }

        if (
          debtor.balance <=
          0.01
        ) {
          debtorIndex++;
        }
      }

      setSettlements(
        result
      );
    };

  const totalExpense =
    expenses.reduce(
      (sum, expense) =>
        sum +
        Number(
          expense.amount
        ),
      0
    );

    const handleEditExpense =
  (expense) => {

    setEditingExpense(
      expense._id
    );

    setEditTitle(
      expense.title
    );

    setEditAmount(
      expense.amount
    );

    setEditPaidBy(
      expense.paidBy
    );
  };

  const handleSaveExpense =
  async (expenseId) => {

    try {

      const token =
        localStorage.getItem(
          "token"
        );

      const data =
        await updateExpense(
          expenseId,
          {
            title:
              editTitle,
            amount:
              editAmount,
            paidBy:
              editPaidBy,
          },
          token
        );

      setExpenses(
        expenses.map(
          (expense) =>
            expense._id ===
            expenseId
              ? data.expense
              : expense
        )
      );

      setEditingExpense(
        null
      );

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold mb-6">
          Group Details
        </h1>

        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="text-2xl font-bold mb-4">
            Add Member
          </h2>

          <input
            type="text"
            placeholder="Member Name"
            value={memberName}
            onChange={(e) =>
              setMemberName(
                e.target.value
              )
            }
            className="border p-3 rounded w-full"
          />

          <button
            onClick={
              handleAddMember
            }
            className="bg-green-600 text-white px-5 py-3 rounded mt-4"
          >
            Add Member
          </button>

        </div>

        <div className="mt-6">

          <h2 className="text-2xl font-bold mb-4">
            Members
          </h2>

          <div className="grid md:grid-cols-3 gap-4">

  {members.map(
    (member) => (
      <div
        key={member._id}
        className="bg-white p-5 rounded-xl shadow"
      >
        <h3 className="font-bold text-lg">
          {member.name}
        </h3>

        <button
          onClick={() =>
            handleDeleteMember(
              member._id
            )
          }
          className="bg-red-500 text-white px-3 py-2 rounded mt-3 hover:bg-red-600"
        >
          Delete Member
        </button>
      </div>
    )
  )}

</div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow mt-6">

          <h2 className="text-2xl font-bold mb-4">
            Add Expense
          </h2>

          <input
            type="text"
            placeholder="Expense Title"
            value={title}
            onChange={(e) =>
              setTitle(
                e.target.value
              )
            }
            className="border p-3 rounded w-full mb-3"
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) =>
              setAmount(
                e.target.value
              )
            }
            className="border p-3 rounded w-full mb-3"
          />

          <input
            type="text"
            placeholder="Paid By"
            value={paidBy}
            onChange={(e) =>
              setPaidBy(
                e.target.value
              )
            }
            className="border p-3 rounded w-full mb-3"
          />

          <button
            onClick={
              handleAddExpense
            }
            className="bg-indigo-600 text-white px-5 py-3 rounded"
          >
            Add Expense
          </button>

        </div>

        <div className="mt-6">

  <div className="flex justify-between items-center mb-4">

    <h2 className="text-2xl font-bold">
      Expense History
    </h2>

    <button
      onClick={() =>
        exportExpensesCSV(
          expenses,
          "Group"
        )
      }
      className="
      bg-gradient-to-r
      from-blue-500
      to-indigo-600
      text-white
      px-5
      py-3
      rounded-xl
      hover:scale-105
      transition-all
      duration-300
      "
    >
      Export CSV
    </button>

  </div>

  <div className="grid md:grid-cols-2 gap-4">

    {expenses.map((expense) => (

      <div
        key={expense._id}
        className="
        bg-white/80
        dark:bg-slate-800/80
        backdrop-blur-lg
        p-5
        rounded-2xl
        shadow-xl
        hover:shadow-2xl
        transition-all
        duration-300
        "
      >

        {editingExpense === expense._id ? (

          <>
            <input
              type="text"
              value={editTitle}
              onChange={(e) =>
                setEditTitle(
                  e.target.value
                )
              }
              className="border p-2 rounded w-full mb-2"
            />

            <input
              type="number"
              value={editAmount}
              onChange={(e) =>
                setEditAmount(
                  e.target.value
                )
              }
              className="border p-2 rounded w-full mb-2"
            />

            <input
              type="text"
              value={editPaidBy}
              onChange={(e) =>
                setEditPaidBy(
                  e.target.value
                )
              }
              className="border p-2 rounded w-full mb-2"
            />

            <div className="flex gap-2 mt-3">

              <button
                onClick={() =>
                  handleSaveExpense(
                    expense._id
                  )
                }
                className="bg-green-600 text-white px-4 py-2 rounded-xl"
              >
                Save
              </button>

              <button
                onClick={() =>
                  setEditingExpense(
                    null
                  )
                }
                className="bg-gray-500 text-white px-4 py-2 rounded-xl"
              >
                Cancel
              </button>

            </div>

          </>

        ) : (

          <>
            <h3 className="font-bold text-lg">
              {expense.title}
            </h3>

            <p>
              ₹{expense.amount}
            </p>

            <p>
              Paid By: {expense.paidBy}
            </p>

            <div className="flex gap-2 mt-3">

              <button
                onClick={() =>
                  handleEditExpense(
                    expense
                  )
                }
                className="bg-blue-500 text-white px-4 py-2 rounded-xl"
              >
                Edit
              </button>

              <button
                onClick={() =>
                  handleDeleteExpense(
                    expense._id
                  )
                }
                className="bg-red-500 text-white px-4 py-2 rounded-xl"
              >
                Delete
              </button>

            </div>

          </>

        )}

      </div>

    ))}

  </div>

</div>

<div className="mt-8">

  <h2 className="text-2xl font-bold mb-4">
    Expense Summary
  </h2>

  <div className="bg-yellow-100 p-4 rounded-xl mb-4">
    <h3 className="font-bold">
      Total Expense: ₹{totalExpense}
    </h3>
  </div>

  <div className="grid md:grid-cols-3 gap-4">

    {summary.map((person) => (

      <div
        key={person.name}
        className="bg-white p-5 rounded-xl shadow"
      >
        <h3 className="font-bold text-lg">
          {person.name}
        </h3>

        <p>
          Paid: ₹{person.paid}
        </p>

        <p>
          Share: ₹
          {person.shouldPay.toFixed(
            2
          )}
        </p>

        <p
          className={
            person.balance >= 0
              ? "text-green-600 font-bold"
              : "text-red-600 font-bold"
          }
        >
          Balance: ₹
          {person.balance.toFixed(
            2
          )}
        </p>

      </div>

    ))}

  </div>

</div>

<div className="mt-8">

  <h2 className="text-2xl font-bold mb-4">
    Settlement Plan
  </h2>

  {settlements.length === 0 ? (

    <div className="bg-white p-5 rounded-xl shadow">
      <p>
        No settlements required
      </p>
    </div>

  ) : (

    <div className="space-y-3">

      {settlements.map(
        (item, index) => (

          <div
            key={index}
            className="bg-green-100 p-4 rounded-xl shadow"
          >
            <p className="font-semibold text-lg">
              {item.from}
              {" owes "}
              {item.to}
              {" ₹"}
              {item.amount}
            </p>
          </div>

        )
      )}

    </div>

  )}

</div>

<div className="mt-8">

  <ExpenseChart
    expenses={expenses}
  />

</div>

</div>

</div>
);
}

export default GroupDetails;
