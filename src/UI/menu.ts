
import readline from "readline";
import {
    addExpense,
    deleteExpense,
    getExpenses,
    getExpensesByDateRange,
    getTotalExpenses,
    getTotalExpensesByCategory,
    getTotalExpensesByCategoryTillDate,
    getTotalExpensesTillDate,
} from "../services/expenseService";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question: string): Promise<string> {
  return new Promise((resolve) => rl.question(question, resolve));
}

export async function startMenu() {
  while (true) {
    console.log("\n======================");
    console.log("💰 EXPENSE TRACKER");
    console.log("======================");
    console.log("1. Add Expense");
    console.log("2. View Expenses");
    console.log("3. View Total");
    console.log("4. View Category Summary");
    console.log("5. Delete Expense");
    console.log("6. View Expenses by Date Range");
    console.log("7. View Total Expenses by Category Till Date");
    console.log("8. Exit");

    const choice = await ask("Choose option: ");

    switch (choice.trim()) {
      case "1": {
        const amount = Number(await ask("Amount: "));
        const category = await ask("Category (Food/Travel/Shopping/Bills/Other): ") as any;
        const note = await ask("Note (optional): ");
        addExpense(amount , category , note );
        console.log("✅ Added!");
        break;
      }

      case "2":
        console.log(getExpenses());
        break;

      case "3":
        console.log("💰 Total:", getTotalExpenses());
        break;

      case "4": {
        const category = await ask("Category (Food/Travel/Shopping/Bills/Other): ") as any;
        console.log("📊 Category:", getTotalExpensesByCategory(category));
        break;
      }

      case "5": {
        const id = Number(await ask("Enter ID to delete: "));
        deleteExpense(id);
        console.log("🗑️ Deleted");
        break;
      }

      case "6": {
        const startDate = new Date(await ask("Start Date (YYYY-MM-DD): "));
        const endDate = new Date(await ask("End Date (YYYY-MM-DD): "));
        console.log("📅 Expenses by Date Range:", getExpensesByDateRange(startDate, endDate));
        break;
      }

      case "7": {
        const category = await ask("Category (Food/Travel/Shopping/Bills/Other): ") as any;
        const date = new Date(await ask("Date (YYYY-MM-DD): "));
        console.log("📅 Expenses till date:", getTotalExpensesByCategoryTillDate(category, date));
        break;
      }

      case "8":
        console.log("👋 Bye!");
        rl.close();
        return;

      default:
        console.log("Invalid option");
    }
  }
}
