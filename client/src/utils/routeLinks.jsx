import {
  Home,
  About,
  Products,
  SingleProduct,
  Cart,
  Checkout,
  VerifyEmail,
  Register,
  Login,
  ForgotPassword,
  ResetPassword,
  Error,
} from "../pages";

export const routeLinks = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "about",
    element: <About />,
  },
  {
    path: "products",
    element: <Products />,
  },
  {
    path: "products/:id",
    element: <SingleProduct />,
  },
  {
    path: "cart",
    element: <Cart />,
  },
  {
    path: "checkout",
    element: <Checkout />,
  },
  {
    path: "verify-email",
    element: <VerifyEmail />,
  },
  {
    path: "register",
    element: <Register />,
  },
  {
    path: "login",
    element: <Login />,
  },
  {
    path: "forgot-password",
    element: <ForgotPassword />,
  },
  {
    path: "reset-password",
    element: <ResetPassword />,
  },
  {
    path: "*",
    element: <Error />,
  },
];
