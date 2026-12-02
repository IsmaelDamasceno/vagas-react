import { Link, useNavigate } from "react-router";

import { type VagaCard } from '../data/vagas';

export default function Card({ id, empresa, cargo, salario, modelo, contratacao, area, publicada }: VagaCard) {

    const navigate = useNavigate();

    return (
        <div className="card" onClick={() => navigate(`/vaga/${id}`)}>
            <div className="card__avatar">
                {empresa.charAt(0).toUpperCase()}
            </div>
            <div className="card__text">
                <p>{empresa}</p>
                <h3 className="card__title">{cargo}</h3>
                <div className="badge-list">
                    <span className="badge-list__badge">{area}</span>
                    <span className="badge-list__badge">{salario}</span>
                    <span className="badge-list__badge">{modelo}</span>
                    <span className="badge-list__badge">{contratacao}</span>
                </div>
            </div>
            <div className="card__actions">
                <span>{publicada}</span>
                <Link to={`/vagas/${id}`}>candidatar-se</Link>
            </div>  
        </div>
    );
}
