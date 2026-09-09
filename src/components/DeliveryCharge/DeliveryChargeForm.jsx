import { Flex, NumberInput, Stack, Text, TextInput } from "@mantine/core";
import { useForm, yupResolver } from "@mantine/form";
import { closeAllModals, modals } from "@mantine/modals";
import { useMutation } from "@tanstack/react-query";
import React from "react";
import COLORS from "../../constants/Colors";
import {
  ChangeDeliveryChargeStatusApi,
  CreateDeliveryChargeApi,
  UpdateDeliveryChargeApi,
} from "../../services/delivery-charge";
import { NotificationUtil } from "../../utils/notifications";
import { handleErrorResponse } from "../../utils/utils";
import { deliveryChargeSchema } from "../../validators/all_validator";
import AppButton from "../Global/AppButton";

const DeliveryChargeForm = ({ update, defaultValues, onUpdate }) => {
  const form = useForm({
    initialValues: {
      areaName: update ? defaultValues.areaName : "",
      charge: update ? defaultValues.charge : "",
    },
    validate: yupResolver(deliveryChargeSchema),
  });

  const CreateConfirmModal = () => {
    modals.openConfirmModal({
      title: "Are you sure?",
      children: (
        <Text size="sm">
          Are you sure you want to {update ? "update" : "create"} this delivery
          charge?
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
          Are you sure you want to change status of this delivery charge?
        </Text>
      ),
      labels: { confirm: "Confirm", cancel: "Cancel" },
      confirmProps: { color: COLORS.primary },
      onCancel: () => closeAllModals(),
      onConfirm: () => changeStatusMutate(),
    });
  };

  const { mutate: createMutate, isLoading: isCreating } = useMutation({
    mutationFn: async (data) => await CreateDeliveryChargeApi(data),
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
      await UpdateDeliveryChargeApi(defaultValues.uuid, data),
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
        await ChangeDeliveryChargeStatusApi(defaultValues.uuid),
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
            label="Area Name"
            placeholder="মনিপুর"
            required
            {...form.getInputProps("areaName")}
          />

          <NumberInput
            label="Delivery Charge (৳)"
            placeholder="30"
            required
            min={0}
            {...form.getInputProps("charge")}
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
              btnText={
                update ? "Update Delivery Charge" : "Create Delivery Charge"
              }
            />
          </Flex>
        </Stack>
      </form>
    </div>
  );
};

export default DeliveryChargeForm;
