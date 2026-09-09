import axios from "./axios";

// menu item
export const GetMenuItemApi = async (params) => {
  const response = await axios().get("/menu-items", { params });

  return response;
};

export const CreateMenuItemApi = async (formData) => {
  const response = await axios().post("/menu-items", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response;
};

export const UpdateMenuItemApi = async (uuid, formData) => {
  const response = await axios().put(`/menu-items/${uuid}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response;
};

export const DeleteMenuItemApi = async (uuid) => {
  const response = await axios().delete(`/menu-items/${uuid}`);

  return response;
};

export const SetHomepageFeaturedItemsApi = async (uuids) => {
  const response = await axios().patch("/menu-items/homepage-featured", {
    uuids,
  });

  return response;
};
