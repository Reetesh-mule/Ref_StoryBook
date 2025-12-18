import styled from 'styled-components';

export const Button = styled.button`
height: 2.7rem;
text-align: center;
  margin-left: 10px;
 padding: 0px 10px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  box-shadow: 0px 2px 6px rgba(0, 0, 0, 0.1);
  transition: background-color 0.3s ease, transform 0.2s ease;

  &:hover {
    background-color: #005bb5;
    box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.15);
  }
`;

export const PayslipStyle = styled.div`
  font-family: "Roboto", "Helvetica", "Arial", sans-serif;
`;
export const PayslipTop = styled.div`
  width:100%;
  display:flex;
  flex-direction:row;
  gap:6rem;
  background-color: #EAEAEA;
  padding: 0.5rem 0;
  border-radius: 0.5rem;
  font-size:2rem;
  text-align:center;
  margin-bottom:3rem;
  color: #000000DE;
  
  @media (max-width: 752px){
  font-size:1.5rem;
  width : 70vw;
  gap:0.1rem;
  justify-content:start;
  }
`;
export const PayslipOptionBtn = styled.div`
width: 10rem:
height: 4rem;
display: flex;
gap: 2rem;
flex-direction: row;
justify-content: center;
align-items: center;
`;
export const PayslipMiddle = styled.div`
  margin: 1rem 0 0 0;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;
export const EarningsLine = styled.div`
  width: 80%;
  border-bottom: 2px solid gray;
`;

export const FormInput = styled.div`
  display: flex;
  flex-direction: row;
  height: 4rem;
  width: 40rem;
  justify-content: center;
  align-items: center;
  gap: 2rem;
  font-family: "Roboto", "Helvetica", "Arial", sans-serif;

  @media(max-width: 752px){
  width: 100%;
  }
`;

export const LableStyle = styled.label`
  width: 20rem;
  font-size: 1rem;
  font-weight: bold;
  @media (max-width: 800px) {
    display: none;
  }
`;
export const ButtonStyle = styled.div`
  margin: 2rem;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;
