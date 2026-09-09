import {
  Checkbox,
  Stack,
  Table,
  Text,
  TextInput,
  Textarea,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { closeAllModals, modals } from "@mantine/modals";
import { useMutation } from "@tanstack/react-query";
import React from "react";
import COLORS from "../../constants/Colors";
import { CreateRoleApi, UpdateRoleApi } from "../../services/role";
import { NotificationUtil } from "../../utils/notifications";
import { handleErrorResponse } from "../../utils/utils";
import AppButton from "../Global/AppButton";

// আপনার backend @app/permissions এর PermissionModules/ModulePermissions এর সাথে মিলিয়ে রাখুন
const MODULES = [
  "RESTAURANT",
  "CATEGORY",
  "MENU_ITEM",
  "DELIVERY_CHARGE",
  "ORDER",
  "USER",
  "ROLE",
];
const ACTIONS = ["CREATE", "READ", "UPDATE", "DELETE"];

const RoleForm = ({ update, defaultValues, onUpdate }) => {
  const form = useForm({
    initialValues: {
      role: update ? defaultValues.role : "",
      context: update ? defaultValues.context : "",
      permissions: update ? defaultValues.permissions || {} : {},
    },
  });

  const togglePermission = (module, action) => {
    const current = form.values.permissions[module] || [];
    const updated = current.includes(action)
      ? current.filter((a) => a !== action)
      : [...current, action];

    form.setFieldValue("permissions", {
      ...form.values.permissions,
      [module]: updated,
    });
  };

  const isChecked = (module, action) =>
    (form.values.permissions[module] || []).includes(action);

  const CreateConfirmModal = () => {
    modals.openConfirmModal({
      title: "Are you sure?",
      children: (
        <Text size="sm">
          Are you sure you want to {update ? "update" : "create"} this role?
        </Text>
      ),
      labels: { confirm: "Confirm", cancel: "Cancel" },
      confirmProps: { color: COLORS.primary },
      onCancel: () => closeAllModals(),
      onConfirm: () => {
        if (update) {
          updateMutate(form.values);
        } else {
          createMutate(form.values);
        }
      },
    });
  };

  const { mutate: createMutate, isLoading: isCreating } = useMutation({
    mutationFn: async (data) => await CreateRoleApi(data),
    onSuccess: (data) => {
      form.reset();
      NotificationUtil({
        title: "Success",
        message: data.data.message,
        success: true,
      });
      onUpdate({ close: true });
    },
    onError: (error) => handleErrorResponse(error),
  });

  const { mutate: updateMutate, isLoading: isUpdating } = useMutation({
    mutationFn: async (data) => await UpdateRoleApi(defaultValues.uuid, data),
    onSuccess: (data) => {
      form.reset();
      NotificationUtil({
        title: "Success",
        message: data.data.message,
        success: true,
      });
      onUpdate({ close: true });
    },
    onError: (error) => handleErrorResponse(error),
  });

  return (
    <div>
      <form onSubmit={form.onSubmit(() => CreateConfirmModal())}>
        <Stack>
          <TextInput
            label="Role Name"
            placeholder="Manager"
            required
            {...form.getInputProps("role")}
          />

          <Textarea
            label="Context"
            placeholder="What this role is used for"
            required
            {...form.getInputProps("context")}
          />

          <Text fw={600} size="sm" mt="sm">
            Permissions
          </Text>

          <Table withTableBorder withColumnBorders>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Module</Table.Th>
                {ACTIONS.map((action) => (
                  <Table.Th key={action}>{action}</Table.Th>
                ))}
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {MODULES.map((module) => (
                <Table.Tr key={module}>
                  <Table.Td>{module.replace("_", " ")}</Table.Td>
                  {ACTIONS.map((action) => (
                    <Table.Td key={action}>
                      <Checkbox
                        checked={isChecked(module, action)}
                        onChange={() => togglePermission(module, action)}
                      />
                    </Table.Td>
                  ))}
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>

          <AppButton
            type="submit"
            btnType="create"
            loading={isCreating || isUpdating}
            style={{ backgroundColor: COLORS.primary }}
            btnText={update ? "Update Role" : "Create Role"}
          />
        </Stack>
      </form>
    </div>
  );
};

export default RoleForm;
