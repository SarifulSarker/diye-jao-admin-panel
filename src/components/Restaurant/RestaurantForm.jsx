import { Flex, Stack, Switch, Text, Textarea, TextInput } from "@mantine/core";
import { useForm, yupResolver } from "@mantine/form";
import { closeAllModals, modals } from "@mantine/modals";
import { useMutation } from "@tanstack/react-query";
import React from "react";
import COLORS from "../../constants/Colors";
import {
  ChangeRestaurantStatusApi,
  CreateRestaurantApi,
  UpdateRestaurantApi,
} from "../../services/restaurant";
import { NotificationUtil } from "../../utils/notifications";
import { handleErrorResponse } from "../../utils/utils";
import { restaurantSchema } from "../../validators/all_validator.js";
import AppButton from "../Global/AppButton";

const RestaurantForm = ({ update, defaultValues, onUpdate }) => {
  const form = useForm({
    initialValues: {
      name: update ? defaultValues.name : "",
      address: update ? defaultValues.address : "",
      // logoUrl: update ? defaultValues.logoUrl || "" : "",
      isOpen: update ? defaultValues.isOpen : true,
    },
    validate: yupResolver(restaurantSchema),
  });

  const CreateConfirmModal = () => {
    modals.openConfirmModal({
      title: "Are you sure?",
      children: (
        <Text size="sm">
          Are you sure you want to {update ? "update" : "create"} this
          restaurant?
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

  const ChangeStatusModal = () => {
    modals.openConfirmModal({
      title: "Are you sure?",
      children: (
        <Text size="sm">
          Are you sure you want to change status of this restaurant?
        </Text>
      ),
      labels: { confirm: "Confirm", cancel: "Cancel" },
      confirmProps: { color: COLORS.primary },
      onCancel: () => closeAllModals(),
      onConfirm: () => changeStatusMutate(),
    });
  };

  const { mutate: createMutate, isLoading: isCreating } = useMutation({
    mutationFn: async (data) => await CreateRestaurantApi(data),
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
      await UpdateRestaurantApi(defaultValues.uuid, data), // ✅ id না, uuid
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

  const { mutate: changeStatusMutate, isLoading: isChangingStatus } =
    useMutation({
      mutationFn: async () =>
        await ChangeRestaurantStatusApi(defaultValues.uuid), // ✅ id না, uuid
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
            label="Name"
            placeholder="Fatema FastFood Corner"
            required
            {...form.getInputProps("name")}
          />

          <Textarea
            label="Address"
            placeholder="House 12, Road 3, Monipur"
            required
            {...form.getInputProps("address")}
          />

          {/* <TextInput
            label="Logo URL"
            placeholder="https://..."
            {...form.getInputProps("logoUrl")}
          /> */}

          <Switch
            label="Currently Open"
            checked={form.values.isOpen}
            onChange={(e) =>
              form.setFieldValue("isOpen", e.currentTarget.checked)
            }
          />

          <Flex gap={15} py={8} mt={10}>
            {update && (
              <AppButton
                onClick={() => ChangeStatusModal()}
                loading={isChangingStatus}
                style={{ flex: 1 }}
                textColor="black"
                btnColor={
                  defaultValues.isActive ? COLORS.redMatt : COLORS.green
                }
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
              btnText={update ? "Update Restaurant" : "Create Restaurant"}
            />
          </Flex>
        </Stack>
      </form>
    </div>
  );
};

export default RestaurantForm;
