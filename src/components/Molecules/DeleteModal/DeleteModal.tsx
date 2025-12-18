import Button from "../../Atoms/Box/Box";
import Paragraph from "../../Atoms/Paragraph/Paragraph";

interface DeleteModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
}

const DeleteModal: React.FC<DeleteModalProps> = ({}) => {
  return (
    <>
      <div
        style={{
          fontFamily:
            "'Sofia-Pro', 'Campton', 'Helvetica', 'Arial', sans-serif",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor : "gray"
        }}
      >
        <div
          style={{
            position : "relative",
            width: "370px",
            backgroundColor: "#fff",
            padding: "4px 14px",
            borderRadius: "4px",
            margin : "20px", 
           
          }}
        >
         <div style={{position: "relative", top: "-10px",}}>
            <Paragraph
            paragraph="Delete Employee Appraise Details"
            color="rgba(0, 0, 0, 0.87)"
            fontSize="1.5em"
            fontWeight = '300'
          />
         </div>

          <div style={{position:"relative", top:"-16px" }}>
            <Paragraph
            paragraph="Are you sure you want to delete this employee?"
            color="black"
            fontSize="1rem"
          />
          </div>

          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "flex-end",
              marginTop : "20px"
            }}
          >
            <Button
              label="Cancel"
              color="blue"
              backgroundColor="transparent"
              border="1px solid blue"
              borderRadius="4px"
              padding="6px 16px"
              margin = "0px 6px 0px 0px"
            />
            <Button
              label="Submit"
              backgroundColor="#d32f2f"
              color="white"
              borderRadius="4px"
              border="none"
              padding="6px 16px"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default DeleteModal;
