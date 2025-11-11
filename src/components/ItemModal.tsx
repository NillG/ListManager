import { Button, Flex, Modal, TextInput } from '@mantine/core'
import { useEffect, useState } from 'react';
import type { Item } from '../types/item';

interface ItemModalProps {
    opened: boolean;
    onClose: () => void;
    editingItem: Item | null;
    onSubmit: (title: string, subtitle: string) => void;
}

const ItemModal = ({ opened, onClose, editingItem, onSubmit }: ItemModalProps) => {


    const [data, setData] = useState({
        title: editingItem?.title || '',
        subtitle: editingItem?.subtitle || ''
    })

    const handleChange = (field: 'title' | 'subtitle', value: string) => {
        data[field] = value;
        setData({ ...data });
    }

    const handleSubmit = () => {
        if (data.title && data.subtitle) onSubmit(data.title, data.subtitle);
    }
    const handleClose = () => {
        setData({
            title: '', subtitle: ''
        });
        onClose()
    }

    useEffect(() => {
        if (editingItem && editingItem.id) setData({
            title: editingItem.title,
            subtitle: editingItem.subtitle,
        })
    }, [editingItem])

    return (
        <Modal opened={opened} onClose={handleClose} title="New Task Data">
            <Flex direction={'column'} gap={'1rem'}>
                <TextInput
                    label="Title"
                    placeholder="task title"
                    maxLength={30}
                    value={data.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                />
                <TextInput
                    label="subtitle"
                    placeholder="task detail"
                    maxLength={100}
                    value={data.subtitle}
                    onChange={(e) => handleChange('subtitle', e.target.value)}
                />
                <Button onClick={handleSubmit}>{editingItem && editingItem.id ? 'update' : 'Add'}</Button>
            </Flex>
        </Modal>
    )
}

export default ItemModal
