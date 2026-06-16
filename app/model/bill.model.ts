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
  amount: number
  category: Categories
  note?: string
  dueDate?: Date
  isPaid?: boolean
}
