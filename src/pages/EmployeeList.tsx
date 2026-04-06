import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useGlobalStore } from "../store/global";

const EmployeeList = () => {
  const navigate = useNavigate();

  // Subscribe to raw employees and loading state
  const employeesRaw = useGlobalStore((state) => state.employees);
  const isLoading = useGlobalStore((state) => state.isLoading);

  // Sort employees using useMemo (memoized, avoids infinite loop)
  const employees = useMemo(
    () => [...employeesRaw].sort((a, b) => a.name.localeCompare(b.name)),
    [employeesRaw],
  );

  // Get functions from store
  const fetchEmployees = useGlobalStore.getState().fetchEmployees;
  const deleteEmployee = useGlobalStore.getState().deleteEmployee;

  useEffect(() => {
    fetchEmployees();
  }, []);

  if (isLoading) return <span className="loading loading-spinner"></span>;

  return (
    <div className="p-5 space-y-4">
      <h1 className="text-2xl font-bold">Employees</h1>
      <button className="btn btn-primary" onClick={() => navigate("/create")}>
        Add Employee
      </button>

      <ul className="space-y-2">
        {employees.map((emp) => (
          <li
            key={emp.id}
            className="cursor-pointer hover:bg-gray-100 p-2 rounded flex justify-between items-center"
          >
            <span onClick={() => navigate(`/employee/${emp.id}`)}>
              {emp.name} - {emp.contactNumber}
            </span>

            <button
              className="btn btn-sm btn-error"
              onClick={async () => {
                await deleteEmployee(emp.id);
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EmployeeList;
