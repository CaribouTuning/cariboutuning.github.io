import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./styles.css";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import { Shop, Product } from "./pages/Shop";
import { Builds, Build } from "./pages/Builds";
import { GarageLog, Episode } from "./pages/GarageLog";
import { Meets, EcuLab, Story, Thanks } from "./pages/Other";
import NotFound from "./pages/NotFound";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="shop" element={<Shop />} />
          <Route path="shop/:productId" element={<Product />} />
          <Route path="builds" element={<Builds />} />
          <Route path="builds/:buildId" element={<Build />} />
          <Route path="garage-log" element={<GarageLog />} />
          <Route path="garage-log/:videoId" element={<Episode />} />
          <Route path="meets" element={<Meets />} />
          <Route path="ecu-lab" element={<EcuLab />} />
          <Route path="story" element={<Story />} />
          <Route path="thanks" element={<Thanks />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
