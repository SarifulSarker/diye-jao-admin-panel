import { ActionIcon, Input, Stack } from "@mantine/core";
import { IconRefresh, IconSearch } from "@tabler/icons-react";
import React, { useEffect, useState } from "react";

const SearchInput = ({
  handleSearch,
  handleRefresh,
  placeholder,
  invokeRefresh,
  refreshBtn = true,
  liveSearch = false,
  disable,
  size = "sm",
  label,
}) => {
  const [searchKey, setSearchKey] = useState("");

  const handleInput = (e) => {
    if (e.key === "Enter") {
      handleSearch(e.target.value);
    }
  };

  const handleRefreshbtn = () => {
    setSearchKey("");
    handleRefresh();
  };

  useEffect(() => {
    if (invokeRefresh) {
      handleRefreshbtn();
    }
  }, [invokeRefresh]);

  return (
    <Stack>
      <Input
        size="xs"
        value={searchKey}
        icon={<IconSearch />}
        placeholder={placeholder}
        radius={5}
        onChange={(e) => {
          if (liveSearch) {
            handleSearch(e.target.value.trim());
          }
          setSearchKey(e.target.value.trim());
        }}
        onKeyDown={handleInput}
        rightSection={
          refreshBtn && (
            <ActionIcon onClick={handleRefreshbtn} variant="transparent">
              <IconRefresh />
            </ActionIcon>
          )
        }
        wrapperProps={{ style: { marginRight: 0 } }}
        disabled={disable}
      />
    </Stack>
  );
};

export default SearchInput;
