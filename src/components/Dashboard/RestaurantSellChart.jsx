import { Paper, Text, Skeleton, Center } from "@mantine/core";
import Chart from "react-apexcharts";

const RestaurantSellChart = ({ data, loading }) => {
  if (loading) {
    return (
      <Paper shadow="sm" p="lg" radius="md" withBorder>
        <Skeleton height={20} width="30%" mb="lg" />
        <Skeleton height={280} />
      </Paper>
    );
  }

  if (!data?.length) {
    return (
      <Paper shadow="sm" p="lg" radius="md" withBorder>
        <Text fw={700} mb="sm">
          Restaurant Wise Sell
        </Text>
        <Center py="xl">
          <Text c="dimmed" size="sm">
            No sell data available yet
          </Text>
        </Center>
      </Paper>
    );
  }

  // ✅ Sell amount অনুযায়ী descending sort — top performer আগে দেখাবে
  const sorted = [...data].sort((a, b) => b.totalSell - a.totalSell);

  const categories = sorted.map((r) => r.restaurantName);
  const sellAmounts = sorted.map((r) => r.totalSell);
  const sellCounts = sorted.map((r) => r.totalSellCount); // ✅ label-এর জন্য আলাদা রাখা হলো

  const options = {
    chart: {
      type: "bar",
      toolbar: { show: false },
      fontFamily: "inherit",
    },
    plotOptions: {
      bar: {
        borderRadius: 6,
        columnWidth: "45%",
        dataLabels: {
          position: "center", // ✅ bar এর মাঝখানে label বসাবে
        },
      },
    },
    colors: ["#f96216"],
    dataLabels: {
      enabled: true,
      // ✅ amount-এর বদলে count দেখাচ্ছে, sellCounts array থেকে index মিলিয়ে
      formatter: (_val, opts) => {
        const count = sellCounts[opts.dataPointIndex];
        return `${count} orders`;
      },
      style: {
        fontSize: "12px",
        fontWeight: 700,
        colors: ["#fff"],
      },
    },
    xaxis: {
      categories,
      labels: { style: { fontSize: "12px" } },
    },
    yaxis: {
      title: { text: "Sell Amount (৳)" },
      labels: {
        formatter: (val) => `৳${val.toLocaleString()}`,
      },
    },
    tooltip: {
      y: {
        formatter: (val, opts) => {
          const count = sellCounts[opts.dataPointIndex];
          return `৳${val.toLocaleString()} (${count} orders)`;
        },
      },
    },
    grid: { borderColor: "#f1f5f9" },
  };

  const series = [{ name: "Total Sell", data: sellAmounts }];

  return (
    <Paper shadow="sm" p="lg" radius="md" withBorder>
      <Text fw={700} mb="lg">
        Restaurant Wise Sell
      </Text>
      <Chart options={options} series={series} type="bar" height={320} />
    </Paper>
  );
};

export default RestaurantSellChart;
