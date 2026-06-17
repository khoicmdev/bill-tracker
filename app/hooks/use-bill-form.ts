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
  reset: (bill: IBill) => void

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
  // Mutable baseline — updated by reset() so isDirty stays false after loading a bill
  const [baseline, setBaseline] = useState<IBill | undefined>(initValue)
  // form utilities
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [store, setStore] = useLocalStorage<IBill[]>(BILL_LIST_KEY, [])
  const isDirty =
    title !== (baseline?.title ?? "") ||
    amount !== (baseline?.amount ?? 0) ||
    category !== (baseline?.category ?? "utilities") ||
    note !== (baseline?.note ?? "")

  // Updates both field values and baseline together so isDirty stays false
  function reset(bill: IBill) {
    setTitle(bill.title)
    setAmount(bill.amount)
    setCategory(bill.category)
    setNote(bill.note ?? "")
    setBaseline(bill)
  }

  async function onSubmit(mode: BillFormMode, id?: string | null) {
    setIsSubmitting(true)
    setError(null)

    try {
      const newBill: IBill = {
        id: mode === "create" ? faker.string.uuid() : id!,
        title: title,
        amount: amount,
        category: category,
        note: note,
        currency: "$",
      }

      if (mode === "create") {
        setStore([...store, newBill])
      } else {
        const updateBills = store.map((b) => (b.id === id ? newBill : b))
        console.log(updateBills)
        setStore(updateBills)
      }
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
    reset,

    isDirty,
    isSubmitting,
    error,
    onSubmit,
    onCancel,
  }
}
