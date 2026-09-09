import { useEffect } from "react";
import { Grid, Stack, Title, Text } from "@mantine/core";
import { useQuery } from "@tanstack/react-query";
import {
  IconBuildingStore,
  IconShoppingCart,
  IconUsers,
  IconCash,
  IconTruckDelivery,
  IconReceipt2,
} from "@tabler/icons-react";

import StatCard from "../../components/Dashboard/StatCard";
import RestaurantSellChart from "../../components/Dashboard/RestaurantSellChart";
import {
  GetOrderStatsApi,
  GetDashboardCountsApi,
  GetRestaurantWiseSellApi,
} from "../../services/dashboard";

const Dashboard = () => {
  useEffect(() => {
    document.title = "Dashboard";
  }, []);

  // ✅ ৩ টা independent query — একটা fail হলে বাকিগুলো normal থাকবে
  const { data: orderStatsRes, isLoading: orderStatsLoading } = useQuery({
    queryKey: ["dashboard-order-stats"],
    queryFn: GetOrderStatsApi,
  });

  const { data: countsRes, isLoading: countsLoading } = useQuery({
    queryKey: ["dashboard-counts"],
    queryFn: GetDashboardCountsApi,
  });

  const { data: restaurantSellRes, isLoading: restaurantSellLoading } =
    useQuery({
      queryKey: ["dashboard-restaurant-wise-sell"],
      queryFn: GetRestaurantWiseSellApi,
    });

  const orderStats = orderStatsRes?.data?.data;
  const counts = countsRes?.data?.data;
  const restaurantSell = restaurantSellRes?.data?.data;

  const formatMoney = (val) => `৳${Number(val ?? 0).toLocaleString()}`;

  return (
    <Stack gap="lg">
      <div>
        <Title order={2}>Dashboard</Title>
        <Text c="dimmed" size="sm">
          আজকের এবং সার্বিক বিক্রয়ের সংক্ষিপ্ত তথ্য
        </Text>
      </div>

      {/* Today's Stats */}
      <div>
        <Text fw={700} size="sm" c="dimmed" mb="xs" tt="uppercase">
          Today
        </Text>
        <Grid>
          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
            <StatCard
              icon={IconShoppingCart}
              label="Today's Orders"
              value={orderStats?.today.totalOrders ?? 0}
              color="orange"
              loading={orderStatsLoading}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
            <StatCard
              icon={IconCash}
              label="Today's Sell"
              value={formatMoney(orderStats?.today.totalSell)}
              color="teal"
              loading={orderStatsLoading}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
            <StatCard
              icon={IconTruckDelivery}
              label="Today's Delivery Charge"
              value={formatMoney(orderStats?.today.totalDeliveryCharge)}
              color="blue"
              loading={orderStatsLoading}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
            <StatCard
              icon={IconUsers}
              label="Total Customers"
              value={counts?.totalCustomer ?? 0}
              color="grape"
              loading={countsLoading}
            />
          </Grid.Col>
        </Grid>
      </div>

      {/* Overall Stats */}
      <div>
        <Text fw={700} size="sm" c="dimmed" mb="xs" tt="uppercase">
          Overall
        </Text>
        <Grid>
          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
            <StatCard
              icon={IconReceipt2}
              label="Total Orders"
              value={orderStats?.overall.totalOrders ?? 0}
              color="orange"
              loading={orderStatsLoading}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
            <StatCard
              icon={IconCash}
              label="Total Sell"
              value={formatMoney(orderStats?.overall.totalSell)}
              color="teal"
              loading={orderStatsLoading}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
            <StatCard
              icon={IconTruckDelivery}
              label="Total Delivery Charge"
              value={formatMoney(orderStats?.overall.totalDeliveryCharge)}
              color="blue"
              loading={orderStatsLoading}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
            <StatCard
              icon={IconBuildingStore}
              label="Total Restaurants"
              value={counts?.totalRestaurant ?? 0}
              color="grape"
              loading={countsLoading}
            />
          </Grid.Col>
        </Grid>
      </div>

      {/* Chart */}
      <RestaurantSellChart
        data={restaurantSell}
        loading={restaurantSellLoading}
      />
    </Stack>
  );
};

export default Dashboard;
