import { Card, CloseIcon, Flex, Text, useMantineTheme } from "@mantine/core";
import ItemCard from "./ItemCard";
import { useItemsManager } from "../contexts/ItemsProvider";
import type { Item } from "../types/item";


export default function ItemList() {
    const { items, handleEdit, deleteItem } = useItemsManager();
    const theme = useMantineTheme();

    if (!items || (items && items.length === 0)) {
        return <Card p={'0.5rem'}>
            <Flex direction={'row'} align={"center"} gap={'0.5rem'}>
                <CloseIcon size="1rem" color={theme.colors.pink[7]} /> <Text c={theme.colors.pink[7]}>No Items found</Text>
            </Flex>
        </Card>;
    }

    return (
        <Flex direction={"column"} gap={'0.5rem'}>
            {items.map((item: Item) => (
                <ItemCard
                    key={item.id}
                    item={item}
                    onEdit={handleEdit}
                    onDelete={deleteItem}
                />
            ))}
        </Flex>
    );
}
