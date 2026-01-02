export interface HeadingH1Props {
  label?: string;

  // Props Css H1
  color: string;
  fontSize: string;
  marginBottom: string;
}

const HeadingH1: React.FC<HeadingH1Props> = ({
  label,
  color,
  fontSize,
  marginBottom,
}) => {
  return (
    <>
      <h1
        style={{
          color: color,
          fontSize: fontSize,
          marginBottom: marginBottom,
        }}
      >
        {label}
      </h1>
    </>
  );
};

export default HeadingH1;
