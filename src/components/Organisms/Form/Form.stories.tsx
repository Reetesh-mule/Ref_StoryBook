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
    containerStyle : {},
    title: "Sign In",
    titleStyle :{},
    width: 400,
    fields: [{
      "name": "email",
      "textInputlabel": "Email",
      "type": "email",
      "placeholder": "Enter email",

      "grid": {
        "xs": 12
      }
    }, {
      "name": "password",
      "textInputlabel": "Password",

      "labelStyle": {
        "display": "none"
      },

      "type": "password",
      "placeholder": "Enter password",

      "grid": {
        "xs": 12
      },

      "inputStyle": {}
    }],

    checkbox : {
      "label": "Remember me",
      "name": "remember me"
    },
    fieldStyle : {},
    primaryButton: {
      "label": "Login",
      "fullWidth": true,

      "buttonStyle": {
        "height": "50px",
        "marginBottom": "10px"
      }
    },
    buttonContainerStyle : {},
   hyperLinks : [{
     "label": "Forgot password?",
     "href": "#",
     "target": "_blank",
     "disabled": false,
     "underline": true,

     "hyperLinkStyle": {
       "margin": "0px 10px"
     }
   }, {
     "label": "Don't have an account? Sign up!",
     "href": "#",
     "target": "_blank",
     "disabled": false,
     "underline": true,
     "hyperLinkStyle": {}
   }],
    hyperLinksContainerStyle : {
      "width": "100%",
      "display": "flex"
    }
  },
};


export const SignUp: StoryObj<typeof Form> = {
  args: {
    title: "Create Account",
    width : "400px",
    primaryButton: {
    label :"Sign Up",},
    fields: [
      {
        name: "firstName",
        textInputlabel: "First Name",
        grid: {xs:12, sm: 6},
        inputStyle : {
          width : "200px",
        }
      },
      {
        name: "lastName",
        textInputlabel: "Last Name",
        grid: {xs:12, sm: 6},
         inputStyle : {
          width : "200px",
        }
      },
      {
        name: "email",
        textInputlabel: "Email",
        type: "email",
        grid:  {xs :12},
      },
      {
        name: "password",
        textInputlabel: "Password",
        type: "password",
        grid:  {xs :12},
      },
    ],

    hyperLinks : [
      {
        label : "Already have an account? Sign in!",
        href : "#",
        target : "_blank",
        disabled : false,
        underline : true,
        hyperLinkStyle : {},
      }
    ],
    hyperLinksContainerStyle : {}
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
      { name: "employeeId", label: "Employee ID",type:"text", grid : {xs: 12}, inputStyle : {} },
      { 
        name: "department", 
        label : "Department",
        type:"select", 
        options : [
          {label :"HR", value :"hr"},
           {label :"Sales", value : "sales"}, 
           {label :"Software Development", value : "development"}
          ], 
        grid : {xs: 12}, inputStyle : {} 
      },
      { name: "designation", label: "Designation",type:"text", grid : {xs: 12}, inputStyle : {} },

      { name: "firstName", label: "First Name",type:"text", grid : {md: 12}, inputStyle : {}},
      { name: "lastName", label: "Last Name",type:"text", grid : {md: 12}, inputStyle : {}},

      { name: "email", label: "Email", type: "email", grid : {md: 12}, inputStyle : {}},
      { name: "phone", label: "Phone Number",type:"number", grid : {md: 12}, inputStyle : {}},

      { name: "location", label: "Location",type:"text", grid:  {xs: 12}, inputStyle : {} },
    ],

    primaryButton: {
      label: "Update Employee",
      fullWidth: true,
      buttonStyle : {},
      onClick : ()=> {}
    },
    containerStyle : {}  
  },
};
