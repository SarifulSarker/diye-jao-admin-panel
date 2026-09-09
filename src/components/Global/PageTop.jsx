import { Button, Flex, Title } from "@mantine/core";
import { IconArrowBigLeft } from "@tabler/icons-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const PageTop = ({ PAGE_TITLE, navigateFunc, backBtn = false }) => {
  const navigate = useNavigate();
  return (
    <div>
      <Flex justify="space-between" pr="md">
        <Title order={1} size="h3">
          {PAGE_TITLE}
        </Title>
        {backBtn && (
          <Button
            color="gray"
            leftSection={<IconArrowBigLeft />}
            onClick={() => {
              navigateFunc ? navigateFunc() : navigate(-1);
            }}
          >
            Back
          </Button>
        )}
      </Flex>
    </div>
  );
};

export default PageTop;
