
export const vagaCards = [
    {
        id: 1,
        empresa: 'Tech solutions',
        cargo: 'Front-End Enginner',
        salario: 'R$ 5.000,00',
        modelo: 'Remoto',
        area: 'Engenharia',
        publicada: '2h',
    },
    {
        id: 2,
        empresa: 'Tech solutions',
        cargo: 'Front-End Enginner',
        salario: 'R$ 10,00',
        modelo: 'Presencial',
        area: 'Engenharia',
        publicada: '2h',
    },
    {
        id: 3,
        empresa: 'Tech solutions',
        cargo: 'Front-End Enginner',
        salario: 'R$ 2.000,00',
        modelo: 'Remoto',
        area: 'Engenharia',
        publicada: '2h',
    },
];

export type VagaCard = typeof vagaCards[number];
