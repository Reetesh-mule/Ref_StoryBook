import Heading from "../../Atoms/Heading/Heading";
import Paragraph from "../../Atoms/Paragraph/Paragraph";
import { Edit, Delete, Add, Visibility } from "@mui/icons-material";
import { styled } from "styled-components";

export interface EmployeeCardProps {
  id: string | number;
  name: string;
  role: string;
  isActive?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
  onAdd?: () => void;
  onView?: () => void;

  CardSx?: object;
  headingSx?: object;
  nameSx?: object;
  roleSx?: object;
  actionsRowSx? : object;
  iconButtonSx?:object;
}

const Card = styled.div`
  background-color: #fff;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  width: 280px;
  padding: 1.5rem;
`;

const ActionRow = styled.div`
  display: flex;
  justify-content: space-around;
  padding-top: 1rem;
  border-top: 1px solid #ddd;
`;

const IconButton = styled.span<{ danger?: boolean }>`
  font-size: 24px;
  cursor: pointer;
  color: ${({ danger }) => (danger ? "red" : "#0056b3")};

  &:hover {
    opacity: 0.8;
  }
`;

const EmployeeCard: React.FC<EmployeeCardProps> = ({
  id,
  name,
  role,
  isActive = true,
  onEdit,
  onDelete,
  onAdd,
  onView,
  CardSx,
  headingSx,
  nameSx,
  roleSx,
  actionsRowSx,
  iconButtonSx,
}) => {
  return (
    <Card style={{...CardSx}}>
      <Heading
        label={String(id)}// converted into string
        variant="h3"
        sx={{
          fontSize:"1.2rem",
          margin:"0 0 10px",
          ...headingSx
        }}
      />

      <Paragraph
        label={name}
        sx={{
          fontSize:"18px",
          fontWeight:"bold",
          margin:"8px 0",
          ...nameSx
        }}
      />

      <Paragraph
        label={role}
        sx={{
          fontSize:"14px",
          color:"#888",
          margin:"0 0 14px",
          ...roleSx
        }}
      />

      <ActionRow style={{...actionsRowSx}}>
        <IconButton onClick={onEdit} style={{...iconButtonSx}}>
          <Edit />
        </IconButton>

        {isActive ? (
          <IconButton danger onClick={onDelete} style={{...iconButtonSx}}>
            <Delete />
          </IconButton>
        ) : (
          <IconButton onClick={onAdd} style={{...iconButtonSx}}>
            <Add />
          </IconButton>
        )}

        <IconButton onClick={onView} style={{...iconButtonSx}}>
          <Visibility />
        </IconButton>
      </ActionRow>
    </Card>
  );
};

export default EmployeeCard;
