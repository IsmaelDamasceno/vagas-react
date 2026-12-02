import Card from "./Card";
import { vagaCards } from '../data/vagas';
import { VagaFilter, type FilterItem } from "./VagaFilter";
import { useMemo, useState } from "react";
import { VagaListEmptyState } from "./VagaListEmptyState";

export default function Vagas() {

    const [tipoContrat, setTipoContrat] = useState<FilterItem[]>([]);
    const [modelo, setModelo] = useState<FilterItem[]>([]);
    const [area, setArea] = useState<FilterItem[]>([]);

    const finalVagaCards = useMemo(() => {
        let acc = [...vagaCards];
        if (tipoContrat.length > 0) {
            acc = acc.filter(v => tipoContrat.some(f => f.label === v.contratacao));
        }
        if (modelo.length > 0) {
            acc = acc.filter(v => modelo.some(f => f.label === v.modelo));
        }
        if (area.length > 0) {
            acc = acc.filter(v => area.some(f => f.label === v.area));
        }
        return acc;
    }, [modelo, tipoContrat, area]);

    const clearFilters = () => {
        setTipoContrat([]);
        setModelo([]);
        setArea([]);
    };

    return (
        <>
            <main>
                <div className="conteudo__header">
                    <h2>Últimas vagas</h2>
                    <span>Exibindo {finalVagaCards.length} de {vagaCards.length} vagas</span>
                </div>

                {finalVagaCards.length > 0 ? finalVagaCards.map((v) => (<Card {...v} key={v.id} />)) : <VagaListEmptyState onClick={clearFilters} />}
            </main>

            <aside>
                <div className="conteudo__header">
                    <h3>Filtros</h3>
                    <button type="button" onClick={clearFilters}>limpar</button>
                </div>

                <div className="alert">
                    Filtros limpos!
                </div>

                <VagaFilter
                    title="Tipo de contratação"
                    items={[
                        {
                            value: 'ck-efetivo',
                            label: 'Efetivo'
                        },
                        {
                            value: 'ck-estagio',
                            label: 'Estágio'
                        },
                    ]}
                    value={tipoContrat}
                    setValue={setTipoContrat}
                />

                <VagaFilter
                    title="Modelo"
                    items={[
                        {
                            value: 'ck-presencial',
                            label: 'Presencial'
                        },
                        {
                            value: 'ck-remoto',
                            label: 'Remoto'
                        },
                        {
                            value: 'ck-hibrido',
                            label: 'Híbrido'
                        },
                    ]}
                    value={modelo}
                    setValue={setModelo}
                />

                <VagaFilter
                    title="Área"
                    items={[
                        { value: 'ck-tecnologia', label: 'Tecnologia' },
                        { value: 'ck-engenharia', label: 'Engenharia' },
                        { value: 'ck-marketing', label: 'Marketing' },
                        { value: 'ck-financas', label: 'Finanças' },
                        { value: 'ck-jogos', label: 'Desenvolvimento de Jogos' },
                        { value: 'ck-administracao', label: 'Administração' },
                        { value: 'ck-dados', label: 'Dados' },
                        { value: 'ck-comunicacao', label: 'Comunicação' },
                        { value: 'ck-rh', label: 'Recursos Humanos' },
                        { value: 'ck-infraestrutura', label: 'Infraestrutura' },
                        { value: 'ck-logistica', label: 'Logística' },
                        { value: 'ck-produto', label: 'Produto' },
                        { value: 'ck-design', label: 'Design' },
                    ]}
                    value={area}
                    setValue={setArea}
                />
            </aside>
        </>
    );
}
