import  CheckItem  from "../../Atoms/CheckItem/CheckItem";



const Checklist = ({ items }: { items: string[] }) => {
  return (
    <div>
      {items.map((item) => (
        <CheckItem key={item} textParagraph={item} />
      ))}
    </div>
  );
};

export default Checklist;
