import React from 'react';
import { NativeBaseProvider, extendTheme } from 'native-base';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/navigation';
import { TodoProvider } from './src/store/todo.store';
import { COLORS } from './src/constants/colors';

const theme = extendTheme({
  colors: {
    primary: { 500: COLORS.primary },
  },
  config: { initialColorMode: 'dark' },
});

export default function App() {
  return (
    <NativeBaseProvider theme={theme}>
      <NavigationContainer>
        <TodoProvider>
          <RootNavigator />
        </TodoProvider>
      </NavigationContainer>
    </NativeBaseProvider>
  );
}
