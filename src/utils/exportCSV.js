import { saveAs }
from "file-saver";

export const exportExpensesCSV =
(
  expenses,
  groupName
) => {

  const headers =
    [
      "Title",
      "Amount",
      "Paid By",
      "Date",
    ];

  const rows =
    expenses.map(
      (expense) => [

        expense.title,

        expense.amount,

        expense.paidBy,

        new Date(
          expense.createdAt
        ).toLocaleDateString(),
      ]
    );

  const csvContent =
    [
      headers,
      ...rows,
    ]
      .map(
        (row) =>
          row.join(",")
      )
      .join("\n");

  const blob =
    new Blob(
      [csvContent],
      {
        type:
          "text/csv;charset=utf-8;",
      }
    );

  saveAs(
    blob,
    `${groupName}-expenses.csv`
  );
};