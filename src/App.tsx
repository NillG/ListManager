import ItemList from "./components/ItemList";
import { Button, Flex, Text, useMantineTheme } from "@mantine/core";
import ItemModal from "./components/ItemModal";
import { useItemsManager } from "./contexts/ItemsProvider";
function App() {

  const theme = useMantineTheme();
  const { opened, open, close, addItem, editingItem, updateItem } = useItemsManager();

  const onAddItem = (title: string, subtitle: string) => {
    addItem(title, subtitle, () => { close() });
  }

  const onUpdateItem = (title: string, subtitle: string) => {
    if (!editingItem) return; // ✅ safety check
    updateItem({ ...editingItem, title, subtitle }, () => { close() });
  };


  return (
    <Flex direction={"column"} p={'2rem'} gap={'1rem'} align={"center"}>
      <Text size="xl" fw={700} c={theme.colors.pink[8]}>
        List Management
      </Text>

      <Button onClick={open}>
        Add New Item
      </Button>

      <ItemList />
      <ItemModal opened={opened} onClose={close} editingItem={editingItem} onSubmit={(editingItem && editingItem?.id) ? onUpdateItem : onAddItem} />
    </Flex>
  );
}

export default App;
