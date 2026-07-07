import type { ILandingButton } from "../../../types/Buttons/ILandingButton";
import './LandingButton.css';

const LandingButton = ({ variant = 'primary', children, className = '', ...props }: ILandingButton) => {
  return (
    <button className={`custom-btn btn-${variant} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default LandingButton;