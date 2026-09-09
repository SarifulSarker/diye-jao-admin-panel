import {
  FileInput,
  Stack,
  TextInput,
  Textarea,
  Select,
  Text,
  Flex,
  Image,
  Badge,
  Loader,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { closeAllModals, modals } from "@mantine/modals";
import { useDebouncedValue } from "@mantine/hooks";
import { useMutation, useQuery } from "@tanstack/react-query";
import { IconUpload } from "@tabler/icons-react";
import { useEffect, useState } from "react";

import COLORS from "../../constants/Colors";
import {
  CreateOfferApi,
  UpdateOfferApi,
  ActivateOfferApi,
  DeactivateOfferApi,
  DeleteOfferApi,
} from "../../services/offer.js";
import { GetMenuItemApi } from "../../services/menu-item.js";

import { NotificationUtil } from "../../utils/notifications";
import { handleErrorResponse } from "../../utils/utils";
import AppButton from "../Global/AppButton";

const OfferForm = ({ update, defaultValues, onUpdate }) => {
  const [imageFile, setImageFile] = useState(null);

  const [previewUrl, setPreviewUrl] = useState(
    update ? defaultValues?.imageUrl : null,
  );

  // ── Menu item search state ──────────────────────────
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch] = useDebouncedValue(searchTerm, 300);

  // Edit mode-এ শুরুতেই selected item-এর নাম preview হিসেবে দেখাতে,
  // এবং সেটাকে option list-এ রাখতে (নাহলে edit খুলেই dropdown-এ ফাঁকা দেখাবে)
  const [selectedItemSnapshot, setSelectedItemSnapshot] = useState(
    update && defaultValues?.menuItem
      ? {
          id: defaultValues.menuItemId,
          name: defaultValues.menuItem.name,
          price: defaultValues.menuItem.price,
          imageUrl: defaultValues.menuItem.imageUrl,
          isAvailable: defaultValues.menuItem.isAvailable,
          discountType: defaultValues.menuItem.discountType,
          discountValue: defaultValues.menuItem.discountValue,
          restaurant: defaultValues.menuItem.restaurant,
        }
      : null,
  );

  const form = useForm({
    initialValues: {
      title: update ? defaultValues?.title : "",
      description: update ? (defaultValues?.description ?? "") : "",
      menuItemId: update ? String(defaultValues?.menuItemId ?? "") : "",
      startDate: update ? (defaultValues?.startDate?.slice(0, 10) ?? "") : "",
      endDate: update ? (defaultValues?.endDate?.slice(0, 10) ?? "") : "",
    },

    validate: {
      title: (value) => (value.trim() ? null : "Title required"),
      menuItemId: (value) => (value ? null : "Menu item সিলেক্ট করুন"),
    },
  });

  // ── Server-side search — শুধু ২+ অক্ষর টাইপ করলে fetch হবে ──
  const {
    data: menuItemsData,
    isLoading: menuItemsLoading,
    isFetching: menuItemsFetching,
  } = useQuery({
    queryKey: ["menu-items-for-offer", debouncedSearch],
    queryFn: () =>
      GetMenuItemApi({
        search: debouncedSearch,
        pageSize: 20,
        isAvailable: true,
      }),
    enabled: debouncedSearch.trim().length >= 2,
    keepPreviousData: true,
  });

  const searchResults = menuItemsData?.data?.data ?? [];

  // Search result + আগে থেকে selected item (snapshot) — দুটো মিলিয়ে option list বানানো হচ্ছে,
  // যাতে user search করার পর selected item dropdown থেকে হারিয়ে না যায়
  const combinedItems = selectedItemSnapshot
    ? [
        selectedItemSnapshot,
        ...searchResults.filter((i) => i.id !== selectedItemSnapshot.id),
      ]
    : searchResults;

  const menuItemOptions = combinedItems.map((item) => ({
    value: String(item.id),
    label: `${item.name} — ৳${item.price} (${item.restaurant?.name ?? "N/A"})`,
  }));

  const selectedMenuItem = combinedItems.find(
    (item) => String(item.id) === form.values.menuItemId,
  );

  // User dropdown থেকে নতুন item select করলে, সেটাকে snapshot হিসেবেও রেখে দেওয়া হচ্ছে
  useEffect(() => {
    if (!form.values.menuItemId) {
      setSelectedItemSnapshot(null);
      return;
    }

    const found = combinedItems.find(
      (item) => String(item.id) === form.values.menuItemId,
    );

    if (found) {
      setSelectedItemSnapshot(found);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.values.menuItemId]);

  const handleImageChange = (file) => {
    setImageFile(file);

    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        NotificationUtil({
          title: "Error",
          message: "Image must be under 5MB",
          success: false,
        });

        setImageFile(null);
        return;
      }

      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const buildFormData = () => {
    const formData = new FormData();

    formData.append("title", form.values.title.trim());

    if (form.values.description) {
      formData.append("description", form.values.description);
    }

    formData.append("menuItemId", form.values.menuItemId);

    if (form.values.startDate) {
      formData.append("startDate", form.values.startDate);
    }

    if (form.values.endDate) {
      formData.append("endDate", form.values.endDate);
    }

    if (imageFile) {
      formData.append("image", imageFile);
    }

    return formData;
  };

  const openConfirmModal = () => {
    modals.openConfirmModal({
      title: "Are you sure?",
      children: (
        <Text size="sm">
          Are you sure you want to {update ? "update" : "create"} this offer?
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

  const openStatusModal = () => {
    modals.openConfirmModal({
      title: "Are you sure?",
      children: (
        <Text size="sm">
          Are you sure you want to{" "}
          {defaultValues?.isActive ? "deactivate" : "activate"} this offer?
        </Text>
      ),
      labels: { confirm: "Confirm", cancel: "Cancel" },
      confirmProps: { color: COLORS.primary },
      onCancel: () => closeAllModals(),
      onConfirm: () =>
        defaultValues?.isActive ? deactivateMutate() : activateMutate(),
    });
  };

  const openDeleteModal = () => {
    modals.openConfirmModal({
      title: "Delete Offer?",
      children: (
        <Text size="sm" c="red">
          এই offer delete করলে ফেরত আনা যাবে না।
        </Text>
      ),
      labels: { confirm: "Delete", cancel: "Cancel" },
      confirmProps: { color: "red" },
      onCancel: () => closeAllModals(),
      onConfirm: () => deleteMutate(),
    });
  };

  const { mutate: createMutate, isLoading: isCreating } = useMutation({
    mutationFn: (data) => CreateOfferApi(data),
    onSuccess: (data) => {
      form.reset();
      setImageFile(null);
      setPreviewUrl(null);
      setSelectedItemSnapshot(null);
      setSearchTerm("");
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
    mutationFn: (data) => UpdateOfferApi(defaultValues?.id, data),
    onSuccess: (data) => {
      NotificationUtil({
        title: "Success",
        message: data.data.message,
        success: true,
      });
      onUpdate({ close: true });
    },
    onError: (error) => handleErrorResponse(error),
  });

  const { mutate: activateMutate, isLoading: isActivating } = useMutation({
    mutationFn: () => ActivateOfferApi(defaultValues?.id),
    onSuccess: (data) => {
      NotificationUtil({
        title: "Success",
        message: data.data.message,
        success: true,
      });
      onUpdate({ close: true });
    },
    onError: (error) => handleErrorResponse(error),
  });

  const { mutate: deactivateMutate, isLoading: isDeactivating } = useMutation({
    mutationFn: () => DeactivateOfferApi(defaultValues?.id),
    onSuccess: (data) => {
      NotificationUtil({
        title: "Success",
        message: data.data.message,
        success: true,
      });
      onUpdate({ close: true });
    },
    onError: (error) => handleErrorResponse(error),
  });

  const { mutate: deleteMutate, isLoading: isDeleting } = useMutation({
    mutationFn: () => DeleteOfferApi(defaultValues?.id),
    onSuccess: (data) => {
      NotificationUtil({
        title: "Success",
        message: data.data.message,
        success: true,
      });
      onUpdate({ close: true });
    },
    onError: (error) => handleErrorResponse(error),
  });

  const searchHint =
    debouncedSearch.trim().length < 2
      ? "নাম টাইপ করে খুঁজুন (কমপক্ষে ২ অক্ষর)"
      : menuItemsFetching
        ? "খোঁজা হচ্ছে..."
        : "কিছু পাওয়া যায়নি";

  return (
    <form onSubmit={form.onSubmit(() => openConfirmModal())}>
      <Stack>
        {/* ================= IMAGE UPLOAD ================= */}
        {previewUrl && (
          <Image
            src={previewUrl}
            height={160}
            fit="contain"
            radius="sm"
            alt="Offer Preview"
          />
        )}

        <FileInput
          label="Offer Image"
          placeholder={update ? "Change photo (optional)" : "Upload a photo"}
          leftSection={<IconUpload size={16} />}
          accept="image/png,image/jpeg,image/webp"
          value={imageFile}
          onChange={handleImageChange}
        />

        {/* ================= TITLE ================= */}
        <TextInput
          label="Title"
          placeholder="Special Weekend Combo"
          required
          {...form.getInputProps("title")}
        />

        {/* ================= DESCRIPTION ================= */}
        <Textarea
          label="Description (optional)"
          placeholder="Offer description..."
          rows={2}
          {...form.getInputProps("description")}
        />

        {/* ================= MENU ITEM SELECT (server-side search) ================= */}
        <Select
          label="Menu Item"
          placeholder="Item-এর নাম টাইপ করুন..."
          data={menuItemOptions}
          searchable
          searchValue={searchTerm}
          onSearchChange={setSearchTerm}
          nothingFoundMessage={searchHint}
          rightSection={menuItemsFetching ? <Loader size={14} /> : null}
          required
          {...form.getInputProps("menuItemId")}
        />

        {/* Selected item preview — price/availability দেখানো */}
        {selectedMenuItem && (
          <Flex
            gap={10}
            align="center"
            p={10}
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: 8,
              backgroundColor: "#fafafa",
            }}
          >
            {selectedMenuItem.imageUrl && (
              <Image
                src={selectedMenuItem.imageUrl}
                w={48}
                h={48}
                radius="sm"
                fit="cover"
              />
            )}
            <div style={{ flex: 1 }}>
              <Text size="sm" fw={600}>
                {selectedMenuItem.name}
              </Text>
              <Text size="xs" c="dimmed">
                ৳{selectedMenuItem.price}
                {selectedMenuItem.discountType &&
                  selectedMenuItem.discountValue &&
                  ` (${selectedMenuItem.discountValue}${
                    selectedMenuItem.discountType === "PERCENTAGE" ? "%" : "৳"
                  } discount)`}
              </Text>
              {selectedMenuItem.restaurant?.name && (
                <Text size="xs" c="dimmed">
                  {selectedMenuItem.restaurant.name}
                </Text>
              )}
            </div>
            <Badge color={selectedMenuItem.isAvailable ? "green" : "red"}>
              {selectedMenuItem.isAvailable ? "Available" : "Unavailable"}
            </Badge>
          </Flex>
        )}

        {/* ================= DATE ================= */}
        <Flex gap={12}>
          <TextInput
            type="date"
            label="Start Date (optional)"
            style={{ flex: 1 }}
            {...form.getInputProps("startDate")}
          />

          <TextInput
            type="date"
            label="End Date (optional)"
            style={{ flex: 1 }}
            {...form.getInputProps("endDate")}
          />
        </Flex>

        {/* ================= ACTION BUTTONS ================= */}
        <Flex gap={10} py={8} mt={6} wrap="wrap">
          {update && (
            <>
              <AppButton
                onClick={openStatusModal}
                loading={isActivating || isDeactivating}
                style={{ flex: 1 }}
                textColor="black"
                btnColor={
                  defaultValues?.isActive ? COLORS.redMatt : COLORS.green
                }
                btnText={defaultValues?.isActive ? "Deactivate" : "Activate"}
              />

              <AppButton
                onClick={openDeleteModal}
                loading={isDeleting}
                style={{ flex: 1 }}
                textColor="white"
                btnColor={COLORS.redMatt}
                btnText="Delete"
              />
            </>
          )}

          <AppButton
            type="submit"
            btnType="create"
            loading={isCreating || isUpdating}
            style={{ flex: 1 }}
            btnText={update ? "Update Offer" : "Create Offer"}
          />
        </Flex>
      </Stack>
    </form>
  );
};

export default OfferForm;
