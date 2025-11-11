import { createContext, useContext, useState, type ReactNode } from "react";
import type { Item } from "../types/item";
import { list } from "../fakeData/Items";
import { useDisclosure } from "@mantine/hooks";

// ✅ define the full shape of your context
interface ItemsContextType {
    opened: boolean;
    open: () => void;
    close: () => void;
    items: Item[];
    addItem: (title: string, subtitle: string, callback: () => void) => void;
    editingItem: Item | null;
    handleEdit: (item: Item) => void;
    updateItem: (updatedItem: Item, callback: () => void) => void;
    deleteItem: (id: string) => void;
}

// ✅ create context with a default undefined value
const ItemsContext = createContext<ItemsContextType | undefined>(undefined);

const ItemsProvider = ({ children }: { children: ReactNode }) => {
    const [opened, { open, close }] = useDisclosure(false);
    const [items, setItems] = useState<Item[]>(list);
    const [editingItem, setEditingItem] = useState<Item | null>(null);

    // ✅ ensure IDs are strings (matches type)
    const addItem = (title: string, subtitle: string, callback: () => void) => {
        const newItem: Item = {
            date: String(Date.now()),
            id: String(Date.now() + Math.random()),
            title,
            subtitle,
        };
        setItems((prev) => [...prev, newItem]);
        callback();
    };

    const handleEdit = (item: Item) => {
        setEditingItem(item);
        open();
    };

    const updateItem = (updatedItem: Item, callback: () => void) => {
        setItems((prev) =>
            prev.map((i) => (i.id === updatedItem.id ? updatedItem : i))
        );
        callback();
        setEditingItem(null);
    };

    const deleteItem = (id: string) => {
        setItems((prev) => prev.filter((i) => i.id !== id));
    };

    return (
        <ItemsContext.Provider
            value={{
                opened,
                open,
                close,
                items,
                addItem,
                editingItem,
                handleEdit,
                updateItem,
                deleteItem,
            }}
        >
            {children}
        </ItemsContext.Provider>
    );
};

// ✅ safe custom hook with type checking
export const useItemsManager = (): ItemsContextType => {
    const context = useContext(ItemsContext);
    if (!context) {
        throw new Error("useItemsManager must be used within an ItemsProvider");
    }
    return context;
};

export default ItemsProvider;
