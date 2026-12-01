import { useNavigate } from "react-router";

export default function Header() {

    const navigate = useNavigate();

    return (
        <header onClick={() => navigate('/home')}>
            <h1>OpenBoard</h1>
        </header>
    );
}
