import React from "react";

export interface ParagraphProps {
    paragraph : string,

    // Css for prop
    color? : string,
    fontSize? : string,
    backgroundColor? : string
    fontWeight? : string,
    margin? : string
}


const Paragraph : React.FC<ParagraphProps> = ({
    paragraph, color, fontSize, backgroundColor,fontWeight, margin
    })=>{
    return(
        <>
        <p style={{color, fontSize,backgroundColor, fontWeight, margin }}
        >{paragraph}</p>
        </>
    )
}

export default Paragraph;