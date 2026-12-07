import { ContactPage, HomePage, MerchandisePage } from "../pages";

const websiteRoutes = [
  {
    title: "Home",
    path: "/",
    element: <HomePage />,
  },
  {
    title: "Contact Us",
    path: "/contact",
    element: <ContactPage />,
  },
  {
    title: "Merchandise",
    path: "/merchandise",
    element: <MerchandisePage />,
  },
];

export default websiteRoutes;
