import type { BillFormMode } from "~/hooks/use-bill-form";
import type { Categories } from "~/model/bill.model";
import { Card } from "./ui/card";


interface BillEditorProps {
  mode: BillFormMode;
  // form values
  title: string;
  amount: string;
  category: Categories;
  note?: string;
  // async state
  isSubmitting: boolean;
  error: string | null;

  // callbacks
  onTitleChange: (v: string) => void;
  onAmountChange: (v: string) => void;
  onCategoryChange: (v: Categories) => void;
  onNoteChange: (v: string) => void;

  onCancel: () => void;
  onSubmit: () => void;
}

export default function BillEditor({
  mode,
  title,
  amount,
  category,
  note,
  isSubmitting,
  error,
  onTitleChange,
  onAmountChange,
  onCategoryChange,
  onNoteChange,
  onCancel,
  onSubmit,
}: BillEditorProps) {
  return (
    <Card className="mt-8 p-4 mx-auto max-w-4xl">
      <section className="flex flex-col gap-4">
        {/* title  */}
        <input
          type="text"
          placeholder="Expense title"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          className=" w-full  bg-transparent text-3xl font-bold outline-none placeholder:text-muted-foreground/50 border-none"
        />
        {/* amount + Category */}
        {/* note */}
        {/* action buttons */}
      </section>
    </Card>
  )
}