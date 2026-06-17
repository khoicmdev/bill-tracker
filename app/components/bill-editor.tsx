import type { BillFormMode } from "~/hooks/use-bill-form";
import type { Categories } from "~/model/bill.model";
import { Card } from "./ui/card";


interface BillEditorProps {
  mode: BillFormMode;
  // form values
  title: string;
  amount: number;
  category: Categories;
  note?: string;
  // async state
  isSubmitting: boolean;
  error: string | null;
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  allCategories: string[];

  // callbacks
  onTitleChange: (v: string) => void;
  onAmountChange: (v: number) => void;
  onCategoryChange: (v: Categories) => void;
  onNoteChange: (v: string) => void;

  onCancel: () => void;
  onSubmit: (mode: BillFormMode, id?: string | null) => void;
}

export default function BillEditor({
  mode,
  title,
  amount,
  category,
  note,
  isSubmitting,
  allCategories,
  error,
  onTitleChange,
  onAmountChange,
  onCategoryChange,
  onNoteChange,
  onCancel,
  onSubmit,
  dialogRef
}: BillEditorProps) {

  return (
    <dialog ref={dialogRef} onClose={onCancel} className="p-6 rounded-lg m-auto backdrop:bg-black/50">
      <Card className="p-4 mx-auto max-w-4xl">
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
          <button onClick={onCancel} className="mt-4 border p-2">
            Close
          </button>
        </section>
      </Card>
    </dialog>

  )
}