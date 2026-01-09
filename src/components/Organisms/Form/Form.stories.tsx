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
    headerIcon : "",
    headerIconSx : {},
    title: "Sign In",
    titleSx :{},
    width: 400,
    fields: [
      {
        name: "email",
        label: "Email",
        labelSx : {
          display : "none"
        },
        type: "email",
        placeholder: "Enter email",
        grid: {xs:12},
        sx : {
        }
      },
      {
        name: "password",
        label: "Password",
        labelSx : {
          display: "none"
        },
        type: "password",
        placeholder: "Enter password",
        grid: {xs:12},
        sx : {
           
        }
      },
    ],
    fieldSx : {},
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
      { name: "employeeId", label: "Employee ID",type:"text", grid : {xs: 12}, sx : {} },
      { name: "department", label: "Department",type:"select", options : ["HR", "Sales", "Software Development"], grid : {xs: 12}, sx : {} },
      { name: "designation", label: "Designation",type:"text", grid : {xs: 12}, sx : {} },

      { name: "firstName", label: "First Name",type:"text", grid : {md: 12}, sx : {}},
      { name: "lastName", label: "Last Name",type:"text", grid : {md: 12}, sx : {}},

      { name: "email", label: "Email", type: "email", grid : {md: 12}, sx : {}},
      { name: "phone", label: "Phone Number",type:"number", grid : {md: 12}, sx : {}},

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
