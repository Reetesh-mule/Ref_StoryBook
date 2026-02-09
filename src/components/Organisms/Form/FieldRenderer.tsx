import Checkbox from "../../Atoms/Checkbox/Checkbox";
import Switch from "../../Atoms/Switch/Switch";
import SelectOption from "../../Molecules/SelectOption/SelectOption";
import InputForm from "../../Molecules/InputField/InputField";
import TextInput from "../../Atoms/TextInput/TextInput";
import RadioInputForm from "../../Molecules/RadioInputForm/RadioInputForm";

interface Props {
  field: any;
  value: any;
  onChange: (value: any) => void;
}

const FieldRenderer = ({ field, value, onChange }: Props) => {
  switch (field.type) {
    case "select":
      return (
        <SelectOption
          label={field.label}
          name={field.name}
          noValue={field.noValue}
          labelStyleSx={field.labelStyle}
          value={value}
          selectItem={field.options || []}
          onChange={onChange}
          selectContainerStyle={field.inputStyle}
        />
      );

    case "checkbox":
      return (
        <Checkbox
          label={field.label}
          name = {field.name}
          checked={!!value}
          onChange={(e) => onChange(e.target.checked)}
        />
      );

    case "radio":
      return (
        <RadioInputForm
          name={field.label}
          label={field.label}
          labelStyleSx={field.labelStyle}
          value={value}
          options={field.options || []}
          onChange={onChange}
          radioContainerStyle={field.fieldStyle}
          radioGroupStyle={field.inputFieldStyle}
        />
      );

    case "switch":
      return (
        <Switch
          label={field.label}
          checked={!!value}
          onChange={(checked) => onChange(checked)}
        />
      );

    default:
      return (
       <>
       {field.label? 
       (
         <InputForm
          name={field.name}
          type={field.type ?? "text"}
          label= {field.label}
          Inputlabel = {field.textInputlabel}
          gridXs={field.grid}
          labelStyleSx={field.labelStyle}
          placeholder={field.placeholder}
          disabled={field.disabled}
          onChange={(checked) => onChange(checked)}
          inputContainerStyle={field.fieldStyle}
          inputFieldStyle={field.inputStyle}
        />
       ): (
        <TextInput 
          name={field.textInputlabel}
          label={field.textInputlabel}
          type={field.type ?? "text"}
          style={field.inputStyle}
          placeholder={field.placeholder}
          disabled={field.disabled}
          onChange={(checked) => onChange(checked)}
        />
       )
      }
       </>
      );
  }
};

export default FieldRenderer;
