import { Stack, Text, TextInput } from "@mantine/core";
import { useForm, yupResolver } from "@mantine/form";
import { closeAllModals, modals } from "@mantine/modals";
import { useMutation } from "@tanstack/react-query";
import React from "react";
import COLORS from "../../constants/Colors.js";
import { CreateCategoryApi, UpdateCategoryApi } from "../../services/category.js";
import { NotificationUtil } from "../../utils/notifications.js";
import { handleErrorResponse } from "../../utils/utils.js";
import { categorySchema } from "../../validators/all_validator.js";
import AppButton from "../../components/Global/AppButton";

const CategoryForm = ({ update, defaultValues, onUpdate }) => {
  const form = useForm({
    initialValues: {
      name: update ? defaultValues.name : "",
    },
    validate: yupResolver(categorySchema),
  });

  const CreateConfirmModal = () => {
    modals.openConfirmModal({
      title: "Are you sure?",
      children: (
        <Text size="sm">
          Are you sure you want to {update ? "update" : "create"} this category?
        </Text>
      ),
      labels: { confirm: "Confirm", cancel: "Cancel" },
      confirmProps: { color: COLORS.primary },
      onCancel: () => closeAllModals(),
      onConfirm: () => {
        const payload = { ...form.values, parentId: null }; // এই ফর্ম শুধু root category বানায়
        if (update) {
          updateMutate(payload);
        } else {
          createMutate(payload);
        }
      },
    });
  };

  const { mutate: createMutate, isLoading: isCreating } = useMutation({
    mutationFn: async (data) => await CreateCategoryApi(data),
    onSuccess: (data) => {
      form.reset();
      NotificationUtil({ title: "Success", message: data.data.message, success: true });
      onUpdate({ close: true });
    },
    onError: (error) => handleErrorResponse(error),
  });

  const { mutate: updateMutate, isLoading: isUpdating } = useMutation({
    mutationFn: async (data) => await UpdateCategoryApi(defaultValues.uuid, data),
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
            label="Category Name"
            placeholder="Food / Gadget"
            required
            {...form.getInputProps("name")}
          />

          <AppButton
            type="submit"
            btnType="create"
            loading={isCreating || isUpdating}
            disabled={!form.isDirty()}
            btnText={update ? "Update Category" : "Create Category"}
          />
        </Stack>
      </form>
    </div>
  );
};

export default CategoryForm;