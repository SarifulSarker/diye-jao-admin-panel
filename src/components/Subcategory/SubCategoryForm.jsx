import { Select, Stack, Text, TextInput } from "@mantine/core";
import { useForm, yupResolver } from "@mantine/form";
import { closeAllModals, modals } from "@mantine/modals";
import { useMutation, useQuery } from "@tanstack/react-query";
import React from "react";
import COLORS from "../../constants/Colors";
import {
  CreateCategoryApi,
  GetCategoryApi,
  UpdateCategoryApi,
} from "../../services/category";
import { NotificationUtil } from "../../utils/notifications";
import { handleErrorResponse } from "../../utils/utils";
import { subCategorySchema } from "../../validators/all_validator.js";
import AppButton from "../../components/Global/AppButton";

const SubCategoryForm = ({ update, defaultValues, onUpdate }) => {
  const { data: rootCategoryData } = useQuery({
    queryKey: ["root-categories"],
    queryFn: () => GetCategoryApi({ parentId: "null", pageLess: true }),
    onError: (error) => handleErrorResponse(error),
  });

  const rootCategories = rootCategoryData?.data?.data || [];

  const form = useForm({
    initialValues: {
      name: update ? defaultValues.name : "",
      parentId: update ? "" + defaultValues.parentId : "",
    },
    validate: yupResolver(subCategorySchema),
  });

  const CreateConfirmModal = () => {
    modals.openConfirmModal({
      title: "Are you sure?",
      children: (
        <Text size="sm">
          Are you sure you want to {update ? "update" : "create"} this
          subcategory?
        </Text>
      ),
      labels: { confirm: "Confirm", cancel: "Cancel" },
      confirmProps: { color: COLORS.primary },
      onCancel: () => closeAllModals(),
      onConfirm: () => {
        const payload = {
          ...form.values,
          parentId: parseInt(form.values.parentId),
        };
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
    mutationFn: async (data) =>
      await UpdateCategoryApi(defaultValues.uuid, data),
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
          <Select
            label="Parent Category"
            placeholder="Select parent category"
            required
            data={rootCategories.map((cat) => ({
              value: "" + cat.id,
              label: cat.name,
            }))}
            {...form.getInputProps("parentId")}
          />

          <TextInput
            label="Subcategory Name"
            placeholder="Burger"
            required
            {...form.getInputProps("name")}
          />

          <AppButton
            type="submit"
            btnType="create"
            loading={isCreating || isUpdating}
            disabled={!form.isDirty()}
            btnText={update ? "Update Subcategory" : "Create Subcategory"}
          />
        </Stack>
      </form>
    </div>
  );
};

export default SubCategoryForm;
