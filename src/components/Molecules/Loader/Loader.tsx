import { styled, keyframes } from "styled-components";
import Paragraph from "../../Atoms/Paragraph/Paragraph";

const LoaderWrapper = styled.div`
    height: 100vh;
    display: flex;
    justify-content : center;
    align-items: center;
`

const rotate = keyframes`
    0% {
        transform : rotate(0deg);
    }
    100%{
        transform : rotate(360deg);
    }
`

const LoaderSpinner = styled.div`
    border: 8px solid rgba(0, 0, 0, 0.1);
    border-left-color: #3498db;
    width : 100px;
    height :100px;
    border-radius : 50%;
    animation: ${rotate} 1s linear infinite;
`

function Loader (){
    return(
        <>
        <LoaderWrapper>
            <div>
                <LoaderSpinner />
                <div style={{marginTop : "20px", textAlign : "center"}}>
                    <Paragraph paragraph="Loading..." color="#333" fontSize="18px" />
                </div>
            </div>
        </LoaderWrapper>
        </>
    )
}
export default Loader;
