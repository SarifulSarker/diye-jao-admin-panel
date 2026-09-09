// pages/OfferManagement.jsx
import { ActionIcon, Badge, Flex, Image, Text, Tooltip } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconEdit } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { GetOffersApi } from "../../services/offer.js";
import {
  handleErrorResponse,
  isObjectAndHasProperties,
} from "../../utils/utils";
import CustomDrawer from "../../components/Global/CustomDrawer";
import CustomPagination from "../../components/Global/CustomPagination";
import CustomTable from "../../components/Global/CustomTable";
import GlobalInitialPageLoader from "../../components/Global/GlobalInitialPageLoader";
import PageTop from "../../components/Global/PageTop";
import ServerErrorBox from "../../components/Global/ServerErrorBox";
import TablePaperContent from "../../components/Global/TablePaperContent";
import OfferFilters from "../../components/Offer/OfferFilters";
import OfferForm from "../../components/Offer/OfferForm";
import ImageView from "@/components/Global/ImageView.jsx";

const PAGE_SIZE = 20;
const PAGE_TITLE = "Offer Management";

const OfferManagement = () => {
  const [page, setPage] = useState(1);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [detailsModal, detailsModalHandlers] = useDisclosure(false);

  useEffect(() => {
    document.title = "Offer Management | Food চাই";
  }, []);

  const tableHeaders = [
    {
      key: "sl",
      headerTitle: "SL",
      row: (v, row, index) => (page - 1) * PAGE_SIZE + index + 1,
    },
    {
      key: "imageUrl",
      headerTitle: "Photo",
      row: (keyData, rowData) => (
        <ImageView
          src={keyData || rowData.menuItem?.imageUrl}
          alt={rowData.title}
          fallback={rowData.title?.[0]}
        />
      ),
      style: { width: "8%" },
    },
    {
      key: "title",
      headerTitle: "Title",
      style: { width: "20%" },
    },
    {
      key: "menuItem",
      headerTitle: "Linked Item",
      row: (keyData) =>
        keyData ? (
          <div>
            <Text size="sm" fw={600}>
              {keyData.name}
            </Text>
            <Text size="xs" c="dimmed">
              ৳{keyData.price}
            </Text>
          </div>
        ) : (
          "-"
        ),
      style: { width: "20%" },
    },
    {
      key: "menuItem",
      headerTitle: "Availability",
      row: (keyData) =>
        keyData ? (
          <Badge color={keyData.isAvailable ? "green" : "red"}>
            {keyData.isAvailable ? "Available" : "Unavailable"}
          </Badge>
        ) : (
          "-"
        ),
    },
    {
      key: "isActive",
      headerTitle: "Status",
      row: (keyData) => (
        <Badge color={keyData ? "green" : "red"}>
          {keyData ? "Active" : "Inactive"}
        </Badge>
      ),
    },
    {
      key: "action",
      headerTitle: "Action",
      row: (keyData, rowData) => (
        <Flex gap={10}>
          <Tooltip label="Edit Offer">
            <ActionIcon
              variant="light"
              color="teal"
              onClick={() => {
                setSelectedOffer(rowData);
                detailsModalHandlers.open();
              }}
            >
              <IconEdit size={16} />
            </ActionIcon>
          </Tooltip>
        </Flex>
      ),
    },
  ];

  const { data, isLoading, isFetching, refetch, error } = useQuery({
    queryKey: ["offers", page],
    queryFn: () => GetOffersApi({ page, pageSize: PAGE_SIZE }),
    refetchOnWindowFocus: false,
    keepPreviousData: true,
    retry: false,
    onError: (error) => handleErrorResponse(error),
  });

  if (isLoading)
    return <GlobalInitialPageLoader filterNumber={1} btnNumber={1} />;
  if (error) return <ServerErrorBox apiError={true} />;

  const offers = data?.data?.data ?? [];
  const total = data?.data?.meta?.total ?? 0;

  return (
    <div>
      <PageTop PAGE_TITLE={PAGE_TITLE} underline />

      <CustomDrawer
        open={detailsModal}
        setOpen={detailsModalHandlers.close}
        setSelected={setSelectedOffer}
        refetch={refetch}
        drawerContent={
          <OfferForm
            update={isObjectAndHasProperties(selectedOffer)}
            defaultValues={selectedOffer}
            onUpdate={({ close }) => {
              refetch();
              setSelectedOffer(null);
              if (close) detailsModalHandlers.close();
            }}
          />
        }
        drawerTitle={
          isObjectAndHasProperties(selectedOffer) ? "Edit Offer" : "Add Offer"
        }
      />

      <TablePaperContent
        filters={
          <OfferFilters
            handleRefresh={() => {
              setPage(1);
              refetch();
            }}
            openModal={() => {
              setSelectedOffer(null);
              detailsModalHandlers.open();
            }}
          />
        }
        filterBadges={null}
        exportAndPagination={
          <Flex justify="flex-end">
            <CustomPagination
              page={page}
              setPage={setPage}
              total={total}
              pageSize={PAGE_SIZE}
            />
          </Flex>
        }
        table={
          <CustomTable
            tableHeaders={tableHeaders}
            noDataText="No Offers Found"
            isFetching={isFetching}
            data={offers}
          />
        }
      />
    </div>
  );
};

export default OfferManagement;
