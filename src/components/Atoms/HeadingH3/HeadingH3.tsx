

export interface HeadingH3Props {
    h3Text : string,

    // css for headingH3
    color : string,
    fontSize : string,
    fontWeight : string,
    fontFamily : string,
    fontStyle : string,
}

const HeadingH3 : React.FC<HeadingH3Props> = ({
        h3Text, color, fontSize, fontFamily, fontStyle, fontWeight
    })=>{
        return(
            <>
            <h3
                style={{color, fontSize, fontFamily, fontStyle, fontWeight}}
            >{h3Text}</h3>
            </>
        )
}

export default HeadingH3;