import type { LanguageSwitcherProps } from "../../Molecules/LanguageSwitcher/LanguageSwitcher";
import type { UserMenuProps } from "../../Molecules/UserMenu/UserMenu";
import type {ButtonProps} from "../../Atoms/Button/Button";

export interface HeaderAction {
  type: "timer" | "buttons" | "avatar" | "custom";
  component?: React.ReactNode;
}

export interface LogoProps{
  src : string;
  alt : string;
  logoStyle? : React.CSSProperties;
}

export interface NavLinksProps {
  label : string;
  href : string;
}

export interface HeaderProps {
  headerStyle? :  React.CSSProperties;
  logo?: LogoProps;
  languageSwitcher? : LanguageSwitcherProps;
  navLinks? : NavLinksProps[];
  navLinkStyle? :  React.CSSProperties;
  navContainerStyle? :  React.CSSProperties;
  workTimer? :boolean;
  userMenu? : UserMenuProps;
  buttons? : ButtonProps[];
  buttonContainerStyle? :  React.CSSProperties;
}
