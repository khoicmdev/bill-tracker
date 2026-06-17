import { useState } from "react"
import { useLoaderData, useNavigate } from "react-router"
import { BILL_LIST_KEY, type Categories, type IBill } from "~/model/bill.model"
import { useLocalStorage } from "./use-local-storage"
import { faker } from "@faker-js/faker"

export type BillFormMode = "create" | "update"

interface UseBillFormReturn {
  title: string
  setTitle: (v: string) => void
  amount: number
  setAmount: (v: number) => void
  category: Categories
  setCategory: (v: Categories) => void
  note: string
  setNote: (v: string) => void
  onSubmit: (mode: BillFormMode, id?: string | null) => void
  onCancel: () => void

  // form ultilities
  isDirty: boolean
  isSubmitting: boolean
  error: string | null
}

export function useBillForm(initValue?: IBill): UseBillFormReturn {
  const [title, setTitle] = useState<string>(initValue?.title || "")
  const [amount, setAmount] = useState<number>(initValue?.amount || 0)
  const [category, setCategory] = useState<Categories>(
    initValue?.category || "utilities"
  )
  const [note, setNote] = useState<string>(initValue?.note || "")
  // form utilities
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [store, setStore] = useLocalStorage<IBill[]>(BILL_LIST_KEY, [])
  const isDirty =
    title !== (initValue?.title ?? "") ||
    amount !== (initValue?.amount ?? 0) ||
    category !== (initValue?.category ?? "utilities") ||
    note !== (initValue?.note ?? "")

  async function onSubmit(mode: BillFormMode, id?: string | null) {
    setIsSubmitting(true)
    setError(null)

    try {
      // if (mode === "create") {
      //   // call create api here
      // } else if (mode === "update" && id) {
      //   // ==call update api here
      // }
      const newBill: IBill = {
        id: faker.string.uuid(),
        title: title,
        amount: amount,
        category: category,
        note: note,
        currency: "$",
      }
      setStore([...store, newBill])
      navigate("/")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong")
    } finally {
      setIsSubmitting(false)
    }
  }

  async function onCancel() {
    navigate("/")
  }

  return {
    title,
    setTitle,
    amount,
    setAmount,
    category,
    setCategory,
    note,
    setNote,

    isDirty,
    isSubmitting,
    error,
    onSubmit,
    onCancel,
  }
}
