import Card from "./Card";
import { vagaCards } from '../data/vagas';

export default function Vagas() {
    return (
        <>
            <main>
                <div className="conteudo__header">
                    <h2>Últimas vagas</h2>
                    <span>7 vagas - atualizado agora</span>
                </div>

                {vagaCards.map((v) => (<Card {...v} key={v.id} />))}
            </main>

            <aside>
                <div className="conteudo__header">
                    <h3>Filtros</h3>
                    <a id="btn-limpar" href="">limpar</a>
                </div>

                <div className="alert">
                    Filtros limpos!
                </div>

                <div className="conteudo__filter">
                    <p>Tipo de contratação</p>

                    <label htmlFor="ck-efetivo">
                        <input className="filtro" type="checkbox" name="ck-efetivo" id="ck-efetivo" /> Efetivo
                    </label>
                    <label htmlFor="ck-estagio">
                        <input className="filtro" type="checkbox" name="ck-estagio" id="ck-estagio" /> Estágio
                    </label>
                </div>
                <div className="conteudo__filter">
                    <p>Modelo</p>

                    <label htmlFor="ck-presencial">
                        <input className="filtro" type="checkbox" name="ck-presencial" id="ck-presencial" /> Presencial
                    </label>
                    <label htmlFor="ck-remoto">
                        <input className="filtro" type="checkbox" name="ck-remoto" id="ck-remoto" /> Remoto
                    </label>
                    <label htmlFor="ck-hibrido">
                        <input className="filtro" type="checkbox" name="ck-hibrido" id="ck-hibrido" /> Híbrido
                    </label>
                </div>
                <div className="conteudo__filter">
                    <p>Área</p>

                    <label htmlFor="ck-tecnologia">
                        <input className="filtro" type="checkbox" name="ck-tecnologia" id="ck-tecnologia" /> Tecnologia
                    </label>
                    <label htmlFor="ck-engenharia">
                        <input className="filtro" type="checkbox" name="ck-engenharia" id="ck-engenharia" /> Engenharia
                    </label>
                    <label htmlFor="ck-marketing">
                        <input className="filtro" type="checkbox" name="ck-marketing" id="ck-marketing" /> Marketing
                    </label>
                    <label htmlFor="ck-financas">
                        <input className="filtro" type="checkbox" name="ck-financas" id="ck-financas" /> Finanças
                    </label>
                    <label htmlFor="ck-jogos">
                        <input className="filtro" type="checkbox" name="ck-jogos" id="ck-jogos" /> Desenvolvimento de Jogos
                    </label>
                    <label htmlFor="ck-administracao">
                        <input className="filtro" type="checkbox" name="ck-administracao" id="ck-administracao" /> Administração
                    </label>
                    <label htmlFor="ck-dados">
                        <input className="filtro" type="checkbox" name="ck-dados" id="ck-dados" /> Dados
                    </label>
                    <label htmlFor="ck-comunicacao">
                        <input className="filtro" type="checkbox" name="ck-comunicacao" id="ck-comunicacao" /> Comunicação
                    </label>
                    <label htmlFor="ck-rh">
                        <input className="filtro" type="checkbox" name="ck-rh" id="ck-rh" /> Recursos Humanos
                    </label>
                    <label htmlFor="ck-infraestrutura">
                        <input className="filtro" type="checkbox" name="ck-infraestrutura" id="ck-infraestrutura" /> Infraestrutura
                    </label>
                    <label htmlFor="ck-logistica">
                        <input className="filtro" type="checkbox" name="ck-logistica" id="ck-logistica" /> Logística
                    </label>
                    <label htmlFor="ck-produto">
                        <input className="filtro" type="checkbox" name="ck-produto" id="ck-produto" /> Produto
                    </label>
                    <label htmlFor="ck-design">
                        <input className="filtro" type="checkbox" name="ck-design" id="ck-design" /> Design
                    </label>
                </div>
            </aside>
        </>
    );
}
