import { Link, Outlet } from "react-router";
import Analytics from "~/components/analytics";
import BillList from "~/components/bill-list";

export default function Home() {


  return (
    <div className="flex flex-col h-svh">
      <header className="bg-white h-20 w-full px-6 py-4 border-b-2">
        <h1 className="text-3xl font-bold text-gray-900">Expense Tracker Dashboard</h1>
      </header>
      <main className="flex-1 bg-gray-100">
        <div id="main-spacing" className="max-w-7xl mx-auto mt-8">
          {/* Chart rows */}
          <Analytics />
          {/* Bill rows */}
          <BillList />
        </div>
      </main>

      <footer className="border-t-2 bottom-0">
        <p className="text-sm text-gray-500 text-center py-4">© 2026 Bill Tracker. All rights reserved.</p>
      </footer>
      <Outlet />
    </div>
  )
}
