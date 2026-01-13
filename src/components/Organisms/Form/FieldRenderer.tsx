import Checkbox from "../../Atoms/Checkbox/Checkbox";
import RadioGroup from "../../Atoms/RadioGroup/RadioGroup";
import Switch from "../../Atoms/Switch/Switch";
import SelectOption from "../../Molecules/SelectOption/SelectOption";
import InputForm from "../../Molecules/InputField/InputField";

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
        <RadioGroup
          name={field.label}
          value={value}
          options={field.options || []}
          onChange={onChange}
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
          inputContainerSx={field.fieldStyle}
          inputFieldSx={field.inputStyle}
        />
      );
  }
};

export default FieldRenderer;
