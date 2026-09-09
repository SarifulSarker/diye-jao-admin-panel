import {
  Flex,
  PasswordInput,
  Select,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { useForm, yupResolver } from "@mantine/form";
import { closeAllModals, modals } from "@mantine/modals";
import { useMutation, useQuery } from "@tanstack/react-query";
import React from "react";
import COLORS from "../../constants/Colors";
import { GetRoleApi } from "../../services/role";
import {
  ChangeUserStatusApi,
  CreateUserApi,
  UpdateUserApi,
} from "../../services/user";
import { NotificationUtil } from "../../utils/notifications";
import { handleErrorResponse } from "../../utils/utils";
import {
  createUserSchema,
  updateUserSchema,
} from "../../validators/all_validator";
import AppButton from "../Global/AppButton";

const UserForm = ({ update, defaultValues, onUpdate }) => {
  const { data: roleData } = useQuery({
    queryKey: ["roles-form"],
    queryFn: () => GetRoleApi({ pageLess: true }),
    onError: (error) => handleErrorResponse(error),
  });

  const roles = roleData?.data?.data || [];

  const form = useForm({
    initialValues: {
      name: update ? defaultValues.name : "",
      phone: update ? defaultValues.phone : "",
      email: update ? defaultValues.email || "" : "",
      password: "",
      roleId: update ? "" + (defaultValues.roleInfo?.id || "") : "",
    },
    validate: yupResolver(update ? updateUserSchema : createUserSchema),
  });

  const CreateConfirmModal = () => {
    modals.openConfirmModal({
      title: "Are you sure?",
      children: (
        <Text size="sm">
          Are you sure you want to {update ? "update" : "create"} this user?
        </Text>
      ),
      labels: { confirm: "Confirm", cancel: "Cancel" },
      confirmProps: { color: COLORS.primary },
      onCancel: () => closeAllModals(),
      onConfirm: () => {
        const payload = {
          ...form.values,
          roleId: form.values.roleId ? parseInt(form.values.roleId) : undefined,
        };

        if (update) {
          delete payload.password; // update এ password পাঠানো হবে না
          updateMutate(payload);
        } else {
          createMutate(payload);
        }
      },
    });
  };

  const ChangeStatusModal = () => {
    modals.openConfirmModal({
      title: "Are you sure?",
      children: (
        <Text size="sm">Are you sure you want to change status of this user?</Text>
      ),
      labels: { confirm: "Confirm", cancel: "Cancel" },
      confirmProps: { color: COLORS.primary },
      onCancel: () => closeAllModals(),
      onConfirm: () => changeStatusMutate(),
    });
  };

  const { mutate: createMutate, isLoading: isCreating } = useMutation({
    mutationFn: async (data) => await CreateUserApi(data),
    onSuccess: (data) => {
      form.reset();
      NotificationUtil({ title: "Success", message: data.data.message, success: true });
      onUpdate({ close: true });
    },
    onError: (error) => handleErrorResponse(error),
  });

  const { mutate: updateMutate, isLoading: isUpdating } = useMutation({
    mutationFn: async (data) => await UpdateUserApi(defaultValues.uuid, data),
    onSuccess: (data) => {
      form.reset();
      NotificationUtil({ title: "Success", message: data.data.message, success: true });
      onUpdate({ close: true });
    },
    onError: (error) => handleErrorResponse(error),
  });

  const { mutate: changeStatusMutate, isLoading: isChangingStatus } = useMutation({
    mutationFn: async () => await ChangeUserStatusApi(defaultValues.uuid),
    onSuccess: (data) => {
      form.reset();
      NotificationUtil({ title: "Success", message: data.data.message, success: true });
      onUpdate({ close: true });
    },
    onError: (error) => handleErrorResponse(error),
  });

  return (
    <div>
      <form onSubmit={form.onSubmit(() => CreateConfirmModal())}>
        <Stack>
          <TextInput
            label="Name"
            placeholder="Rahim Uddin"
            required
            {...form.getInputProps("name")}
          />

          <TextInput
            label="Phone"
            placeholder="01XXXXXXXXX"
            required
            {...form.getInputProps("phone")}
          />

          <TextInput
            label="Email"
            placeholder="rahim@example.com"
            {...form.getInputProps("email")}
          />

          {!update && (
            <PasswordInput
              label="Password"
              placeholder="At least 6 characters"
              required
              {...form.getInputProps("password")}
            />
          )}

          <Select
            label="Role"
            placeholder="Select role (optional — default: Customer)"
            clearable
            data={roles.map((r) => ({ value: "" + r.id, label: r.role }))}
            {...form.getInputProps("roleId")}
          />

          <Flex gap={15} py={8} mt={10}>
            {update && (
              <AppButton
                onClick={() => ChangeStatusModal()}
                loading={isChangingStatus}
                style={{ flex: 1 }}
                textColor="black"
                btnColor={defaultValues.isActive ? COLORS.redMatt : COLORS.green}
                btnText={defaultValues.isActive ? "Inactive" : "Active"}
              />
            )}
            <AppButton
              type="submit"
              btnType="create"
              loading={isCreating || isUpdating}
              disabled={!form.isDirty()}
              style={{
                flex: 1,
                backgroundColor: !form.isDirty() ? COLORS.gray : COLORS.primary,
              }}
              btnText={update ? "Update User" : "Create User"}
            />
          </Flex>
        </Stack>
      </form>
    </div>
  );
};

export default UserForm;