import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { testimonials } from '../data/data';

const Testimonials: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Testimonials</Text>

      {testimonials.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text>{item.text}</Text>
        </View>
      ))}
    </View>
  );
};

export default Testimonials;

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f2f2f2' },
  heading: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
});