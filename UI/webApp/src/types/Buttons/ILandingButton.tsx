import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface ILandingButton extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: ReactNode;
}