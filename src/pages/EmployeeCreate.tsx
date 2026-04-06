import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGlobalStore } from "../store/global";

const EmployeeCreate = () => {
  const navigate = useNavigate();
  const addEmployee = useGlobalStore((state) => state.addEmployee);
  const isLoading = useGlobalStore((state) => state.isLoading);

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [department, setDepartment] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addEmployee({ name, contactNumber: contact });
    navigate("/");
  };

  return (
    <div className="p-5 space-y-4">
      <h1 className="text-2xl font-bold">Add Employee</h1>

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
          {isLoading ? "Saving..." : "Add Employee"}
        </button>
      </form>
    </div>
  );
};

export default EmployeeCreate;
