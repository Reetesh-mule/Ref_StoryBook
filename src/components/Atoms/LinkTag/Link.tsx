

export interface LinkProp {
    label : string,
    src : string

    // Css for link
    textDecoration? : string,
    color? : string,
    fontWeight? : string
}

const Link : React.FC<LinkProp> = ({
    label, src, textDecoration, color, fontWeight
    })=>{
        return(
            <>
            <a href={src} 
                style={{textDecoration, color, fontWeight}}
            >{label}
            </a>
            </>
        )
}

export default Link;