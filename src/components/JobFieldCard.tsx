
interface Props {
    title: string;
    icon: string;
    value: string;
}

export const JobFieldCard = ({ icon, title, value }: Props) => {
    return (
        <div
            style={{
                border: '1px solid #e5e5e3',
                borderRadius: '1rem',
                display: 'flex',
                padding: '0.5rem'
            }}
        >
            <img style={{ width: '5rem', height: 'auto', padding: '1.25rem', aspectRatio: 'square' }} src={icon} />
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                    justifyContent: 'center'
                }}
            >
                <p style={{ fontSize: '1.25rem' }}>{title}</p>
                <p style={{ fontSize: '1rem' }}>{value}</p>
            </div>
        </div>
    );
};
