import Header from "../../Organisms/Header/Header";
import logo from "/techneutron_logo.png";

const DashboardHeader = () => {
  return (
    <Header
      headerStyle = {{
      backgroundColor : "#318CE7"
      }
    }
    logo ={ {
      src : logo,
      alt : "Logo images"
    }}
    languageSwitcher = { {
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
    }}
    workTimer= {true}
    userMenu ={ {
      menu:["Profile", "Account", "Logout"],
      userNameStyle:{
        backgroundColor : "white",
      }
    }}
      
    />
  );
};

export default DashboardHeader;
