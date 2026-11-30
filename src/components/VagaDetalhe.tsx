import { useParams } from "react-router";
import { vagaCards } from "../data/vagas";


export default function VagaDetalhe() {

    const { id } = useParams();
    const vaga = vagaCards.find(v => v.id.toString() === id);

    if (!vaga) {
        return (
            <div>
                <h1>Vaga com o ID {id} não encontrada.</h1>
            </div>
        );
    }

    return (
        <div>
            <h1>Detalhes da Vaga</h1>
            <p>Informações sobre a vaga </p>

            <h4>Cargo:</h4>
            <p>{vaga.cargo}</p>
            <h4>Salário:</h4>
            <p>{vaga.salario}</p>
            <h4>Modelo:</h4>
            <p>{vaga.modelo}</p>
            <h4>Área:</h4>
            <p>{vaga.area}</p>
            <h4>Publicada há:</h4>
            <p>{vaga.publicada}</p>
        </div>
    );
}
