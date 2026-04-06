import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import EmployeeList from "../pages/EmployeeList";
import EmployeeDetails from "../pages/EmployeeDetails";
import EmployeeCreate from "../pages/EmployeeCreate";
import EmployeeEdit from "../pages/EmployeeEdit";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Employee list */}
        <Route path="/" element={<EmployeeList />} />

        {/* Employee CRUD */}
        <Route path="/employee/:id" element={<EmployeeDetails />} />
        <Route path="/employee/edit/:id" element={<EmployeeEdit />} />
        <Route path="/employee/create" element={<EmployeeCreate />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
