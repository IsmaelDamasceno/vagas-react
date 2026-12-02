import { useState } from "react";

export default function News() {

    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    function handleSubmitClick(e: React.MouseEvent<HTMLButtonElement, MouseEvent>) {
        e.preventDefault();

        if (!email.includes('@')) {
            setError('Por favor, insira um email válido.');
            setSuccess('');
            return;
        }

        setError('');
        setSuccess('Obigado por assinar nossa newsletter!');
        setEmail('');
        return;
    }

    return (
        <form>
            <input required className="form__input" type="email" name="email" id="email" placeholder="seu@email.com" value={email} onChange={e => setEmail(e.target.value)} />
            <button className="btn" type="submit" onClick={handleSubmitClick}>Assinar</button>

            {error && (<p style={{ color: 'red' }}>{error}</p>)}
            {success && (<p style={{ color: 'green' }}>{success}</p>)}
        </form>
    );
}
