import { create } from "zustand";
import type { Employee } from "../types/employee";

interface GlobalState {
  employees: Employee[];
  isLoading: boolean;
  isMock: boolean;

  // CRUD
  fetchEmployees: () => Promise<void>;
  getEmployeeById: (id: number) => Employee | undefined;
  addEmployee: (data: Omit<Employee, "id">) => void;
  updateEmployee: (id: number, data: Partial<Employee>) => void;
  deleteEmployee: (id: number) => void;

  // toggle mock mode
  setIsMock: (value: boolean) => void;
}

// 1️⃣ Mock Data
const mockEmployees: Employee[] = [
  { id: 1, name: "John Doe", contactNumber: "0123456789" },
  { id: 2, name: "Jane Smith", contactNumber: "0987654321" },
];

export const useGlobalStore = create<GlobalState>((set, get) => ({
  employees: [],
  isLoading: false,
  isMock: true, // default using mock

  setIsMock: (value) => set({ isMock: value }),

  // Fetch employees (mock or API)
  fetchEmployees: async () => {
    set({ isLoading: true });
    try {
      if (get().isMock) {
        // Using mock
        set({ employees: mockEmployees });
      } else {
        // Use API
        const res = await fetch("http://localhost:8080/api/employees");
        const data = await res.json();
        set({ employees: data });
      }
    } catch (err) {
      console.error(err);
    } finally {
      set({ isLoading: false });
    }
  },

  // Get by ID
  getEmployeeById: (id) => {
    if (get().isMock) {
      return get().employees.find((e) => e.id === id);
    } else {
      // for API mode, just return undefined (use async API instead)
      return undefined;
    }
  },

  // Add employee
  addEmployee: (data) => {
    if (get().isMock) {
      set((state) => ({
        employees: [
          ...state.employees,
          { id: Date.now(), ...data },
        ],
      }));
    } else {
      // call API
      fetch("http://localhost:8080/api/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
        .then((res) => res.json())
        .then((newEmp) =>
          set((state) => ({ employees: [...state.employees, newEmp] }))
        );
    }
  },

  // Update employee
  updateEmployee: (id, data) => {
    if (get().isMock) {
      set((state) => ({
        employees: state.employees.map((e) =>
          e.id === id ? { ...e, ...data } : e
        ),
      }));
    } else {
      fetch(`http://localhost:8080/api/employees/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
        .then((res) => res.json())
        .then((updated) =>
          set((state) => ({
            employees: state.employees.map((e) =>
              e.id === id ? updated : e
            ),
          }))
        );
    }
  },

  // Delete employee
  deleteEmployee: (id) => {
    if (get().isMock) {
      set((state) => ({
        employees: state.employees.filter((e) => e.id !== id),
      }));
    } else {
      fetch(`http://localhost:8080/api/employees/${id}`, {
        method: "DELETE",
      }).then(() =>
        set((state) => ({
          employees: state.employees.filter((e) => e.id !== id),
        }))
      );
    }
  },
}));