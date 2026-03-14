import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { Scanner } from "./pages/Scanner";
import { ShoppingList } from "./pages/ShoppingList";
import { Cart } from "./pages/Cart";
import { Settings } from "./pages/Settings";
import { ProductDetail } from "./pages/ProductDetail";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/scanner",
    Component: Scanner,
  },
  {
    path: "/shopping-list",
    Component: ShoppingList,
  },
  {
    path: "/cart",
    Component: Cart,
  },
  {
    path: "/settings",
    Component: Settings,
  },
  {
    path: "/product/:id",
    Component: ProductDetail,
  },
]);
