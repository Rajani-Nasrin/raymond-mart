import { BrowserRouter, Routes, Route } from "react-router-dom";


import RaymondPage1 from "./Pages/RaymondPage1";
import RaymondPage2 from "./Pages/RaymondPage2";
import ScrollToTop from "./ScrollToTop";


export default function Core() {
    return (
      <BrowserRouter>
      <ScrollToTop />
        <Routes>
         
          <Route path="/" element={<RaymondPage1 />} />
          <Route path="/raymond-page2" element={<RaymondPage2 />} />
        </Routes>
      </BrowserRouter>
    );
}