const BASE_URL = "http://localhost:8080/api/employees";

export const getEmployees = async () => {
  const res = await fetch(BASE_URL);
  return res.json();
};

export const getEmployeeById = async (id: number) => {
  const res = await fetch(`${BASE_URL}/${id}`);
  return res.json();
};

export const createEmployee = async (data: any) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updateEmployee = async (id: number, data: any) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteEmployee = async (id: number) => {
  await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
};