import type { ReactNode } from "react";

interface Props {
    title: string;
    subtitle: string;
    children: ReactNode;
}

export default function Hero({ title, subtitle, children }: Props) {
    return (
        <section className="hero">
            <h2>{title}</h2>
            <p>{subtitle}</p>
            {children}
           
        </section>
    );
}
