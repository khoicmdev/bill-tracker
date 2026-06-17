import { Edit, Plus, Trash } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { useLocalStorage } from "~/hooks/use-local-storage";
import { BILL_LIST_KEY, CATEGORIES, type IBill } from "~/model/bill.model";
import { BILL_LIST } from "../../db/seed";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Spinner } from "./ui/spinner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "./ui/table";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { useDebounce } from "~/hooks/use-debounce";

export default function BillList() {
  const [store, setStore] = useLocalStorage<IBill[]>(BILL_LIST_KEY, []);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  // search/filter
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const debouncedSearch = useDebounce(search);

  const filteredBills = useMemo(() => {
    return store.filter(b => {
      const matchesSearch = b.title.toLowerCase().includes(debouncedSearch.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || b.category === selectedCategory;

      return matchesCategory && matchesSearch;
    });
  }, [store, debouncedSearch, selectedCategory]);
  const categoryOptions = ['all', ...CATEGORIES];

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
      <div className="flex items-center gap-3 mb-4">
        {/* Search input */}
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-md px-3 py-1.5 text-sm flex-1 outline-none focus:ring-2 focus:ring-ring"
        />
        {/* Category filter */}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="border rounded-md px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-ring"
        >
          {categoryOptions.map((cat) => (
            <option key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
        {/* Add bill button */}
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
        ) : store.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">No bills yet. Create one!</p>
        ) : filteredBills.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">No bills match your search.</p>
        ) : <>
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
              {filteredBills.map((bill: IBill) => (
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
        </>}
      </section>
    </Card>
  );
}