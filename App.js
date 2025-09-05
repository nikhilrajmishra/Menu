import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/AppNavigator';
import { SelectionProvider } from './src/store/SelectionContext';


export default function App() {
return (
<SelectionProvider>
<NavigationContainer>
<AppNavigator />
</NavigationContainer>
</SelectionProvider>
);
}

