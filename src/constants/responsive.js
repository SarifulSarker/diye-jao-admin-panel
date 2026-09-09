import { useMediaQuery } from "@mantine/hooks";
const useResponsive = () => {
  const isMobile = useMediaQuery("(max-width: 768px)", true, {
    getInitialValueInEffect: false,
  });

  const isTablet = useMediaQuery("(max-width: 1024px)", true, {
    getInitialValueInEffect: false,
  });
  const isLaptop = useMediaQuery("(max-width: 1462px)", true, {
    getInitialValueInEffect: false,
  });
  const isDesktop = useMediaQuery("(min-width: 1463px) ", true, {
    getInitialValueInEffect: false,
  });
  return { isMobile, isTablet, isLaptop, isDesktop };
};
export default useResponsive;
