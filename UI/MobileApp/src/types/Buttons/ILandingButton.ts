import { ReactNode } from "react";
import { TouchableOpacityProps } from "react-native";

export interface ILandingButton extends TouchableOpacityProps {
  variant?: 'primary' | 'secondary';
  children: ReactNode;
}