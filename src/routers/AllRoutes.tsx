import { Routes, Route } from "react-router-dom";
import React, { Suspense } from "react";
import { AdminLogin, ContentPage, LoginTestPage } from "pages";
const AllRoutes = () => {
  return (
    <Routes>
      <Route path="/testLogin" element={<LoginTestPage />} />
      <Route path="/content" element={<ContentPage />} />
      {/* <Route path="/pp/:id/edit" element={<PpSaEdit />} />
      <Route path="/pp" element={<PpsaList />} /> */}
      {/* <Route path="/customers/create" element={<CustomerAdd />} />
      <Route path="/customers/:id/edit" element={<CustomerEdit />} />
      <Route path="/customers" element={<CustomersPage />} /> */}
      {/* <Route path="/activity" element={<ContentActivityPage />} /> */}
      <Route path="*" element={<div>페이지 없음</div>} />
    </Routes>
  );
};

export default AllRoutes;
