import { useEffect, useState } from "react";
import { Card } from "./ui/card";
import { BILL_LIST_KEY, type IBill } from "~/model/bill.model";
import { useLocalStorage } from "~/hooks/use-local-storage";
import { BILL_LIST } from "../../db/seed";
import { Spinner } from "./ui/spinner";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table"
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { Button } from "./ui/button";
import { Delete, Edit, Plus, Trash } from "lucide-react";
import { useNavigate } from "react-router";

export default function BillList() {
  const [store, setStore] = useLocalStorage<IBill[]>(BILL_LIST_KEY, []);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Seed with default data only when localStorage is empty
    async function seedIfEmpty() {
      setLoading(true);
      try {
        await new Promise((res) => setTimeout(res, 400));
        if (!store || store.length === 0) {
          setStore(BILL_LIST);
        }
      } finally {
        setLoading(false);
      }
    }

    seedIfEmpty();
  }, []);

  function handleDelete(id: string) {
    setStore(store.filter((b) => b.id !== id));
  }

  return (
    <Card className="mt-8 p-4">
      <div className="flex justify-end">
        <Button variant="outline" onClick={() => navigate('/bill')}>
          <Plus />
          Add Bill
        </Button>
      </div>
      <section>
        {loading ? (
          <div className="flex items-center justify-center">
            <Spinner className="size-8" />
          </div>
        ) : store.length > 0 ? <>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="min-w-25">Expense</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="max-w-[150px] w-[150px]">Note</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {store.map((bill: IBill) => (
                <TableRow key={bill.id}>
                  <TableCell className="font-medium">{bill.title}</TableCell>
                  <TableCell>{bill.category}</TableCell>
                  <TableCell className="text-right">{bill.currency} {bill.amount}</TableCell>
                  <TableCell className="max-w-[150px] w-[150px]">
                    <Tooltip>
                      <TooltipTrigger className="block w-full truncate text-left">
                        {bill.note}
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="max-w-[300px] whitespace-normal">{bill.note}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TableCell>
                  <TableCell className="text-right flex gap-2 justify-end items-center">
                    <Button variant='outline' size='icon' className='cursor-pointer' onClick={() => navigate(`/bill/${bill.id}`)}>
                      <Edit size={16} cursor={'pointer'}></Edit>
                    </Button>
                    <Button variant='outline' size='icon' className='cursor-pointer text-red-500 hover:bg-red-500 hover:text-white' onClick={() => handleDelete(bill.id)}>
                      <Trash size={16} cursor={'pointer'}></Trash>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </> : (
          <p className="text-center text-muted-foreground py-8">No bills yet. Create one!</p>
        )}
      </section>
    </Card>
  );
}