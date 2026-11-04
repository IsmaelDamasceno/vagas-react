
export default function Card({ empresa, cargo, salario, modelo, publicada }) {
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
                <a href="">candidatar-se</a>
            </div>
        </div>
    );
}
