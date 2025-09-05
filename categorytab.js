import React from 'react';
import { ScrollView, Pressable, Text, View, StyleSheet } from 'react-native';


export default function CategoryTabs({ categories, active, onChange, countsByCategory }) {
return (
<ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row} contentContainerStyle={{ paddingHorizontal: 16 }}>
{categories.map((c) => {
const activeTab = c === active;
const count = countsByCategory?.[c] ?? 0;
return (
<Pressable key={c} onPress={() => onChange(c)} style={[styles.chip, activeTab && styles.active]}>
<Text style={[styles.chipText, activeTab && styles.activeText]}>
{c}{' '}
<Text style={styles.count}>{count}</Text>
</Text>
</Pressable>
);
})}
</ScrollView>
);
}


const styles = StyleSheet.create({
row: { marginTop: 12 },
chip: {
borderWidth: 1,
borderColor: '#e0e0e0',
paddingHorizontal: 12,
paddingVertical: 8,
borderRadius: 18,
marginRight: 8,
backgroundColor: '#fff',
},
active: { backgroundColor: '#111827' },
chipText: { fontSize: 13, color: '#374151' },
activeText: { color: '#fff' },
count: { opacity: 0.7 },
});