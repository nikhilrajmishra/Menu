import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';


export default function DishCard({ dish, selected, onToggle, onOpen }) {
return (
<Pressable onPress={onOpen} style={styles.card}>
<Image source={{ uri: dish.imageUri }} style={styles.image} />
<View style={{ flex: 1 }}>
<Text style={styles.title}>{dish.name}</Text>
<Text numberOfLines={2} style={styles.desc}>{dish.desc}</Text>
<Pressable onPress={onOpen}>
<Text style={styles.link}> Ingredient</Text>
</Pressable>
</View>
<Pressable onPress={onToggle} style={[styles.btn, selected ? styles.btnRemove : styles.btnAdd]}>
<Text style={[styles.btnText, selected ? styles.btnTextRemove : styles.btnTextAdd]}>
{selected ? 'Remove' : 'Add +'}
</Text>
</Pressable>
</Pressable>
);
}


const styles = StyleSheet.create({
card: {
flexDirection: 'row',
gap: 12,
padding: 12,
borderRadius: 14,
backgroundColor: '#fff',
marginHorizontal: 16,
marginVertical: 6,
shadowColor: '#000',
shadowOpacity: 0.06,
shadowRadius: 6,
shadowOffset: { width: 0, height: 3 },
elevation: 2,
},
image: { width: 64, height: 64, borderRadius: 12, backgroundColor: '#eee' },
title: { fontSize: 15, fontWeight: '600' });
