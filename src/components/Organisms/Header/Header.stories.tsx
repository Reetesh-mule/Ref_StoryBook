import type { Meta, StoryObj } from "@storybook/react";
import Header from "./Header";
import logo from "/techneutron_logo.png";

const meta: Meta<typeof Header> = {
  title: "Organisms/Header",
  component: Header,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof Header>;

export const Default: Story = {
  args: {
    headerStyle : {
      backgroundColor : "#318CE7"
    },
    logo : {
      src : logo,
      alt : "Logo images"
    },
    languageSwitcher : {
      current: "EN", 
      options: [
        {shortLanguageName :"EN", fullLanguageName :"English"}, 
       {shortLanguageName: "FR", fullLanguageName : "France"},
        {shortLanguageName :"Ru", fullLanguageName : "Rusian"}
      ],
      languageNameStyle:{
        color :"white",
      },
      globeIconStyle:{
        color : "white"
      }
    },
    workTimer: true,
    userMenu : {
      menu:["Profile", "Account", "Logout"],
      userNameStyle:{
        backgroundColor : "white",
      }
    }
  },
};


export const WithLoginButton: Story = {
  args: {
    headerStyle : {
      backgroundColor : "#318CE7"
    },
    logo : {
      src : logo,
      alt : "Logo images"
    },
    navLinks : [
      {label:"Home",href: "#"},
      {label:"About",href: "#"},
      {label:"Contact",href: "#"},
    ],
    navLinkStyle : { 
      color : "white",
      margin : "0px 10px",
      fontWeight : 600
    },
    navContainerStyle : { 
      width : "400px",
      display : "flex",
      justifyContent : "center",
      alignItems : "center"
    },
    buttons : [
      {label: "Login", buttonStyle : {}}
    ],
    buttonContainerStyle : {
      color : "black",
      backgroundColor : "#f0f0f0",
      textTransform : "none"
    }
  },
};

export const HomeHeader : Story ={
  args : {
    headerStyle : {
      background : "white",
      boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.05)',
    },
    logo : {
      src : logo,
      alt : "Logo images"
    },
    buttons : [
      {label : "Sign in", buttonStyle : {}},
      {label : "Sign Up", buttonStyle : {}}
    ],
    buttonContainerStyle : {
      
    }
  }
}


export const DashboardHeader: Story = {
  args: {
    logo : {
      src : logo,
      alt : "Logo images"
    },
   
  },
};


export const AdminHeader: Story = {
  args: {
    logo : {
      src : logo,
      alt : "Logo images"
    },
    
  },
};
