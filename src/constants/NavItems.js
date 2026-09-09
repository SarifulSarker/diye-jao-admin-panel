import {
  IconLayoutDashboard,
  IconSettings,
  IconUser,
  IconBuildingStore,
  IconShoppingCart,
  IconMotorbike,
  IconCategory,
  IconToolsKitchen3,
  IconOctagonPlus,
  IconStar,
} from "@tabler/icons-react";
import * as urls from "./AppUrls";
import { userWeights } from "./Const";
import { AppPermissionModule } from "@/permission";

const NavItems = [
  {
    label: "Dashboard",
    icon: IconLayoutDashboard,
    link: urls.DASHBOARD,
    accessWeight: userWeights.SUPER_ADMIN,
    permissionModule: AppPermissionModule.DASHBOARD,
  },
  {
    label: "Orders",
    icon: IconShoppingCart,
    link: urls.ORDERS,
    accessWeight: userWeights.SUPER_ADMIN,
    permissionModule: AppPermissionModule.ORDER,
  },
  {
    label: "Restaurants",
    icon: IconBuildingStore,
    link: urls.RESTAURANTS,
    accessWeight: userWeights.SUPER_ADMIN,
    permissionModule: AppPermissionModule.RESTAURANT,
  },
  {
    label: "Categories",
    icon: IconCategory,
    link: urls.CATEGORIES,
    accessWeight: userWeights.SUPER_ADMIN,
    permissionModule: AppPermissionModule.CATEGORY,
  },
  {
    label: "Delivery Charges",
    icon: IconMotorbike,
    link: urls.DELIVERY_CHARGES,
    accessWeight: userWeights.SUPER_ADMIN,
    permissionModule: AppPermissionModule.DELIVERY_CHARGE,
  },
  {
    label: "Menu Items",
    icon: IconToolsKitchen3,
    link: urls.MENU_ITEMS,
    accessWeight: userWeights.SUPER_ADMIN,
    permissionModule: AppPermissionModule.MENU_ITEM,
  },
  {
    label: "Offers",
    icon: IconOctagonPlus,
    link: urls.OFFERS,
    accessWeight: userWeights.SUPER_ADMIN,
    permissionModule: AppPermissionModule.OFFERS,
  },

  {
    label: "Settings",
    icon: IconSettings,
    link: urls.SETTINGS,
    accessWeight: userWeights.SUPER_ADMIN,
    permissionModule: AppPermissionModule.SETTINGS,
  },
  {
    label: "Homepage Featured Items",
    icon: IconStar,
    link: urls.HOME_FEATURED_ITEMS,
    accessWeight: userWeights.SUPER_ADMIN,
    permissionModule: AppPermissionModule.MENU_ITEM,
  },
];

export default NavItems;
