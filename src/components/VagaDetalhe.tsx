import { useParams } from "react-router";
import { vagaCards } from "../data/vagas";
import Header from "./Header";
import Footer from "./Footer";
import { JobFieldCard } from "./JobFieldCard";

import clock from '../assets/clock.svg';
import file from '../assets/file.svg';
import layers from '../assets/layers.svg';
import briefcase from '../assets/briefcase.svg';
import money from '../assets/money.svg';
import mapPin from '../assets/map-pin.svg';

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

    const candidatar = () => {
        alert("Candidatado com sucesso!");
    };

    return (
        <div className="vaga-det">
            <Header />
            <div className="vaga-det__content">
                <h1>{vaga.empresa} - {vaga.cargo}</h1>
                <h2>Detalhes da vaga</h2>

                <p>{vaga.descricao}</p>

                <div className="vaga-det__blocks">
                    <JobFieldCard
                        title="Cargo"
                        icon={briefcase}
                        value={vaga.cargo}
                    />

                    <JobFieldCard
                        title="Salário"
                        icon={money}
                        value={vaga.salario}
                    />

                    <JobFieldCard
                        title="Modelo"
                        icon={mapPin}
                        value={vaga.modelo}
                    />

                    <JobFieldCard
                        title="Área"
                        icon={layers}
                        value={vaga.area}
                    />

                    <JobFieldCard
                        title="Contratação"
                        icon={file}
                        value={vaga.contratacao}
                    />

                    <JobFieldCard
                        title="Publicada há"
                        icon={clock}
                        value={vaga.publicada}
                    />
                </div>

                <button className="btn" onClick={candidatar}>Candidatar-se</button>
            </div >
            <Footer />
        </div >
    );
}
