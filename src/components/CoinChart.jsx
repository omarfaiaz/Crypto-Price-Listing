import { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale,
} from "chart.js";

import "chartjs-adapter-date-fns";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale
);
const COIN_API_URL = import.meta.env.VITE_COIN_API_URL;
const CoinChart = ({ coinID }) => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const res = await fetch(
          `${COIN_API_URL}/${coinID}/market_chart?vs_currency=usd&days=7`
        );
        const data = await res.json();
        const prices = data.prices.map((price) => ({
          x: price[0],
          y: price[1],
        }));

        console.log("Fetched prices:", prices);
        setChartData({
          datasets: [
            {
              label: "Price (USD)",
              data: prices,
              borderColor: "rgba(75, 192, 192, 1)",
              backgroundColor: "rgba(75, 192, 192, 0.2)",
              fill: true,
              pointRadius: 0,
              tension: 0.3,
            },
          ],
        });
        console.log(data);
      } catch (error) {
        console.log("Error fetching chart data:", error);
        setChartData(null);
      } finally {
        setLoading(false);
      }
    };
    fetchPrices();
  }, [coinID]);

  return (
    <div
      style={{
        marginTop: "30px",
        width: "100%",
        maxWidth: "600px",
        height: "300px",
      }}
    >
      {loading && <div>Loading chart...</div>}
      {!loading && chartData && (
        <Line
          data={chartData}
          options={{
            responsive: true,
            plugins: {
              legend: {
                display: false,
              },
              tooltip: { mode: "index", intersect: false },
            },
            scales: {
              x: {
                type: "time",
                time: {
                  unit: "day",
                },
                ticks: {
                  autoSkip: true,
                  maxTicksLimit: 7,
                },
              },
              y: {
                ticks: {
                  callback: (value) => `$${value.toLocaleString()}`,
                },
              },
            },
          }}
        />
      )}
    </div>
  );
};

export default CoinChart;
