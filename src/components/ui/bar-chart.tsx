import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { ChartOptions, ChartData } from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

type BarChartDataset = {
  label: string;
  data: number[];
  backgroundColor?: string | string[];
};

type BarChartProps = {
  labels: string[];
  datasets: BarChartDataset[];
  title?: string;
};

const BarChart = ({ labels, datasets, title }: BarChartProps) => {
  const options: ChartOptions<"bar"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: Boolean(title),
        text: title,
      },
    },
  };

  const data: ChartData<"bar"> = {
    labels: labels.length ? labels : ["-"],
    datasets: datasets.length
      ? datasets
      : [
          {
            label: "데이터 없음",
            data: [0],
            backgroundColor: "rgba(229, 231, 235, 0.7)",
            barThickness: 0.5,
          },
        ],
  };

  return <Bar options={options} data={data} />;
};

export default BarChart;
