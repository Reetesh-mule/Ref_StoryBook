import React from "react";
import "./EmployeeTable.css";
import styled from 'styled-components';
import DeleteIcon from '@mui/icons-material/Delete';
import { Visibility, Send , Edit } from '@mui/icons-material';

export const VisibilityIcon = styled(Visibility)`
    color: #0056b3;
`;

export const UpdateIcon = styled(Edit)`
    color: #0056b3;
`;

export const SendIcon = styled(Send )`
    color: #0056b3;
`;

const EmployeeTable: React.FC = () => {
  const rows = [
    { id: 1, name: "John Doe", designation: "Developer" },
    { id: 2, name: "Sarah Smith", designation: "Designer" },
    { id: 3, name: "David Johnson", designation: "HR Manager" },
  ];

  return (
    <div className="employee-table-wrapper">
      <table className="employee-table">
        <thead>
          <tr>
            <th>Employee ID</th>
            <th>Employee Name</th>
            <th>Designation</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.designation}</td>
              <td>
                <button className="employee-btn edit"><UpdateIcon/></button>
                <button className="employee-btn delete"><DeleteIcon/></button>
                <button className="employee-btn view"><VisibilityIcon/></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
