import type { Employee } from "./../types/employee";

interface Props {
  employees: Employee[];
  onDelete: (id: number) => void;
}

const EmployeeTable = ({ employees, onDelete }: Props) => {
  return (
    <div className="overflow-x-auto">
      <table className="table table-zebra">
        <thead>
          <tr>
            <th>Name</th>
            <th>Contact</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.contactNumber}</td>
              <td>{emp.department}</td>
              <td className="flex gap-2">
                <button className="btn btn-sm btn-primary">Edit</button>
                <button
                  className="btn btn-sm btn-error"
                  onClick={() => onDelete(emp.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
