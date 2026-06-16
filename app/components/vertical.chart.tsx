import { BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Title, Tooltip, type ChartData, type ChartOptions } from 'chart.js';
import { useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import { useLocalStorage } from '~/hooks/use-local-storage';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export const defaultOptions: ChartOptions<'bar'> = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top' as const
    },
    title: {
      display: true,
      text: 'Monthly spending'
    }
  }
};


export interface VerticalProps {
  options?: ChartOptions<'bar'>;
  data?: ChartData<'bar', number[]> | null;
}

export default function VerticalChart({ options = defaultOptions, data = null }: VerticalProps) {
  const [store, setStore] = useLocalStorage('monthly_chart_data', null);

  useEffect(() => {
    if (data) {
      setStore(data);
    }
  }, [data]);

  if (!data) {
    return <div className='flex w-full h-full justify-center items-center'>
      <p className='text-muted-foreground font-bold'>No data available</p>
    </div>;
  }
  return <Bar options={options} data={data} />;
}