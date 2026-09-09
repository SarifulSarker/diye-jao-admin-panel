import {
  FileInput,
  Flex,
  Image,
  NumberInput,
  Select,
  Stack,
  Switch,
  Text,
  Textarea,
  TextInput,
  Alert,
} from "@mantine/core";
import { useForm, yupResolver } from "@mantine/form";
import { closeAllModals, modals } from "@mantine/modals";
import { IconUpload, IconStar } from "@tabler/icons-react";
import { useMutation, useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import COLORS from "../../constants/Colors";
import { GetRestaurantApi } from "../../services/restaurant";
import { GetCategoryApi } from "../../services/category";
import { CreateMenuItemApi, UpdateMenuItemApi } from "../../services/menu-item";
import { NotificationUtil } from "../../utils/notifications";
import { handleErrorResponse } from "../../utils/utils";
import { menuItemSchema } from "../../validators/all_validator";
import AppButton from "../Global/AppButton";

const DISCOUNT_TYPES = [
  { value: "FLAT", label: "Flat (টাকা)" },
  { value: "PERCENTAGE", label: "Percentage (%)" },
];

const MenuItemForm = ({ update, defaultValues, onUpdate }) => {
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(
    update ? defaultValues.imageUrl : null,
  );

  const { data: restaurantData } = useQuery({
    queryKey: ["restaurants-form"],
    queryFn: () => GetRestaurantApi({ pageLess: true }),
    onError: (error) => handleErrorResponse(error),
  });

  const { data: categoryData } = useQuery({
    queryKey: ["subcategories-form"],
    queryFn: () => GetCategoryApi({ parentId: "notnull", pageLess: true }),
    onError: (error) => handleErrorResponse(error),
  });

  const restaurants = restaurantData?.data?.data || [];
  const categories = categoryData?.data?.data || [];

  const form = useForm({
    initialValues: {
      name: update ? defaultValues.name : "",
      description: update ? defaultValues.description || "" : "",
      price: update ? defaultValues.price : "",
      isAvailable: update ? defaultValues.isAvailable : true,
      restaurantId: update ? "" + defaultValues.restaurantId : "",
      categoryId: update ? "" + (defaultValues.categoryId || "") : "",
      discountType: update ? defaultValues.discountType || "" : "",
      discountValue: update ? defaultValues.discountValue || "" : "",
      isCombo: update ? defaultValues.isCombo : false,
    },
    validate: yupResolver(menuItemSchema),
  });

  const handleImageChange = (file) => {
    setImageFile(file);
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const buildFormData = () => {
    const formData = new FormData();
    formData.append("name", form.values.name);
    if (form.values.description)
      formData.append("description", form.values.description);
    formData.append("price", String(form.values.price)); // ← String()
    formData.append("isAvailable", String(form.values.isAvailable)); // ← String()
    formData.append("restaurantId", String(form.values.restaurantId)); // ← String()
    if (form.values.categoryId)
      formData.append("categoryId", String(form.values.categoryId));
    if (form.values.discountType) {
      formData.append("discountType", form.values.discountType);
      formData.append("discountValue", String(form.values.discountValue));
    }
    formData.append("isCombo", String(form.values.isCombo));
    if (imageFile) formData.append("image", imageFile);
    return formData;
  };

  const CreateConfirmModal = () => {
    modals.openConfirmModal({
      title: "Are you sure?",
      children: (
        <Text size="sm">
          Are you sure you want to {update ? "update" : "create"} this menu
          item?
        </Text>
      ),
      labels: { confirm: "Confirm", cancel: "Cancel" },
      confirmProps: { color: COLORS.primary },
      onCancel: () => closeAllModals(),
      onConfirm: () => {
        const formData = buildFormData();
        if (update) {
          updateMutate(formData);
        } else {
          createMutate(formData);
        }
      },
    });
  };

  const { mutate: createMutate, isLoading: isCreating } = useMutation({
    mutationFn: async (formData) => await CreateMenuItemApi(formData),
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
    mutationFn: async (formData) =>
      await UpdateMenuItemApi(defaultValues.uuid, formData),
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
      <form
        onSubmit={form.onSubmit(
          () => CreateConfirmModal(),
          (errors) => console.log("Validation errors:", errors), // ← add
        )}
      >
        <Stack>
          {/* ✅ এই item যদি কোনো Offer-এ featured থাকে, admin-কে জানিয়ে দেওয়া হচ্ছে */}
          {update && defaultValues?.isFeatured && (
            <Alert
              icon={<IconStar size={16} />}
              color="orange"
              variant="light"
              title="এই item বর্তমানে একটা Offer-এ প্রমোট হচ্ছে"
            >
              <Text size="xs">
                Home page-এর hero banner-এ এই item-টা দেখানো হচ্ছে। Unavailable
                করলে বা delete করলে সংশ্লিষ্ট Offer-ও প্রভাবিত হবে। Offer বন্ধ
                করতে চাইলে Offer Management page-এ যান।
              </Text>
            </Alert>
          )}

          {previewUrl && (
            <Image
              src={previewUrl}
              height={140}
              fit="contain"
              radius="sm"
              alt="Preview"
            />
          )}

          <FileInput
            label="Menu Item Photo"
            placeholder={update ? "Change photo (optional)" : "Upload a photo"}
            leftSection={<IconUpload size={16} />}
            accept="image/png,image/jpeg,image/webp"
            value={imageFile}
            onChange={handleImageChange}
          />

          <TextInput
            label="Name"
            placeholder="চিকেন চীজ বার্গার / Pizza + Meat Box + Drink Combo"
            required
            {...form.getInputProps("name")}
          />

          <Textarea
            label="Description"
            placeholder="মচমচে চিকেন প্যাটি সাথে চীজ..."
            {...form.getInputProps("description")}
          />

          <NumberInput
            label="Price (৳)"
            placeholder="170"
            required
            min={0}
            {...form.getInputProps("price")}
          />

          <Select
            label="Restaurant"
            placeholder="Select restaurant"
            required
            data={restaurants.map((r) => ({ value: "" + r.id, label: r.name }))}
            {...form.getInputProps("restaurantId")}
          />

          <Select
            label="Category"
            placeholder="Select category (optional)"
            clearable
            data={categories.map((c) => ({
              value: "" + c.id,
              label: `${c.parent?.name ?? ""} > ${c.name}`,
            }))}
            {...form.getInputProps("categoryId")}
          />

          <Select
            label="Discount Type"
            placeholder="No discount"
            clearable
            data={DISCOUNT_TYPES}
            {...form.getInputProps("discountType")}
          />

          {form.values.discountType && (
            <NumberInput
              label={
                form.values.discountType === "PERCENTAGE"
                  ? "Discount (%)"
                  : "Discount (৳)"
              }
              placeholder={
                form.values.discountType === "PERCENTAGE" ? "10" : "30"
              }
              min={0}
              max={form.values.discountType === "PERCENTAGE" ? 100 : undefined}
              {...form.getInputProps("discountValue")}
            />
          )}
          <Switch
            label="Combo Item"
            checked={form.values.isCombo}
            onChange={(e) =>
              form.setFieldValue("isCombo", e.currentTarget.checked)
            }
          />

          <Switch
            label="Available"
            checked={form.values.isAvailable}
            onChange={(e) =>
              form.setFieldValue("isAvailable", e.currentTarget.checked)
            }
          />

          <Flex gap={15} py={8} mt={10}>
            <AppButton
              type="submit"
              btnType="create"
              loading={isCreating || isUpdating}
              style={{ flex: 1, backgroundColor: COLORS.primary }}
              btnText={update ? "Update Menu Item" : "Create Menu Item"}
            />
          </Flex>
        </Stack>
      </form>
    </div>
  );
};

export default MenuItemForm;
