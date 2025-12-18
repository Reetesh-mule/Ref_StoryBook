
export interface IconProp {
    icon : string,

    // Css for icon
    color : string,
    fontSize : string,
    fontWeight : string,
}


const Icon : React.FC<IconProp> = ({
        icon , color, fontSize, fontWeight
    })=>{
        return(
            <>
            <span 
                style={{color, fontSize, fontWeight, display : "inline"}}
            >{icon}</span>
            </>
        )
}

export default Icon;