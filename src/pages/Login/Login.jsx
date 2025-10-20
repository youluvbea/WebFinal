import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import UsuarioService from "../../services/UsuarioService";
import './Login.css';

function Login() {
  const [isActive, setIsActive] = useState(false);
  const navigate = useNavigate();

  const goto = () => {
    navigate("/home");
  }

  const backto = () => {
    navigate("/");
  }

  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState();

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setFormData(formData => ({ ...formData, [name]: value }))
  }


  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    UsuarioService.signin(formData.email, formData.password).then(
      () => {
        const userJson = localStorage.getItem("user");
        const user = JSON.parse(userJson || '{}');
        if (user.statusUsuario == 'ATIVO') {
          navigate("/home");
        } else if (user.statusUsuario == 'TROCAR_SENHA') {
          navigate(`/newpass/` + user.id);
          //window.location.reload(); ordnael@email.com.br
        }

      },
      (error) => {
        const respMessage =
          (error.response &&
            error.response.data &&
            error.response.data.message) ||
          error.message ||
          error.toString();

        setMessage(respMessage);
      }

    );
  };

  return (
    <div className="Login">
      <div className={`container ${isActive ? 'active' : ''}`} id="container">
        <div className="form-container sign-up">
          <form>
            <h1>Crie sua Conta</h1>
            <div className="social-icons">
              <a href="#" className="icon">G</a>
              <a href="#" className="icon">F</a>
              <a href="#" className="icon">Git</a>
              <a href="#" className="icon">In</a>
            </div>
            <span>ou use seu e-mail para se registrar</span>
            <input type="text" placeholder="Nome" />
            <input type="email" placeholder="Email" />
            <input type="password" placeholder="Senha" />
            <Link className="button">Registrar</Link>
          </form>
        </div>

        <div className="form-container sign-in">
          <form onSubmit={handleSubmit}>
            <h1>Entre</h1>
            <div className="social-icons">
              <a href="#" className="icon">G</a>
              <a href="#" className="icon">F</a>
              <a href="#" className="icon">Git</a>
              <a href="#" className="icon">In</a>
            </div>
            <span>ou use seu e-mail e senha</span>
            <input type="email"
              name="email"
              value={formData.email || ""}
              onChange={handleChange}
              placeholder="Email" />

            <input type="password"
              name="password"
              value={formData.password || ""}
              onChange={handleChange}
              placeholder="Senha" />

            <a href="#">Esqueceu sua senha?</a>
            <button className='button' >Entrar</button>
          </form>
        </div>

        <div className="toggle-container">
          <div className="toggle">
            <div className="toggle-panel toggle-left">
              <h1>Bem vindo de volta!</h1>
              <p>Insira seus dados pessoais para usar todos os recursos do site</p>
              <button className="hidden button" onClick={() => setIsActive(false)}>Entrar</button>
            </div>
            <div className="toggle-panel toggle-right">
              <h1>Olá, Amigo!</h1>
              <p>Registre seus dados pessoais para usar todos os recursos do site</p>
              <button className="hidden button" onClick={() => setIsActive(true)}>Registrar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;