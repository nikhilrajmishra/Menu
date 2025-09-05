import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MenuScreen from './screens/MenuScreen';
import DishDetailsScreen from './screens/DishDetailsScreen';
import SummaryScreen from './screens/SummaryScreen';


const Stack = createNativeStackNavigator();


export default function AppNavigator() {
return (
<Stack.Navigator>
<Stack.Screen name="Menu" component={MenuScreen} options={{ headerShown: false }} />
<Stack.Screen name="DishDetails" component={DishDetailsScreen} options={{ title: 'Dish' }} />
<Stack.Screen name="Summary" component={SummaryScreen} options={{ title: 'Summary' }} />
</Stack.Navigator>
);
}