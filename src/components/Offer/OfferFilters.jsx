// components/Offer/OfferFilters.jsx
import { Button, Flex, Group } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import COLORS from "../../constants/Colors";
import useResponsive from "../../constants/responsive";
import RefreshBtn from "../Global/RefreshBtn";

const OfferFilters = ({ handleRefresh, openModal }) => {
  const { isLaptop } = useResponsive();

  return (
    <Flex justify="space-between" align="center" py="sm">
      <Flex gap={20} align="center">
        <RefreshBtn handleRefresh={handleRefresh} />
      </Flex>

      <Group>
        <Button
          className="primary_btn"
          size={isLaptop ? "xs" : "sm"}
          onClick={openModal}
          leftSection={<IconPlus />}
        >
          Add Offer
        </Button>
      </Group>
    </Flex>
  );
};

export default OfferFilters;
