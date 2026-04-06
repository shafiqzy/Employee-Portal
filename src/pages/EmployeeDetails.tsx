import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGlobalStore } from "../store/global";

const EmployeeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const employeeId = Number(id);

  // Select only what you need
  const employee = useGlobalStore((state) =>
    state.employees.find((e) => e.id === employeeId),
  );
  const isLoading = useGlobalStore((state) => state.isLoading);

  // Get functions directly from the store without causing re-renders
  const fetchEmployees = useGlobalStore.getState().fetchEmployees;
  const deleteEmployee = useGlobalStore.getState().deleteEmployee;

  // Fetch employees only once on mount
  useEffect(() => {
    fetchEmployees();
  }, []); // empty array -> run once

  const handleDelete = async () => {
    if (!employeeId) return;
    await deleteEmployee(employeeId);
    navigate("/");
  };

  if (isLoading)
    return <span className="loading loading-spinner loading-lg"></span>;

  if (!employee)
    return <div className="alert alert-error">Employee not found</div>;

  return (
    <div className="p-5 space-y-4">
      <h1 className="text-2xl font-bold">Employee Details</h1>
      <div className="card bg-base-100 shadow p-5">
        <p>
          <b>Name:</b> {employee.name}
        </p>
        <p>
          <b>Contact:</b> {employee.contactNumber}
        </p>
        <p>
          <b>Department:</b> {employee.department || "N/A"}
        </p>
      </div>

      <div className="flex gap-2">
        <button
          className="btn btn-primary"
          onClick={() => navigate(`/employee/edit/${employee.id}`)}
        >
          Edit
        </button>

        <button className="btn btn-error" onClick={handleDelete}>
          Delete
        </button>

        <button className="btn" onClick={() => navigate("/")}>
          Back
        </button>
      </div>
    </div>
  );
};

export default EmployeeDetails;
