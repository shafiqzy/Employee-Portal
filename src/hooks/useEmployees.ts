import { useEffect, useState } from "react";
import {
  getEmployees,
  deleteEmployee,
  createEmployee,
  updateEmployee,
} from "../api/employee";
import type { Employee } from "../types/employee";
import { IS_MOCK } from "../config/constant";
import { mockEmployees } from "../mock/employeeMock";

export const useEmployees = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 🧠 Fetch
  const fetchEmployees = async () => {
    try {
      setIsLoading(true);
      setError(null);

      if (IS_MOCK) {
        // simulate API delay
        await new Promise((res) => setTimeout(res, 500));
        setEmployees(mockEmployees);
      } else {
        const data = await getEmployees();
        setEmployees(data);
      }
    } catch (err: any) {
      setError(err.message || "Failed to fetch employees");
    } finally {
      setIsLoading(false);
    }
  };

  // ➕ Create
  const handleCreate = async (payload: Partial<Employee>) => {
    try {
      setIsLoading(true);

      if (IS_MOCK) {
        const newEmployee: Employee = {
          id: Date.now(),
          name: payload.name || "",
          contactNumber: payload.contactNumber || "",
          department: payload.department || "",
        };

        setEmployees((prev) => [...prev, newEmployee]);
      } else {
        await createEmployee(payload);
        await fetchEmployees();
      }
    } catch (err: any) {
      setError(err.message || "Create failed");
    } finally {
      setIsLoading(false);
    }
  };

  // ✏️ Update
  const handleUpdate = async (id: number, payload: Partial<Employee>) => {
    try {
      setIsLoading(true);

      if (IS_MOCK) {
        setEmployees((prev) =>
          prev.map((emp) =>
            emp.id === id ? { ...emp, ...payload } : emp
          )
        );
      } else {
        await updateEmployee(id, payload);
        await fetchEmployees();
      }
    } catch (err: any) {
      setError(err.message || "Update failed");
    } finally {
      setIsLoading(false);
    }
  };

  // ❌ Delete
  const handleDelete = async (id: number) => {
    try {
      setIsLoading(true);

      if (IS_MOCK) {
        setEmployees((prev) =>
          prev.filter((emp) => emp.id !== id)
        );
      } else {
        await deleteEmployee(id);
        setEmployees((prev) =>
          prev.filter((emp) => emp.id !== id)
        );
      }
    } catch (err: any) {
      setError(err.message || "Delete failed");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return {
    employees,
    isLoading,
    error,
    fetchEmployees,
    handleCreate,
    handleUpdate,
    handleDelete,
  };
};