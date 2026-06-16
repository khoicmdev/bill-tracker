import { ArcElement, Chart as ChartJS, Legend, Tooltip, type ChartData } from 'chart.js';
import { useEffect } from 'react';
import { Pie } from 'react-chartjs-2';
import { useLocalStorage } from '~/hooks/use-local-storage';

ChartJS.register(ArcElement, Tooltip, Legend);


export interface PieProps {
  data?: ChartData<'pie'> | null;
}

export default function PieChart({ data = null }: PieProps) {
  const [store, setStore] = useLocalStorage('pie_chart_data', null);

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
  return <Pie data={data} />;
}