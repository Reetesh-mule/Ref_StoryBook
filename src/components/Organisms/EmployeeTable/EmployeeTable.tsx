import React from "react";
import styled from "styled-components";
import DeleteIcon from "@mui/icons-material/Delete";
import { Visibility, Edit } from "@mui/icons-material";

export interface Employee {
  id: number | string;
  name: string;
  designation : string;
  role? : string;
  isActive? :boolean;
}

interface EmployeeTableProps {
  rows: Employee[];
  onEdit?: (row: Employee) => void;
  onDelete?: (row: Employee) => void;
  onView?: (row: Employee) => void;
  showActions?: boolean;
  tableWrapperSx? : object;
  tableSx? :object;
  thSx?:object;
  tdSx?:object;
  actionButtonSx? : object;
}

const TableWrapper = styled.div`
  width: 100%;
  padding: 20px;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-family: sans-serif;
`;

const Th = styled.th`
  background: #f0f0f0;
  padding: 12px;
  text-align: left;
`;

const Td = styled.td`
  padding: 12px;
  border-bottom: 1px solid #e5e5e5;
`;

const ActionButton = styled.button<{ color?: string }>`
  border: none;
  background: transparent;
  cursor: pointer;
  margin-right: 8px;
  color: ${({ color }) => color || "#333"};
`;

const EmployeeTable: React.FC<EmployeeTableProps> = ({
  rows,
  onEdit,
  onDelete,
  onView,
  showActions = true,
  tableWrapperSx,
  tableSx,
  thSx,
  tdSx,
  actionButtonSx,
}) => {
  return (
    <TableWrapper style={{...tableWrapperSx}}>
      <Table style={{...tableSx}}>
        <thead>
          <tr>
            <Th style={{...thSx}}>ID</Th>
            <Th style={{...thSx}}>Name</Th>
            <Th style={{...thSx}}>Designation</Th>
            {showActions && <Th style={{...thSx}}>Actions</Th>}
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <Td style={{...tdSx}}>{row.id}</Td>
              <Td style={{...tdSx}}>{row.name}</Td>
              <Td style={{...tdSx}}>{row.designation}</Td>

              {showActions && (
                <Td style={{...tdSx}}>
                  {onEdit && (
                    <ActionButton
                      color="#1976d2"
                      onClick={() => onEdit(row)}
                      style={{...actionButtonSx}}
                    >
                      <Edit />
                    </ActionButton>
                  )}

                  {onDelete && (
                    <ActionButton
                      color="#d32f2f"
                      onClick={() => onDelete(row)}
                      style={{...actionButtonSx}}
                    >
                      <DeleteIcon />
                    </ActionButton>
                  )}

                  {onView && (
                    <ActionButton
                      color="#555"
                      onClick={() => onView(row)}
                      style={{...actionButtonSx}}
                    >
                      <Visibility />
                    </ActionButton>
                  )}
                </Td>
              )}
            </tr>
          ))}
        </tbody>
      </Table>
    </TableWrapper>
  );
};

export default EmployeeTable;
