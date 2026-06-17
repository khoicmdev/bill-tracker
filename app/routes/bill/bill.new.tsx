import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router"
import BillEditor from "~/components/bill-editor";
import { useBillForm } from "~/hooks/use-bill-form";
import { CATEGORIES } from "~/model/bill.model";

export default function BillNew() {
  const navigate = useNavigate();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [categories, setCategories] = useState<string[]>([]);
  const form = useBillForm();

  useEffect(() => {
    // get list of categories
    setCategories(CATEGORIES.map((c) => c.charAt(0).toUpperCase() + c.slice(1)));
    dialogRef.current?.showModal();
  }, []);

  const onCancel = () => {
    if (form.isDirty) {
      const ok = window.confirm('Discard unsaved changes?');

      if (!ok) return;
    }
    dialogRef.current?.close();
    navigate("/");
  }


  return <BillEditor
    mode="create"
    title={form.title}
    amount={form.amount}
    category={form.category}
    note={form.note}
    allCategories={categories}
    onTitleChange={form.setTitle}
    onAmountChange={form.setAmount}
    onCategoryChange={form.setCategory}
    onNoteChange={form.setNote}
    onCancel={onCancel}
    onSubmit={() => form.onSubmit("create")}
    dialogRef={dialogRef}
    isSubmitting={form.isSubmitting}
    error={form.error}
  />
}