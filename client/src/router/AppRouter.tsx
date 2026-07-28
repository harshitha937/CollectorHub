import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home/Home";
import Marketplace from "../pages/Marketplace/Marketplace";
import Community from "../pages/Community/Community";
import Collection from "../pages/Collection/Collection";
import ProductDetails from "../pages/ProductDetails/ProductDetails";
import NotFound from "../pages/NotFound/NotFound";
import PostDetails from "../pages/PostDetails/PostDetails";
const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
         <Route index element={<Home />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route

path="/posts/:id"

element={<PostDetails />}

/>
          <Route path="/community" element={<Community />} />

          <Route path="/collection" element={<Collection />} />

          <Route
            path="/products/:id"
            element={<ProductDetails />}
          />
        </Route>

        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;