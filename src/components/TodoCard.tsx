import React from 'react';
import { TouchableOpacity } from 'react-native';
import { HStack, VStack, Text } from 'native-base';
import Card from './Card';
import { COLORS } from '../constants/colors';
import { Todo } from '../types';

type Props = {
  item: Todo;
  onToggle(): void;
  onEdit(): void;
  onDelete(): void;
};

export default function TodoCard({ item, onToggle, onEdit, onDelete }: Props) {
  return (
    <Card>
      <HStack alignItems="center" justifyContent="space-between" space="3">
        {/* Toggle (TouchableOpacity as requested) */}
        <TouchableOpacity onPress={onToggle} activeOpacity={0.7}>
          <Text
            style={{
              width: 24, height: 24, borderRadius: 6,
              borderColor: COLORS.primary, borderWidth: 2,
              textAlign: 'center', lineHeight: 20, color: COLORS.text,
              backgroundColor: item.completed ? COLORS.primary : 'transparent',
            }}
          >
            {item.completed ? '✓' : ''}
          </Text>
        </TouchableOpacity>

        <VStack flex={1} mx="2">
          <Text
            numberOfLines={2}
            style={{
              color: item.completed ? COLORS.muted : COLORS.text,
              textDecorationLine: item.completed ? 'line-through' : 'none',
              fontSize: 16, fontWeight: '600',
            }}
          >
            {item.title}
          </Text>
          <Text style={{ color: COLORS.muted, fontSize: 12 }}>
            {new Date(item.createdAt).toLocaleString()}
          </Text>
        </VStack>

        {/* Edit */}
        <TouchableOpacity onPress={onEdit} activeOpacity={0.7}>
          <Text style={{ color: COLORS.text, fontSize: 14, paddingHorizontal: 8 }}>Edit</Text>
        </TouchableOpacity>

        {/* Delete */}
        <TouchableOpacity onPress={onDelete} activeOpacity={0.7}>
          <Text style={{ color: COLORS.danger, fontSize: 14, paddingHorizontal: 8 }}>Delete</Text>
        </TouchableOpacity>
      </HStack>
    </Card>
  );
}
