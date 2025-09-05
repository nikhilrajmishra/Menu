import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';


export default function SearchBar({ value, onChangeText, placeholder = 'Search dish for your party…' }) {
return (
<View style={styles.container}>
<Icon name="search" size={18} style={styles.icon} />
<TextInput
value={value}
onChangeText={onChangeText}
placeholder={placeholder}
style={styles.input}
placeholderTextColor="#9aa0a6"
/>
</View>
);
}


const styles = StyleSheet.create({
container: {
flexDirection: 'row',
alignItems: 'center',
backgroundColor: '#f1f3f4',
paddingHorizontal: 12,
paddingVertical: 10,
borderRadius: 12,
marginHorizontal: 16,
},
icon: { marginRight: 8, color: '#5f6368' },
input: { flex: 1, fontSize: 14, color: '#202124' },
});