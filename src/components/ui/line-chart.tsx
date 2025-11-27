import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
} from "chart.js";

import { ChartOptions, ChartData } from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

type LineChartDataset = {
  label: string;
  data: number[];
  backgroundColor?: string;
  borderColor?: string;
  tension?: number;
  fill?: boolean;
};

type LineChartProps = {
  labels: string[];
  datasets: LineChartDataset[];
  title?: string;
};

const LineChart = ({ labels, datasets, title }: LineChartProps) => {
  const options: ChartOptions<"line"> = {
    responsive: true,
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

  const data: ChartData<"line"> = {
    labels: labels.length ? labels : ["-"],
    datasets: datasets.length
      ? datasets
      : [
          {
            label: "데이터 없음",
            data: [0],
            backgroundColor: "rgba(229, 231, 235, 0.7)",
            borderColor: "#e5e7eb",
          },
        ],
  };

  return <Line options={options} data={data} />;
};

export default LineChart;
