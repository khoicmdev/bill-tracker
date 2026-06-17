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

export default function BillList() {
  const [store, setStore] = useLocalStorage(BILL_LIST_KEY, []);
  const [data, setData] = useState<IBill[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // mimic loading list of bill once
    async function loading() {
      setLoading(true);
      try {
        await new Promise((res) => setTimeout(res, 400));
        setData(BILL_LIST);
        setStore(data);
      } finally {
        setLoading(false);
      }

    }

    loading();
  }, []);

  return (
    <Card className="mt-8 p-4">
      <section>
        {data.length > 0 ? <>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="min-w-25">Expense</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="max-w-[150px] w-[150px]">Note</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map(bill => (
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
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </> : (
          <div className="flex items-center justify-center">
            <Spinner className="size-8" />
          </div>
        )}
      </section>
    </Card>
  );
}