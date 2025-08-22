import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, TouchableOpacity, View } from 'react-native';
import { HStack, VStack, Text } from 'native-base';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../constants/colors';
import { gs } from '../styles/global';
import { useTodos } from '../store/todo.store';
import TodoCard from '../components/TodoCard';
import EditTodoModal from '../components/EditTodoModal';

export default function HomeScreen() {
  const { todos, loading, toggle, edit, remove } = useTodos();
  const nav = useNavigation();
  const [editId, setEditId] = useState<string | null>(null);

  const editingTodo = useMemo(() => todos.find(t => t.id === editId) ?? null, [todos, editId]);

  return (
    <View style={gs.screen}>
      <HStack justifyContent="space-between" alignItems="center" mb="3">
        <VStack>
          <Text style={gs.title}>Tasks</Text>
          <Text style={gs.subtitle}>
            {loading ? 'Loading…' : `${todos.length} total`}
          </Text>
        </VStack>

        {/* Add button (TouchableOpacity) */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => /* @ts-ignore */ nav.navigate('AddTodo')}
          style={{
            backgroundColor: COLORS.primary, paddingVertical: 10, paddingHorizontal: 14,
            borderRadius: 12,
          }}
        >
          <Text style={{ color: 'black', fontWeight: '700' }}>+ Add</Text>
        </TouchableOpacity>
      </HStack>

      <ScrollView showsVerticalScrollIndicator={false}>
        <VStack space="3" mb="32">
          {todos.map(t => (
            <TodoCard
              key={t.id}
              item={t}
              onToggle={() => toggle(t.id)}
              onEdit={() => setEditId(t.id)}
              onDelete={() => {
                Alert.alert('Delete', 'Are you sure?', [
                  { text: 'Cancel', style: 'cancel' },
                  { text: 'Delete', style: 'destructive', onPress: () => remove(t.id) },
                ]);
              }}
            />
          ))}
          {!todos.length && !loading ? (
            <Text style={{ color: COLORS.muted, textAlign: 'center', marginTop: 32 }}>
              No tasks yet. Tap “+ Add” to create one.
            </Text>
          ) : null}
        </VStack>
      </ScrollView>

      <EditTodoModal
        isOpen={!!editingTodo}
        onClose={() => setEditId(null)}
        initialTitle={editingTodo?.title ?? ''}
        onSubmit={async (title) => { if (editingTodo) await edit(editingTodo.id, title); }}
      />
    </View>
  );
}
