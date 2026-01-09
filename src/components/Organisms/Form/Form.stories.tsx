import type { Meta, StoryObj } from "@storybook/react-vite";
import Form from "./Form";

const meta: Meta<typeof Form> = {
  title: "Organisms/Form",
  component: Form,
  tags: ["autodocs"],
};
export default meta;

/* ------------------------------------------------------------------ */
/* SIGN IN */
/* ------------------------------------------------------------------ */
export const SignIn: StoryObj<typeof Form> = {
  args: {
    containerSx : {},
    title: "Sign In",
    titleSx :{},
    width: 400,
    fields: [
      {
        name: "email",
        label: "Email",
        labelSx : {},
        type: "email",
        placeholder: "Enter email",
        grid: {xs:12},
      },
      {
        name: "password",
        label: "Password",
        type: "password",
        placeholder: "Enter password",
        grid: {xs:12},
      },
    ],
    primaryButton: {
      label: "Login",
      fullWidth: true,
      sx: {}
    },
   
  },
};


/* ------------------------------------------------------------------ */
/* EDIT EMPLOYEE */
/* ------------------------------------------------------------------ */
export const EditEmployee: StoryObj<typeof Form> = {
  args: {
    title: "Edit Employee",
    width: 700,
    fields: [
      { name: "employeeId", label: "Employee ID",type:"text", grid : {xs: 4}, sx : {} },
      { name: "department", label: "Department",type:"text", grid : {xs: 4}, sx : {} },
      { name: "designation", label: "Designation",type:"text", grid : {xs: 4}, sx : {} },

      { name: "firstName", label: "First Name",type:"text", grid : {md: 6}, sx : {}},
      { name: "lastName", label: "Last Name",type:"text", grid : {md: 6}, sx : {}},

      { name: "email", label: "Email", type: "email", grid : {md: 6}, sx : {}},
      { name: "phone", label: "Phone Number",type:"number", grid : {md: 6}, sx : {}},

      { name: "location", label: "Location",type:"text", grid:  {xs: 12}, sx : {} },
    ],

    primaryButton: {
      label: "Update Employee",
      fullWidth: true,
      sx : {},
      onClick : ()=> {}
    },
    containerSx : {}  
  },
};
