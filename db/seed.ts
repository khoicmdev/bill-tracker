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
        "rgba(255, 99, 132, 0.2)",
        "rgba(54, 162, 235, 0.2)",
        "rgba(255, 206, 86, 0.2)",
        "rgba(75, 192, 192, 0.2)",
        "rgba(153, 102, 255, 0.2)",
        "rgba(255, 159, 64, 0.2)",
      ],
      borderColor: [
        "rgba(255, 99, 132, 1)",
        "rgba(54, 162, 235, 1)",
        "rgba(255, 206, 86, 1)",
        "rgba(75, 192, 192, 1)",
        "rgba(153, 102, 255, 1)",
        "rgba(255, 159, 64, 1)",
      ],
      borderWidth: 1,
    },
  ],
}
