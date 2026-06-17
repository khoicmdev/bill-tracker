export const CATEGORIES = [
  "utilities",
  "housing",
  "transportation",
  "food",
  "entertainment",
  "other",
] as const

export type Categories = (typeof CATEGORIES)[number]

export type SortDirection = "asc" | "desc"

export interface IBill {
  id: string
  title: string
  amount: number;
  currency: string;
  category: Categories
  note?: string
}

export const BILL_LIST_KEY = 'bill_list';