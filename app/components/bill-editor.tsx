import type { BillFormMode } from "~/hooks/use-bill-form";
import type { Categories } from "~/model/bill.model";
import React from "react";
import { Card } from "./ui/card";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "./ui/select";
import { Button } from "./ui/button";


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

  onCancel: () => void;      // user intent: show confirm if dirty, then close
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
    <dialog
      ref={dialogRef}
      className="p-6 rounded-lg m-auto backdrop:bg-black/50"
    >
      <section className="flex flex-col gap-4">
        {error && (
          <p className="text-red-500 text-center font-bold">{error}</p>
        )}
        {/* title  */}
        <input
          type="text"
          placeholder="Expense title"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          className=" w-full p-2 rounded-lg bg-transparent text-md  outline-none placeholder:text-muted-foreground/50 border-2"
        />
        {/* amount + Category */}
        <div className="grid grid-cols-2 gap-2">
          <div className="inline-flex items-center rounded-lg border-2">
            <span className="px-2">$</span>
            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => onAmountChange(+e.target.value)}
              className=" w-full p-2 bg-transparent text-md  outline-none placeholder:text-muted-foreground/50"
            />
          </div>
          <Select value={category} onValueChange={(v) => onCategoryChange(v as Categories)} disabled={allCategories.length === 0}>
            <SelectTrigger className="w-full !h-full outline-none text-md" >
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent container={dialogRef.current}>
              <SelectGroup>
                {allCategories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        {/* note */}
        <textarea
          id="note"
          placeholder="Note"
          value={note}
          onChange={(e) => onNoteChange(e.target.value)}
          className=" w-full p-2 rounded-lg bg-transparent text-md  outline-none placeholder:text-muted-foreground/50 border-2"
          rows={4}
          cols={50}
        />
        {/* action buttons */}
        <div className="flex items-center justify-end gap-2">
          <Button disabled={isSubmitting} variant={"outline"} onClick={onCancel} className="mt-4">
            Cancel
          </Button>
          <Button disabled={isSubmitting || !title.trim() || amount <= 0} onClick={() => onSubmit(mode)} className="mt-4">
            {mode === "create" ? "Create" : "Update"}
          </Button>
        </div>

      </section>
    </dialog>

  )
}