import SignIn from "../pages/Auth/SignIn";
import Dashboard from "../pages/Dashboard/Dashboard";
import * as urls from "./AppUrls";
import NoPageFound from "../components/Global/NoPageFound";
import RestaurantManagement from "@/pages/Restaurant/RestaurantManagement";
import CategoryManagement from "@/pages/Category&subCategory/CategoryManagement";
import DeliveryChargeManagement from "@/pages/DeliveryCharge/DeliveryChargeManagement";
import MenuItemManagement from "@/pages/Menu-Item/MenuItemManagement";
import OrderManagement from "@/pages/Order/OrderManagement";
import UserManagement from "@/pages/User/UserManagement";
import SettingsManagement from "@/pages/Settings/SettingsManagement";
import RoleManagement from "@/pages/Role/RoleManagement";
import offerManagement from "@/pages/offer/offerManagement";
import HomepageFeaturedPage from "@/pages/Menu-Item/homepage-featured";
import ErrorLogs from "@/pages/ErrorLogs/ErrorLogs";
import ActionLogs from "@/pages/ActionLogs/ActionLogs";

const routes = [
  // UNPROTECTED ROUTES
  {
    path: urls.SIGNIN,
    Element: SignIn,
    isIndexUrl: true,
    isProtected: false,
  },
  // PROTECTED ROUTES
  {
    path: urls.DASHBOARD,
    Element: Dashboard,
    isIndexUrl: false,
    isProtected: true,
  },
  {
    path: urls.RESTAURANTS,
    Element: RestaurantManagement,
    isIndexUrl: false,
    isProtected: true,
  },
  {
    path: urls.CATEGORIES,
    Element: CategoryManagement,
    isIndexUrl: false,
    isProtected: true,
  },
  {
    path: urls.DELIVERY_CHARGES,
    Element: DeliveryChargeManagement,
    isIndexUrl: false,
    isProtected: true,
  },
  {
    path: urls.MENU_ITEMS,
    Element: MenuItemManagement,
    isIndexUrl: false,
    isProtected: true,
  },
  {
    path: urls.ORDERS,
    Element: OrderManagement,
    isIndexUrl: false,
    isProtected: true,
  },
  {
    path: urls.USERS,
    Element: UserManagement,
    isIndexUrl: false,
    isProtected: true,
  },
  {
    path: urls.SETTINGS,
    Element: SettingsManagement,
    isIndexUrl: false,
    isProtected: true,
  },
  {
    path: urls.ROLES,
    Element: RoleManagement,
    isIndexUrl: false,
    isProtected: true,
  },
  {
    path: urls.OFFERS,
    Element: offerManagement,
    isIndexUrl: false,
    isProtected: true,
  },
  {
    path: urls.HOME_FEATURED_ITEMS,
    Element: HomepageFeaturedPage,
    isIndexUrl: false,
    isProtected: true,
  },
  {
    path: urls.ERROR_LOGS,
    Element: ErrorLogs,
    isIndexUrl: false,
    isProtected: true,
  },
  {
    path: urls.ACTION_LOGS,
    Element: ActionLogs,
    isIndexUrl: false,
    isProtected: true,
  },
  {},
];

export default routes;
