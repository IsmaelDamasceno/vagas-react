import type { SetStateAction } from "react";

export type FilterItem = {
    label: string;
    value: string;
}

interface Props {
    title: string;
    items: FilterItem[];

    value: FilterItem[];
    setValue: (val: SetStateAction<FilterItem[]>) => void;
}

export const VagaFilter = ({ title, items, value, setValue }: Props) => {
    return (
        <div className="conteudo__filter">
            <p>{title}</p>

            {items.map(i => {

                const listHasItem = value.some(v => v.value === i.value)

                return (
                    <label htmlFor={i.value} key={i.value}>
                        <input
                            checked={listHasItem}
                            onChange={e => {
                                if (e.target.checked && !listHasItem) {
                                    setValue(prev => [...prev, i]);
                                }
                                else if (!e.target.checked && listHasItem) {
                                    setValue(prev => prev.filter(item => item.value !== i.value));
                                }
                            }}
                            className="filtro" type="checkbox" name={i.value} id={i.value}
                        />{i.label}
                    </label>
                )
            })}
        </div>
    );
};
