import { ActionIcon, Avatar, Badge, Flex, Tooltip } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconEdit } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import { GetUserApi } from "../../services/user";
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
import UserFilters from "../../components/User/UserFilters";
import UserForm from "../../components/User/UserForm";
import ImageView from "@/components/Global/ImageView";

const PAGE_SIZE = 20;
const PAGE_TITLE = "User Management";

const UserManagement = () => {
  const [searchKey, setSearchKey] = useState(null);
  const [invokingRefreshForSearchInput, setInvokingRefreshForSearchInput] =
    useState(null);
  const [page, setPage] = useState(1);
  const [roleFilter, setRoleFilter] = useState(null);

  const [selectedUser, setSelectedUser] = useState(null);
  const [detailsModal, detailsModalHandlers] = useDisclosure(false);

  useEffect(() => {
    document.title = "User Management | Food চাই";
  }, []);

  const tableHeaders = [
    {
      key: "profileImg",
      headerTitle: "Photo",
      row: (keyData, rowData) => (
        <ImageView
          src={keyData}
          alt={rowData.name}
          fallback={rowData.name?.[0]}
        />
      ),
      style: { width: "8%" },
    },
    {
      key: "name",
      headerTitle: "Name",
      style: { width: "18%" },
    },
    {
      key: "phone",
      headerTitle: "Phone",
      style: { width: "15%" },
    },
    {
      key: "email",
      headerTitle: "Email",
      row: (keyData) => keyData || "—",
      style: { width: "18%" },
    },
    {
      key: "roleInfo.role",
      headerTitle: "Role",
      row: (keyData) => keyData || "—",
      style: { width: "12%" },
    },
    {
      key: "isActive",
      headerTitle: "Status",
      row: (keyData) => (
        <Badge color={keyData ? "green" : "red"}>
          {keyData ? "Active" : "Inactive"}
        </Badge>
      ),
      style: { width: "10%" },
    },
    {
      key: "action",
      headerTitle: "Action",
      row: (keyData, rowData) => (
        <Flex gap={10}>
          <Tooltip label="Edit User">
            <ActionIcon
              variant="light"
              color="teal"
              onClick={() => {
                setSelectedUser(rowData);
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
    queryKey: ["users", searchKey, page, roleFilter],
    queryFn: () =>
      GetUserApi({
        page,
        pageSize: PAGE_SIZE,
        search: searchKey,
        roleId: roleFilter,
      }),
    refetchOnWindowFocus: false,
    keepPreviousData: true,
    retry: false,
    onError: (error) => {
      handleErrorResponse(error);
    },
  });

  const handleSearch = (value) => {
    setPage(1);
    setSearchKey(value.trim());
  };

  const handleRefresh = () => {
    setPage(1);
    setInvokingRefreshForSearchInput(!invokingRefreshForSearchInput);
    setSearchKey("");
    setRoleFilter(null);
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

  const users = data.data.data;
  const total = data.data.meta.total;

  return (
    <div>
      <PageTop PAGE_TITLE={PAGE_TITLE} backBtn underline />

      <CustomDrawer
        open={detailsModal}
        setOpen={detailsModalHandlers.close}
        setSelected={setSelectedUser}
        refetch={refetch}
        drawerContent={
          <UserForm
            update={isObjectAndHasProperties(selectedUser)}
            defaultValues={selectedUser}
            onUpdate={({ close }) => {
              refetch();
              setSelectedUser(null);
              if (close) {
                detailsModalHandlers.close();
              }
            }}
          />
        }
        drawerTitle={
          isObjectAndHasProperties(selectedUser) ? "Edit User" : "Add User"
        }
      />

      <TablePaperContent
        filters={
          <UserFilters
            handleRefresh={handleRefresh}
            handleSearch={handleSearch}
            invokingRefreshForSearchInput={invokingRefreshForSearchInput}
            roleFilter={roleFilter}
            setRoleFilter={setRoleFilter}
            openModal={() => {
              setSelectedUser(null);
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
            noDataText="No Users Found"
            isFetching={isFetching}
            data={users}
          />
        }
      />
    </div>
  );
};

export default UserManagement;
