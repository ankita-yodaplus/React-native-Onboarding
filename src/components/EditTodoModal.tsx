import React from 'react';
import { Modal, Button, Input, VStack } from 'native-base';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { COLORS } from '../constants/colors';

const schema = Yup.object().shape({
  title: Yup.string().trim().required('Please enter a task'),
});

type Props = {
  isOpen: boolean;
  onClose: () => void;
  initialTitle: string;
  onSubmit: (title: string) => Promise<void> | void;
};

export default function EditTodoModal({ isOpen, onClose, initialTitle, onSubmit }: Props) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <Modal.Content bg={COLORS.card}>
        <Modal.CloseButton />
        <Modal.Header _text={{ color: 'white' }} bg={COLORS.card}>Edit Task</Modal.Header>
        <Modal.Body bg={COLORS.card}>
          <Formik
            initialValues={{ title: initialTitle }}
            validationSchema={schema}
            onSubmit={async (values, helpers) => {
              await onSubmit(values.title.trim());
              helpers.setSubmitting(false);
              onClose();
            }}
          >
            {({ handleChange, handleSubmit, values, errors, touched, isSubmitting }) => (
              <VStack space="3">
                <Input
                  placeholder="Task title"
                  value={values.title}
                  onChangeText={handleChange('title')}
                  bg="#0b1220"
                  color="white"
                  borderColor={COLORS.border}
                />
                {touched.title && errors.title ? (
                  <Modal.Footer bg={COLORS.card}>
                    <Button bg={COLORS.danger} isDisabled>{errors.title}</Button>
                  </Modal.Footer>
                ) : null}
                <Button onPress={() => handleSubmit()} isLoading={isSubmitting} bg={COLORS.primary}>
                  Save
                </Button>
              </VStack>
            )}
          </Formik>
        </Modal.Body>
      </Modal.Content>
    </Modal>
  );
}
