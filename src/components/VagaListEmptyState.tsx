
import emptyFile from '../assets/file.svg';

interface Props {
    onClick: () => void;
}

export const VagaListEmptyState = ({ onClick }: Props) => {
    return (
        <div className="empty-state">
            <img className='empty-state__icon' src={emptyFile} alt="" />
            <h2>Nenhuma vaga encontrada para os filtros atuais.</h2>
            <button className='btn' onClick={onClick}>Limpar</button>
        </div>
    );
};
