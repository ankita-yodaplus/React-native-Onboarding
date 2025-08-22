import React from 'react';
import { ScrollView } from 'react-native';
import { VStack, Input, Button, Text } from 'native-base';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../constants/colors';
import { gs } from '../styles/global';
import { useTodos } from '../store/todo.store';

const schema = Yup.object().shape({
  title: Yup.string().trim().required('Please enter a task'),
});

export default function AddTodoScreen() {
  const { add } = useTodos();
  const nav = useNavigation();

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }} style={gs.screen}>
      <Text style={gs.title}>Create a new task</Text>
      <Formik
        initialValues={{ title: '' }}
        validationSchema={schema}
        onSubmit={async (values, helpers) => {
          await add(values.title.trim());
          helpers.resetForm();
          // @ts-ignore
          nav.goBack();
        }}
      >
        {({ handleChange, handleSubmit, values, errors, touched, isSubmitting }) => (
          <VStack space="4">
            <Input
              placeholder="What do you need to do?"
              value={values.title}
              onChangeText={handleChange('title')}
              bg="#0b1220"
              color="white"
              borderColor={COLORS.border}
            />
            {touched.title && errors.title ? (
              <Text style={{ color: COLORS.danger }}>{errors.title}</Text>
            ) : null}
            {/* TouchableOpacity required -> wrap NativeBase Button */}
            <Button onPress={() => handleSubmit()} isLoading={isSubmitting} bg={COLORS.primary}>
              Add Task
            </Button>
          </VStack>
        )}
      </Formik>
    </ScrollView>
  );
}
