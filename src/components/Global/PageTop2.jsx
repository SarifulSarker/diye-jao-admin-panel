import { Button, Flex, Title } from "@mantine/core";
import { IconArrowBigLeft } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";
import COLORS from "../../constants/Colors";
import useResponsive from "../../constants/responsive";

const PageTop = ({
  PAGE_TITLE,
  navigateFunc,
  backBtn = false,
  underline = false,
  whiteSpace = "nowrap",
}) => {
  const navigate = useNavigate();
  const { isMobile } = useResponsive();

  return (
    <div>
      <Flex justify="start" align="center" gap="md">
        {backBtn && !isMobile && (
          <Button
            leftSection={<IconArrowBigLeft />}
            color={COLORS.primary}
            onClick={() => {
              navigateFunc ? navigateFunc() : navigate(-1);
            }}
          >
            Back
          </Button>
        )}

        <Title
          order={2}
          size="h2"
          ml={!backBtn ? "md" : underline}
          tt="capitalize"
          style={{
            borderBottom: underline
              ? "1px solid var(--mantine-color-gray-3)"
              : "none",
            whiteSpace,
          }}
        >
          {PAGE_TITLE}
        </Title>
      </Flex>
    </div>
  );
};

export default PageTop;
