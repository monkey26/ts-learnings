import { expenses } from "../data/datastore";
import { Expense , Category } from "../models/expense";

export function addExpense (amount: number, category: Category, note?: string) {
    const expense: Expense = {
        id: expenses.length + 1,
        amount,
        category,
        note,
        date: new Date()
    };
    expenses.push(expense);
}

export function getExpenses() { return expenses; }

function getExpensesByCategory (category: Category){
    return expenses.filter(expenses=> expenses.category===category)
}

export function getExpensesByDateRange(startDate: Date, endDate: Date){
    return expenses.filter( expenses => expenses.date>=startDate && expenses.date<=endDate)
}

export function getTotalExpensesTillDate(date :Date){
    return expenses.filter( expenses => expenses.date<=date).reduce( (total, expenses) => total + expenses.amount, 0)
}

export function getTotalExpensesByCategoryTillDate(category: Category, date: Date){
    return expenses.filter( expenses => expenses.category===category && expenses.date<=date).reduce( (total, expenses) => total + expenses.amount, 0)
}

export function getTotalExpenses(){
    return expenses.reduce( (total, expenses) => total + expenses.amount, 0)
}

export function getTotalExpensesByCategory(category: Category){
    return expenses.filter( expenses => expenses.category===category).reduce( (total, expenses) => total + expenses.amount, 0)
}
export function deleteExpense(id: number){
    expenses.splice(expenses.findIndex(expense => expense.id === id), 1)
}