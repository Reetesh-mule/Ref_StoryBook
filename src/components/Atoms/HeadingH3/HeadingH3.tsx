

export interface HeadingH3Props {
    h3Text? : string,

    // css for headingH3
    color? : string,
    fontSize? : string,
    fontWeight? : string,
    fontFamily? : string,
    fontStyle? : string,
    margin? : string
}

const HeadingH3 : React.FC<HeadingH3Props> = ({
        h3Text, color, fontSize, fontFamily, fontStyle, fontWeight, margin
    })=>{
        return(
            <>
            <h3
                style={{color, fontSize, fontFamily, fontStyle, fontWeight, margin}}
            >{h3Text}</h3>
            </>
        )
}

export default HeadingH3;