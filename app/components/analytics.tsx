import type { ChartData } from "chart.js";
import { useEffect, useState } from "react";
import { DefaultBarData, DefaultPieChart } from "../../db/seed";
import PieChart from "./pie.chart";
import VerticalChart from "./vertical.chart";
import { Card } from "./ui/card";

export default function Analytics() {
  const [chartData, setChartData] = useState<ChartData<'bar', number[]>>();
  const [pieData, setPieData] = useState<ChartData<'pie'>>();
  useEffect(() => {
    // load seed data once and save to storage, multiple load cause randomize/inconsistent data
    setChartData(DefaultBarData);
    setPieData(DefaultPieChart);
  }, []);

  return (
    <section id="chart-view" className="flex gap-8 max-h-[30vh]">
      <Card className="w-full p-4">
        <VerticalChart data={chartData} />
      </Card>

      <Card className="w-full p-4 flex items-center justify-center">
        <PieChart data={pieData} />
      </Card>
    </section>
  )
}