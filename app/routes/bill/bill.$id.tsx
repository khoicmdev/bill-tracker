import { useEffect, useMemo, useRef } from "react";
import { useNavigate, useParams } from "react-router";
import BillEditor from "~/components/bill-editor";
import { useBillForm } from "~/hooks/use-bill-form";
import { useLocalStorage } from "~/hooks/use-local-storage";
import { BILL_LIST_KEY, CATEGORIES, type IBill } from "~/model/bill.model";

export default function BillEdit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const categories = useMemo(
    () => CATEGORIES.map((c) => c.charAt(0).toUpperCase() + c.slice(1)),
    []
  );

  // Read store synchronously — localStorage is sync, so bill is available on first render
  const [store] = useLocalStorage<IBill[]>(BILL_LIST_KEY, []);
  const form = useBillForm();

  // BillEditor is always rendered, so dialogRef.current is set before this effect runs
  useEffect(() => {
    const bill = store.find((b) => b.id === id);
    if (bill) {
      form.reset(bill);
    }
    dialogRef.current?.showModal();
  }, [id]);

  const onCancel = () => {
    if (form.isDirty) {
      const ok = window.confirm("Discard unsaved changes?");
      if (!ok) return;
    }
    dialogRef.current?.close();
    navigate("/");
  };

  return (
    <BillEditor
      mode="update"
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
      onSubmit={() => form.onSubmit("update", id)}
      dialogRef={dialogRef}
      isSubmitting={form.isSubmitting}
      error={form.error}
    />
  );
}
