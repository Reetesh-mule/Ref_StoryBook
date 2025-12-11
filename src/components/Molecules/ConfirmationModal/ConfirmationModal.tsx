import Button from "../../Atoms/Box/Box";
import Paragraph from "../../Atoms/Paragraph/Paragraph";

interface ConfirmationModalProps {
  show: boolean;
  onHide: () => void;
  onConfirm: () => void;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({}) => {
  return (
    <>
      <div
        style={{
          fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "gray",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "500px",
            backgroundColor: "#fff",
            padding: "",
            borderRadius: "4px",
            margin: "20px",
          }}
        >
          <div
            style={{
              position: "relative",
              top: "-10px",
              display: "flex",
              justifyContent: "space-between",
              padding :"0px 10px"
            }}
          >
            <Paragraph
              paragraph="Are you sure?"
              color="rgba(0, 0, 0, 0.87)"
              fontSize="1.5em"
              fontWeight="300"
            />
            <span
              style={{
                color: "#757575",
                fontSize: "1.8em",
                fontWeight: "bold",
                marginRight: "",
                marginTop: "15px",
              }}
            >
              &#128937;
            </span>
          </div>

          <div
            style={{
              position: "relative",
              top: "-16px",
              borderTop: "1px solid #bebebeff",
              borderBottom: "1px solid #bebebeff",
               padding :"0px 10px"
            }}
          >
            <Paragraph
              paragraph="You won't be able to revert this!"
              color="black"
              fontSize="1rem"
            />
          </div>

          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              padding: "14px 0px",
              marginLeft: "140px"
            }}
          >
            <Button
              label="Cancel"
              color="#fff"
              backgroundColor="#757575"
              border="none"
              borderRadius="6px"
              padding="10px"
              margin="0px 6px 0px 0px"
            />
            <Button
              label="Yes, submit it!"
              backgroundColor="#1976d2"
              color="white"
              borderRadius="6px"
              border="none"
              padding="10px"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default ConfirmationModal;
