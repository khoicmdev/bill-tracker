import type { ChartData } from "chart.js"
import { faker } from "@faker-js/faker"
import { CATEGORIES, MONTHS } from "~/model/chart.model"

export const DefaultBarData: ChartData<"bar", number[]> = {
  labels: MONTHS,
  datasets: [
    {
      label: (new Date().getFullYear() - 1).toString(),
      data: MONTHS.map(() => faker.number.int({ min: 0, max: 1000 })),
      backgroundColor: "rgba(255, 99, 132, 0.5)",
    },
    {
      label: new Date().getFullYear().toString(),
      data: MONTHS.map(() => faker.number.int({ min: 0, max: 1000 })),
      backgroundColor: "rgba(53, 162, 235, 0.5)",
    },
  ],
}

export const DefaultPieChart: ChartData<"pie"> = {
  labels: CATEGORIES.map((c) => c.charAt(0).toUpperCase() + c.slice(1)),
  datasets: [
    {
      label: "Spending by category",
      data: CATEGORIES.map(() => faker.number.int({ min: 0, max: 1000 })),
      backgroundColor: [
        "#FF6384",
        "#36A2EB",
        "#FFCE56",
        "#4BC0C0",
        "#9966FF",
        "#FF9F40",
      ],
      borderWidth: 1,
    },
  ],
}
