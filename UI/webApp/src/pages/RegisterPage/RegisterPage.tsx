import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import type { ChangeEvent, SyntheticEvent } from "react";
import BasicHeader from "../../components/Headers/BasicHeader";
import LandingButton from "../../components/Buttons/LandingButton/LandingButton";
import Logo from "../../assets/logo.png";
import type { IRegister } from "../../types/Register/IRegister";
import "./RegisterPage.css";

const EyeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
    <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
    <line x1="2" y1="2" x2="22" y2="22" />
  </svg>
);

const getErrorMessage = (errorDetail: unknown) => {
  if (typeof errorDetail === "string") {
    return errorDetail;
  }

  if (Array.isArray(errorDetail) && errorDetail.length > 0) {
    const firstError = errorDetail[0];
    if (firstError && typeof firstError === "object" && "msg" in firstError) {
      return `Error de validacion: ${String(firstError.msg)}`;
    }
  }

  return "Ha ocurrido un error inesperado al validar los datos.";
};

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<IRegister>({
    nombre: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await axios.post("http://localhost:8000/usuarios", formData);

      if (response.status === 201 || response.status === 200) {
        navigate("/login", {
          state: {
            message: "Cuenta creada correctamente. Ya puedes iniciar sesion con tu email o usuario.",
          },
        });
      }
    } catch (err: any) {
      if (err.response && err.response.data && err.response.data.detail) {
        setError(getErrorMessage(err.response.data.detail));
      } else {
        setError("Error de conexion. Asegurate de que el servidor esta encendido.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="register-page-wrapper">
      <BasicHeader />
      <main className="register-page-container">
        <div className="register-box">
          <div className="register-box-header">
            <img src={Logo} alt="DocuNexus Logo" className="register-box-logo" />
            <h1 className="register-box-title gradient-text">Crea Tu Cuenta</h1>
            <p className="register-box-subtext">Join DocuNexus and centralize your knowledge</p>
          </div>

          <form className="register-form" onSubmit={handleSubmit}>
            {error && (
              <div
                className="error-message"
                style={{
                  color: "#ff4d4f",
                  marginBottom: "1rem",
                  textAlign: "center",
                  fontSize: "0.9rem",
                }}
              >
                {error}
              </div>
            )}

            <div className="input-group">
              <label htmlFor="nombre">Nombre de usuario</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                placeholder="Tu nombre de usuario"
              />
            </div>

            <div className="input-group">
              <label htmlFor="email">Correo electronico</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Tu correo electronico"
              />
            </div>

            <div className="input-group">
              <label htmlFor="password">Contrasena</label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="Tu contrasena"
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={togglePasswordVisibility}
                  aria-label={showPassword ? "Ocultar contrasena" : "Mostrar contrasena"}
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>

            <LandingButton
              variant="primary"
              type="submit"
              className="register-btn"
              disabled={isLoading}
            >
              {isLoading ? "Registrando..." : "Registrarse"}
            </LandingButton>
          </form>

          <div className="register-box-footer">
            <p>
              Ya tienes cuenta? <Link to="/login" className="login-link">Inicia sesion</Link>
            </p>
          </div>
        </div>
        <div className="background-glow register-glow"></div>
      </main>
    </div>
  );
};

export default RegisterPage;
