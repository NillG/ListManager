import { Flex, Text, useMantineTheme } from "@mantine/core";
import type { Item } from "../types/item";
import { Edit2, Trash } from "iconsax-reactjs";

interface Props {
    item: Item;
    onEdit: (item: Item) => void;
    onDelete: (id: string) => void;
}

export default function ItemCard({ item, onEdit, onDelete }: Props) {
    const theme = useMantineTheme();
    return (
        <Flex direction={'row'} justify={"space-between"} align={"center"}
            p={'0.5rem'} bd={`solid 1px ${theme.colors.pink[2]}`} bdrs={'0.5rem'}>

            <Flex direction={"column"} gap={'0.5rem'}>
                <Flex gap={'0.5rem'} align={"center"}>
                    <Text size="1rem" c={theme.colors.gray[7]} fw={700}>{item.title} </Text>
                    <Text size="0.7rem" c={theme.colors.gray[4]} fw={700}>({new Date(item.date).toLocaleDateString("en-US")}) </Text>
                </Flex>
                <Text size="0.75rem" c={theme.colors.gray[5]} >{item.subtitle}</Text>
            </Flex>

            <Flex direction="row" gap={'0.5rem'}>
                <Edit2
                    size="1rem"
                    color={theme.colors.yellow[7]}
                    cursor={'pointer'}
                    onClick={() => onEdit(item)}
                />
                <Trash
                    size="1rem"
                    color={theme.colors.red[5]}
                    cursor={'pointer'}
                    onClick={() => onDelete(item.id)}
                />
            </Flex>

        </Flex>
    );
}
