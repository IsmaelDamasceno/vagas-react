import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const PublicarVaga = () => {

    const [company, setCompany] = useState("");
    const [role, setRole] = useState("");
    const [pay, setPay] = useState("");
    const [model, setModel] = useState("");
    const [description, setDescription] = useState("");
    const [area, setArea] = useState("");
    const [hireType, setHireType] = useState('');

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setCompany("");
        setRole("");
        setPay("");
        setModel("");
        setArea("");
        setDescription("");

        alert("Vaga Cadastrada Com Sucesso!");
    };

    return (
        <div style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: 'column',
        }}>
            <Header />
            <form onSubmit={handleSubmit}>
                <h3 className="form__title">Cadastrar Vaga</h3>

                <label htmlFor="company">Empresa</label>
                <input
                    id="company"
                    required
                    type="text"
                    value={company}
                    onChange={e => setCompany(e.target.value)}
                    placeholder="Nome da empresa"
                />

                <label htmlFor="role">Cargo</label>
                <input
                    id="role"
                    required
                    type="text"
                    value={role}
                    onChange={e => setRole(e.target.value)}
                    placeholder="Ex: Desenvolvedor Front-End"
                />

                <label htmlFor="pay">Salário</label>
                <input
                    id="pay"
                    required
                    type="text"
                    value={pay}
                    onChange={e => setPay(e.target.value)}
                    placeholder="Ex: R$ 5.000,00"
                />

                <label htmlFor="model">Modelo de trabalho</label>
                <select
                    id="model"
                    required
                    value={model}
                    onChange={e => setModel(e.target.value)}
                >
                    <option value="" disabled>Selecione o modelo</option>
                    <option value="Remoto">Remoto</option>
                    <option value="Presencial">Presencial</option>
                    <option value="Híbrido">Híbrido</option>
                </select>

                <label htmlFor="area">Área</label>
                <input
                    id="area"
                    required
                    type="text"
                    value={area}
                    onChange={e => setArea(e.target.value)}
                    placeholder="Ex: Marketing"
                />

                <label htmlFor="hireType">Tipo da contratação</label>
                <select
                    id="hireType"
                    required
                    value={hireType}
                    onChange={e => setHireType(e.target.value)}
                >
                    <option value="" disabled>Selecione o tipo da contratação</option>
                    <option value="Efetivo">Efetivo</option>
                    <option value="Estágio">Estágio</option>
                </select>

                <label htmlFor="description">Descrição</label>
                <textarea
                    id="description"
                    required
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    placeholder="Descreva as responsabilidades e requisitos da vaga..."
                    rows={3}
                />

                <button type="submit" className="btn">
                    Cadastrar vaga
                </button>

            </form>
            <Footer />
        </div>
    );
};
