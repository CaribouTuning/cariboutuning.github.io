import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import { Shop, Product } from "./pages/Shop";
import { Builds, Build } from "./pages/Builds";
import { GarageLog, Episode } from "./pages/GarageLog";
import { Meets, EcuLab, Story, Consulting, Thanks, Privacy, Verify } from "./pages/Other";
import { Journal, Article } from "./pages/Journal";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="shop/:productId" element={<Product />} />
        <Route path="builds" element={<Builds />} />
        <Route path="builds/:buildId" element={<Build />} />
        <Route path="garage-log" element={<GarageLog />} />
        <Route path="garage-log/:videoId" element={<Episode />} />
        <Route path="journal" element={<Journal />} />
        <Route path="journal/:slug" element={<Article />} />
        <Route path="meets" element={<Meets />} />
        <Route path="ecu-lab" element={<EcuLab />} />
        <Route path="consulting" element={<Consulting />} />
        <Route path="story" element={<Story />} />
        <Route path="thanks" element={<Thanks />} />
        <Route path="how-we-verify" element={<Verify />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
