import { ActionIcon, Flex, Text, Tooltip } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconEdit, IconTrash } from "@tabler/icons-react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { modals } from "@mantine/modals";
import React, { useState } from "react";
import { DeleteCategoryApi, GetCategoryApi } from "../../services/category";
import { NotificationUtil } from "../../utils/notifications";
import {
  handleErrorResponse,
  isObjectAndHasProperties,
} from "../../utils/utils";
import CustomDrawer from "../../components/Global/CustomDrawer";
import CustomPagination from "../../components/Global/CustomPagination";
import CustomTable from "../../components/Global/CustomTable";
import GlobalInitialPageLoader from "../../components/Global/GlobalInitialPageLoader";
import ServerErrorBox from "../../components/Global/ServerErrorBox";
import TablePaperContent from "../../components/Global/TablePaperContent";
import SubCategoryFilters from "./SubCategoryFilters";
import SubCategoryForm from "./SubCategoryForm";

const PAGE_SIZE = 20;

const SubCategory = ({ activeTab }) => {
  const [searchKey, setSearchKey] = useState(null);
  const [invokingRefreshForSearchInput, setInvokingRefreshForSearchInput] =
    useState(null);
  const [page, setPage] = useState(1);
  const [parentCategory, setParentCategory] = useState(null); // filter — নির্দিষ্ট parent দিয়ে

  const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const [detailsModal, detailsModalHandlers] = useDisclosure(false);

  const tableHeaders = [
    {
      key: "name",
      headerTitle: "Name",
      style: { width: "25%" },
    },
    {
      key: "parent.name",
      headerTitle: "Parent Category",
      style: { width: "25%" },
    },
    {
      key: "createdAt",
      headerTitle: "Created At",
      row: (keyData) => new Date(keyData).toLocaleDateString(),
      style: { width: "20%" },
    },
    {
      key: "action",
      headerTitle: "Action",
      row: (keyData, rowData) => (
        <Flex gap={10}>
          <Tooltip label="Edit Subcategory">
            <ActionIcon
              variant="light"
              color="teal"
              onClick={() => {
                setSelectedSubCategory(rowData);
                detailsModalHandlers.open();
              }}
            >
              <IconEdit size={16} />
            </ActionIcon>
          </Tooltip>
          <Tooltip label="Delete Subcategory">
            <ActionIcon
              variant="light"
              color="red"
              onClick={() => openDeleteModal(rowData)}
            >
              <IconTrash size={16} />
            </ActionIcon>
          </Tooltip>
        </Flex>
      ),
    },
  ];

  const { data, isLoading, isFetching, refetch, error } = useQuery({
    queryKey: ["subcategories", searchKey, page, parentCategory],
    queryFn: () =>
      GetCategoryApi({
        page,
        pageSize: PAGE_SIZE,
        search: searchKey,
        parentId: parentCategory || "notnull", // নির্দিষ্ট parent select করলে সেটা, নাহলে সব subcategory
      }),
    refetchOnWindowFocus: false,
    keepPreviousData: true,
    enabled: activeTab === "subcategory",
    retry: false,
    onError: (error) => {
      handleErrorResponse(error);
    },
  });

  const { mutate: deleteMutate } = useMutation({
    mutationFn: async (uuid) => await DeleteCategoryApi(uuid),
    onSuccess: (data) => {
      NotificationUtil({
        title: "Success",
        message: data.data.message,
        success: true,
      });
      refetch();
    },
    onError: (error) => handleErrorResponse(error),
  });

  const openDeleteModal = (subCategory) => {
    modals.openConfirmModal({
      title: "Are you sure?",
      children: (
        <Text size="sm">
          Are you sure you want to delete "{subCategory.name}"? This cannot be
          undone.
        </Text>
      ),
      labels: { confirm: "Delete", cancel: "Cancel" },
      confirmProps: { color: "red" },
      onConfirm: () => deleteMutate(subCategory.uuid),
    });
  };

  const handleSearch = (value) => {
    setPage(1);
    setSearchKey(value.trim());
  };

  const handleRefresh = () => {
    setPage(1);
    setInvokingRefreshForSearchInput(!invokingRefreshForSearchInput);
    setSearchKey("");
    setParentCategory(null);
  };

  if (isLoading)
    return (
      <div>
        <GlobalInitialPageLoader filterNumber={1} btnNumber={1} />
      </div>
    );

  if (error)
    return (
      <div>
        <ServerErrorBox apiError={true} />
      </div>
    );

  const subCategories = data.data.data;
  const total = data.data.meta.total;

  return (
    <div>
      <CustomDrawer
        open={detailsModal}
        setOpen={detailsModalHandlers.close}
        setSelected={setSelectedSubCategory}
        refetch={refetch}
        drawerContent={
          <SubCategoryForm
            update={isObjectAndHasProperties(selectedSubCategory)}
            defaultValues={selectedSubCategory}
            onUpdate={({ close }) => {
              refetch();
              setSelectedSubCategory(null);
              if (close) {
                detailsModalHandlers.close();
              }
            }}
          />
        }
        drawerTitle={
          isObjectAndHasProperties(selectedSubCategory)
            ? "Edit Subcategory"
            : "Add Subcategory"
        }
      />

      <TablePaperContent
        filters={
          <SubCategoryFilters
            handleRefresh={handleRefresh}
            handleSearch={handleSearch}
            invokingRefreshForSearchInput={invokingRefreshForSearchInput}
            parentCategory={parentCategory}
            setParentCategory={setParentCategory}
            openModal={() => {
              setSelectedSubCategory(null);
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
            noDataText="No Subcategories Found"
            isFetching={isFetching}
            data={subCategories}
          />
        }
      />
    </div>
  );
};

export default SubCategory;
