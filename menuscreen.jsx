import React, { useContext, useState } from 'react';
import { View, Text, FlatList, Button } from 'react-native';
import DishCard from '../components/DishCard';
import CategoryTabs from '../components/CategoryTabs';
import { SelectionContext } from '../context/SelectionContext';

const categories = ['Starter', 'Main Course', 'Desert', 'Sides'];
const DISHES = [
  // Example data structure
  { id: 1, name: "Tandoori Chicken", category: "Main Course", description: "...", image: "https://..." },
  { id: 2, name: "Dak Makhni", category: "Main Course", description: "...", image: "https://..." },
  // ... more dishes
];

const MenuScreen = ({ navigation }) => {
  const [selectedCat, setSelectedCat] = useState('Main Course');
  const { selectedDishes, setSelectedDishes } = useContext(SelectionContext);

  const filtered = DISHES.filter(d => d.category === selectedCat);

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <CategoryTabs categories={categories} selected={selectedCat} onSelect={setSelectedCat} />
      <FlatList
        data={filtered}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <DishCard
            dish={item}
            isSelected={selectedDishes.some(d => d.id === item.id)}
            onAdd={() => setSelectedDishes([...selectedDishes, item])}
            onRemove={() => setSelectedDishes(selectedDishes.filter(d => d.id !== item.id))}
          />
        )}
      />
      <Button
        title="Continue"
        onPress={() => navigation.navigate('Summary')}
        disabled={selectedDishes.length === 0}
      />
    </View>
  );
};

export default MenuScreen;
