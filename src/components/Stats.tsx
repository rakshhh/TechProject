import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { stats } from '../data/data';

const Stats: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Our Achievements</Text>

      <View style={styles.grid}>
        {stats.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.number}>{item.number}</Text>
            <Text style={styles.label}>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default Stats;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    padding: 20,
    borderRadius: 12,
    backgroundColor: '#f5f5f5',
    marginBottom: 15,
    alignItems: 'center',
  },
  number: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  label: {
    marginTop: 5,
    textAlign: 'center',
    color: '#666',
  },
});