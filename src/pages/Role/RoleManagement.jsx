import { ActionIcon, Flex, Text, Tooltip } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconEdit, IconTrash } from "@tabler/icons-react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { modals } from "@mantine/modals";
import React, { useEffect, useState } from "react";
import { DeleteRoleApi, GetRoleApi } from "../../services/role";
import { NotificationUtil } from "../../utils/notifications";
import {
  handleErrorResponse,
  isObjectAndHasProperties,
} from "../../utils/utils";
import CustomDrawer from "../../components/Global/CustomDrawer";
import CustomPagination from "../../components/Global/CustomPagination";
import CustomTable from "../../components/Global/CustomTable";
import GlobalInitialPageLoader from "../../components/Global/GlobalInitialPageLoader";
import PageTop from "../../components/Global/PageTop2";
import ServerErrorBox from "../../components/Global/ServerErrorBox";
import TablePaperContent from "../../components/Global/TablePaperContent";
import RoleFilters from "../../components/Role/roleFIlters";
import RoleForm from "../../components/Role/RoleForm";

const PAGE_SIZE = 20;
const PAGE_TITLE = "Role Management";

const RoleManagement = () => {
  const [searchKey, setSearchKey] = useState(null);
  const [invokingRefreshForSearchInput, setInvokingRefreshForSearchInput] =
    useState(null);
  const [page, setPage] = useState(1);

  const [selectedRole, setSelectedRole] = useState(null);
  const [detailsModal, detailsModalHandlers] = useDisclosure(false);

  useEffect(() => {
    document.title = "Role Management | Food চাই";
  }, []);

  const tableHeaders = [
    { key: "role", headerTitle: "Role Name", style: { width: "25%" } },
    { key: "context", headerTitle: "Context", style: { width: "35%" } },
    {
      key: "action",
      headerTitle: "Action",
      row: (keyData, rowData) => (
        <Flex gap={10}>
          <Tooltip label="Edit Role">
            <ActionIcon
              variant="light"
              color="teal"
              onClick={() => {
                setSelectedRole(rowData);
                detailsModalHandlers.open();
              }}
            >
              <IconEdit size={16} />
            </ActionIcon>
          </Tooltip>
          <Tooltip label="Delete Role">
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
    queryKey: ["roles", searchKey, page],
    queryFn: () => GetRoleApi({ page, pageSize: PAGE_SIZE, search: searchKey }),
    refetchOnWindowFocus: false,
    keepPreviousData: true,
    retry: false,
    onError: (error) => {
      handleErrorResponse(error);
    },
  });

  const { mutate: deleteMutate } = useMutation({
    mutationFn: async (uuid) => await DeleteRoleApi(uuid),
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

  const openDeleteModal = (role) => {
    modals.openConfirmModal({
      title: "Are you sure?",
      children: (
        <Text size="sm">
          Are you sure you want to delete "{role.role}"? This cannot be undone.
        </Text>
      ),
      labels: { confirm: "Delete", cancel: "Cancel" },
      confirmProps: { color: "red" },
      onConfirm: () => deleteMutate(role.uuid),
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

  const roles = data.data.data;
  const total = data.data.meta.total;

  return (
    <div>
      <PageTop PAGE_TITLE={PAGE_TITLE} backBtn underline />

      <CustomDrawer
        open={detailsModal}
        setOpen={detailsModalHandlers.close}
        setSelected={setSelectedRole}
        refetch={refetch}
        drawerContent={
          <RoleForm
            update={isObjectAndHasProperties(selectedRole)}
            defaultValues={selectedRole}
            onUpdate={({ close }) => {
              refetch();
              setSelectedRole(null);
              if (close) {
                detailsModalHandlers.close();
              }
            }}
          />
        }
        drawerTitle={
          isObjectAndHasProperties(selectedRole) ? "Edit Role" : "Add Role"
        }
      />

      <TablePaperContent
        filters={
          <RoleFilters
            handleRefresh={handleRefresh}
            handleSearch={handleSearch}
            invokingRefreshForSearchInput={invokingRefreshForSearchInput}
            openModal={() => {
              setSelectedRole(null);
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
            noDataText="No Roles Found"
            isFetching={isFetching}
            data={roles}
          />
        }
      />
    </div>
  );
};

export default RoleManagement;
