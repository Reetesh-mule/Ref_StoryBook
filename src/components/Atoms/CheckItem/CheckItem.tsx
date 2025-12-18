import type React from "react";
import { FaCheck } from "react-icons/fa6";

export interface CheckItemProp {
    textParagraph : string,
}


const CheckItem: React.FC<CheckItemProp> =  ({textParagraph})=>{
    return (
        <>
            <div style={{display : "flex", alignItems : "center", gap :"10px" }}>
                <FaCheck style={{color : "green"}}/>
                <strong style ={{color:"#6050DC", fontSize:"20px",  padding:"3px"}} >{textParagraph}  </strong>
            </div>            
        </>
    )
}

export default CheckItem;