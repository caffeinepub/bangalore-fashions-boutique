import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { useEffect } from "react";
import FloatingButtons from "./components/FloatingButtons";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Home from "./pages/Home";
import Services from "./pages/Services";

function MetaTags() {
  useEffect(() => {
    document.title =
      "Bangalore Fashions Boutique | Custom Stitching & Designer Wear in Adugodi, Bangalore";
    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(
        `meta[name="${name}"]`,
      ) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    setMeta(
      "description",
      "Boutique in Adugodi Bangalore offering custom stitching Bangalore, designer boutique near me, blouse stitching Bangalore, bridal wear and party wear.",
    );
    setMeta(
      "keywords",
      "boutique in Adugodi Bangalore, custom stitching Bangalore, designer boutique near me, blouse stitching Bangalore",
    );
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", "Bangalore Fashions Boutique");
    setMeta(
      "twitter:description",
      "Custom stitching & designer wear in Adugodi, Bangalore.",
    );
  }, []);
  return null;
}

function RootLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <MetaTags />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingButtons />
      <Toaster />
    </div>
  );
}

const rootRoute = createRootRoute({ component: RootLayout });
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: About,
});
const servicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services",
  component: Services,
});
const galleryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gallery",
  component: Gallery,
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: Contact,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  aboutRoute,
  servicesRoute,
  galleryRoute,
  contactRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
