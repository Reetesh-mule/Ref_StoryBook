import React from "react";


export interface HrFeaturesImageProps{
    src : string,
    alt : string,
    
    // Css props for image
    width : string,
    height : string,
    borderRadius : string
}

const HrFeaturesImage : React.FC<HrFeaturesImageProps> = ({src, alt, width, height, borderRadius})=>{
    return(
        <>
        <img src={src} alt={alt} style={{width, height, borderRadius}} />
        </>
    )
}

export default HrFeaturesImage;