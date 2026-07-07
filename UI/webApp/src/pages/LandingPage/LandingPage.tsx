import { useNavigate } from "react-router-dom";
import BasicHeader from "../../components/Headers/BasicHeader";
import LandingButton from "../../components/Buttons/LandingButton/LandingButton";
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();
  
  return (
    <div className="page-wrapper">
        
      <BasicHeader />
      
      <main className="hero-container">

        <div className="hero-content">

          <h1 className="hero-title">
            <span className="title-main">DocuNexus</span>
            <span className="title-sub gradient-text">For Developers, By Developers</span>
          </h1>
          
          <p className="hero-description">
            The central hub for your technical growth. 
            Access unified documentation, cheat sheets, and 
            AI-powered coding assistance without breaking your flow.
          </p>

          <div className="hero-actions">
            <LandingButton variant="secondary" onClick={() => navigate('/login')}>
              Inicia Sesión
            </LandingButton>
            
            <LandingButton variant="primary" onClick={() => navigate('/register')}>
              Regístrate
            </LandingButton>
          </div>

        </div>

        <div className="background-glow"></div>

      </main>

    </div>
  );
};

export default LandingPage;