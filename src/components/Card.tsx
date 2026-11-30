import { Link } from "react-router";

export default function Card({ id, empresa, cargo, salario, modelo, publicada }) {
    return (
        <div className="card">
            <div className="card__avatar">
                {empresa.at(0).toUpperCase()}
            </div>
            <div className="card__text">
                <p>{empresa}</p>
                <h3 className="card__title">{cargo}</h3>
                <span className="card__badge">{salario}</span>
                <span className="card__badge">{modelo}</span>
            </div>
            <div className="card__actions">
                <span>{publicada}</span>
                <Link to={`/vagas/${id}`}>candidatar-se</Link>
            </div>
        </div>
    );
}
