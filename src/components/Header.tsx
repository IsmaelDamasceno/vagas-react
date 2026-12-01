import type { ReactNode } from "react";
import { useNavigate } from "react-router";

interface Props {
    children?: ReactNode;
}

export default function Header({ children }: Props) {

    const navigate = useNavigate();

    return (
        <header onClick={() => navigate('/home')}>
            <h1>OpenBoard</h1>
            {children}
        </header>
    );
}
