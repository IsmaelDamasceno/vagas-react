import { useState } from "react";
import { useNavigate } from "react-router";

export default function Login() {

    const [ email, setEmail ] = useState("");
    const [ password, setPassword ] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setEmail("");
        setPassword("");

        console.log(email);
        console.log(password);
        navigate("/home");
    };

    return (
        <form onSubmit={handleSubmit} className="login">
            <h3 className="login__title">Bem Vindo de Volta!</h3>
            <label htmlFor="email">Email</label>
            <input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="email" />
            <label htmlFor="email">Senha</label>
            <input required type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="senha" />
            <button type="submit" className="btn">Entrar</button>
        </form>
    );
}
