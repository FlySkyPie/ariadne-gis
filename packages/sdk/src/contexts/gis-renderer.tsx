import { createContext, useContext, useEffect, useMemo, useState, } from "react";
import tunnel from 'tunnel-rat'
import { nanoid } from 'nanoid';

type BasicProps = {
    children: React.ReactNode;
};

interface GISItem {
    id: string;
    t: {
        In: ({ children }: BasicProps) => null;
        Out: () => React.JSX.Element;
    };
};

interface GISContext {
    items: GISItem[];
    setItems: React.Dispatch<React.SetStateAction<GISItem[]>>;
}

const GISContext = createContext<GISContext>({ items: [], setItems: () => { } });

export const GISProvider: React.FC<BasicProps> = ({ children }) => {
    const [items, setItems] = useState<GISItem[]>([]);

    const value = useMemo(() => ({ items, setItems }), [items]);

    return (
        <GISContext.Provider value={value}>
            {children}
        </GISContext.Provider>
    );
};

export const GISRenderer: React.FC = () => {
    const { items } = useContext(GISContext);

    return items.map(({ t, id }) =>
        <t.Out key={id} />);
};

export const MapIn: React.FC<BasicProps> = ({ children }) => {
    const [id] = useState(() => nanoid());
    const { items, setItems } = useContext(GISContext);

    useEffect(() => {
        setItems(prev => [...prev, {
            id,
            t: tunnel(),
        }])
        return () => {
            setItems(prev => prev.filter(item => item.id !== id));
        };
    }, [id, setItems]);

    const target = useMemo(() => items.find(item => item.id === id), [items, id]);

    if (!target) {
        return null;
    }

    return (
        <target.t.In>
            {children}
        </target.t.In>
    );
};
