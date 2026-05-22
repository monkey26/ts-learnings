export type Category = "food" | "transport" | "entertainment" | "other";

export type Expense = {
  id: number;
  amount: number;
  category: Category;
  note?: string;
  date: Date;
};
