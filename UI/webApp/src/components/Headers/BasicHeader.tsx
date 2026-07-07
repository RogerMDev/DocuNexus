import Logo from "../../assets/logo.png";
import './BasicHeader.css';

const BasicHeader = () => {
    return (
    <header className="header-container">

      <div className="header-content">

        <a href="/" className="logo-group">

          <img src={Logo} alt="DocuNexus Logo" className="logo-img" />
          <span className="logo-text">DocuNexus</span>

        </a>

      </div>

    </header>

  );
};

export default BasicHeader;