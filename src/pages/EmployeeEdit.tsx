import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGlobalStore } from "../store/global";

const EmployeeEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const employees = useGlobalStore((state) => state.employees);
  const updateEmployee = useGlobalStore((state) => state.updateEmployee);
  const isLoading = useGlobalStore((state) => state.isLoading);

  const emp = employees.find((e) => e.id === Number(id));

  const [name, setName] = useState(emp?.name || "");
  const [contact, setContact] = useState(emp?.contactNumber || "");
  const [department, setDepartment] = useState(emp?.department || "");

  useEffect(() => {
    if (!emp) navigate("/"); // redirect if employee not found
  }, [emp, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;

    await updateEmployee(Number(id), {
      name,
      contactNumber: contact,
      department,
    });
    navigate(`/details/${id}`);
  };

  return (
    <div className="p-5 space-y-4">
      <h1 className="text-2xl font-bold">Edit Employee</h1>

      <form className="space-y-2" onSubmit={handleSubmit}>
        <input
          className="input input-bordered w-full"
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          className="input input-bordered w-full"
          type="text"
          placeholder="Contact Number"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          required
        />

        <input
          className="input input-bordered w-full"
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        <button className="btn btn-primary" type="submit" disabled={isLoading}>
          {isLoading ? "Saving..." : "Update Employee"}
        </button>
      </form>
    </div>
  );
};

export default EmployeeEdit;
