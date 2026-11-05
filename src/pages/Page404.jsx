
import { Link } from 'react-router';
import teapot from '../assets/teapot.svg';

export default function Page404() {
    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            height: '100%'
        }}>
            <h1>418</h1>
            <p>teapot</p>
            <img src={teapot} alt="teapot" style={{
                width: '8rem',
                height: '8rem',
                padding: '1rem'
            }} />
            <Link to="/home">Voltar</Link>
        </div>
    );
}
