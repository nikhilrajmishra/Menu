import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';

const CategoryTabs = ({ categories, selected, onSelect }) => (
  <View style={{ flexDirection: 'row', marginVertical: 8 }}>
    {categories.map(cat => (
      <TouchableOpacity key={cat} onPress={() => onSelect(cat)}
        style={{backgroundColor: selected === cat ? '#f90' : '#eee', marginRight: 10, padding: 8, borderRadius: 5}}
      >
        <Text>{cat}</Text>
      </TouchableOpacity>
    ))}
  </View>
);

export default CategoryTabs;
