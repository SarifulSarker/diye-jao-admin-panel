import { Flex, Paper, Skeleton, Stack } from "@mantine/core";
import React from "react";
import useResponsive from "../../utils/useResponsive";

const GlobalInitialPageLoader = ({
  filterNumber = 1,
  btnNumber = 1,
  exportBtn = true,
  pagination = true,
  legendsLeft = false,
  legendsRight = false,
}) => {
  const { isMobile, isTablet, isLaptop, isDesktop } = useResponsive();

  return (
    <Stack
      // justify="center"
      // align="center"
      style={{
        height: "calc(100vh - 130px)",
      }}
    >
      <Paper
        shadow="xs"
        p="md"
        mt="20px"
        style={{
          flex: 1,
        }}
      >
        <Stack>
          {isTablet ? (
            <Flex align="center" gap={10}>
              <Skeleton height={40} width={40} />
              <Skeleton height={40} width={100} />
            </Flex>
          ) : (
            <Flex align="center" gap={20} justify="space-between">
              <Flex align="center" gap={10}>
                {[...new Array(filterNumber)].map((_, index) => (
                  <Skeleton key={index} height={40} width={150} />
                ))}
              </Flex>

              <Flex align="center" gap={10}>
                {[...new Array(btnNumber)].map((_, index) => (
                  <Skeleton key={index} height={40} width={150} />
                ))}
              </Flex>
            </Flex>
          )}
          {(legendsLeft || legendsRight) && (
            <Flex gap={15} justify={legendsRight ? "end" : "start"}>
              {[...new Array(4)].map((_, index) => (
                <Skeleton key={index} height={15} width={60} />
              ))}
            </Flex>
          )}
          <Skeleton height="70vh" width="100%" />
          <Flex
            align="center"
            gap={20}
            justify={
              exportBtn && pagination
                ? isTablet
                  ? "center"
                  : "space-between"
                : exportBtn
                  ? "flex-start"
                  : pagination
                    ? isTablet
                      ? "center"
                      : "flex-end"
                    : "space-between"
            }
          >
            {exportBtn && !isTablet && (
              <Flex align="center" gap={10}>
                <Skeleton height={40} width={100} />
                <Skeleton height={40} width={100} />
                <Skeleton height={40} width={50} />
              </Flex>
            )}
            {pagination && (
              <Flex align="center" gap={10}>
                <Skeleton height={40} width={50} />
                <Skeleton height={40} width={70} />
                <Skeleton height={40} width={50} />
              </Flex>
            )}
          </Flex>
        </Stack>
      </Paper>
      {/* <Lottie
    animationData={loaderAnimation}
    loop={true}
    style={{
      width: "350px",
      height: "350px",
    }}
  /> */}
    </Stack>
  );
};

export default GlobalInitialPageLoader;
