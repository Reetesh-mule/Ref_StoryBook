interface CakeImageProps {
    src: string;
    alt?: string;
    size?: string;
    margin?: string;
}

const CakeImage = ({
    src,
    alt = "Birthday Cake",
    size = "1.5625rem",
    margin = "0 0.3125rem",
}: CakeImageProps) => {
    return (
        <img
            src={src}
            alt={alt}
            style={{
                width: size,
                height: size,
                margin,
                display: "inline-block",
            }}
        />
    );
};

export default CakeImage;
