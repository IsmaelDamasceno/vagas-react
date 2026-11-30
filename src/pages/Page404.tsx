
import { Link } from 'react-router';
import teapot from '../assets/teapot.svg';

export default function Page404() {
    return (
        <div className='not-found'>
            <h1 className='not-found__title'>404</h1>
            <h2 className='not-found__subtitle'>Página Não Encontrada</h2>
            <img src={teapot} alt="teapot" style={{
                width: '8rem',
                height: '8rem',
                padding: '1rem'
            }} />
            <Link className='btn' to="/home">Voltar</Link>
        </div>
    );
}
