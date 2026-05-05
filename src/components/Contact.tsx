import React from 'react';
import { View, Text, TextInput, StyleSheet, Button } from 'react-native';

const Contact: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Contact Us</Text>

      <TextInput
        placeholder="Name"
        placeholderTextColor="#888"
        style={styles.input}
      />

      <TextInput
        placeholder="Email"
        placeholderTextColor="#888"
        style={styles.input}
      />

      <TextInput
        placeholder="Message"
        placeholderTextColor="#888"
        style={[styles.input, { height: 100 }]}
        multiline
      />

      <Button title="Send" onPress={() => alert('Message Sent')} />
    </View>
  );
};

export default Contact;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fffefe',
  },

  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    marginBottom: 12,
    padding: 12,
    borderRadius: 8,
    color: '#000',
  },
});