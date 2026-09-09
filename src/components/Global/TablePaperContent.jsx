import { Paper, Stack } from "@mantine/core";
import React from "react";

const TablePaperContent = ({
  filters,
  filterBadges,
  exportAndPagination,
  table,
}) => {
  return (
    <Paper
      p="md"
      style={{
        height: "calc(100vh - 160px)",
        minHeight: 0,
      }}
    >
      <Stack
        style={{
          height: "100%",
          minHeight: 0,
        }}
        gap={0}
      >
        {/* Filters */}
        <Stack gap={0}>{filters}</Stack>

        {/* Filter Badges */}
        {filterBadges && <Stack gap={0}>{filterBadges}</Stack>}

        {/* Table */}
        <Stack
          style={{
            flex: 1,
            minHeight: 0,
            overflow: "hidden",
          }}
        >
          {table}
        </Stack>

        {/* Pagination */}
        <Stack
          style={{
            flexShrink: 0,
          }}
        >
          {exportAndPagination}
        </Stack>
      </Stack>
    </Paper>
  );
};

export default TablePaperContent;
