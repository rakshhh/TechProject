import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Footer: React.FC = () => {
  return (
    <View style={styles.container}>
      
      {/* Brand */}
      <Text style={styles.logo}>Interior</Text>
      <Text style={styles.desc}>
        Designing modern and elegant spaces with creativity and passion.
      </Text>

      {/* Links */}
      <View style={styles.links}>
        <Text style={styles.link}>Home</Text>
        <Text style={styles.link}>About</Text>
        <Text style={styles.link}>Projects</Text>
        <Text style={styles.link}>Contact</Text>
      </View>

      {/* Contact */}
      <View style={styles.contact}>
        <Text style={styles.contactText}>📍 Chennai, India</Text>
        <Text style={styles.contactText}>📞 +91 98765 43210</Text>
        <Text style={styles.contactText}>✉️ info@interior.com</Text>
      </View>

      {/* Bottom */}
      <Text style={styles.copy}>
        © 2026 Interior Design. All rights reserved.
      </Text>
    </View>
  );
};

export default Footer;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000',
    padding: 20,
  },
  logo: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  desc: {
    color: '#aaa',
    fontSize: 13,
    marginVertical: 10,
  },
  links: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  link: {
    color: '#ccc',
    fontSize: 13,
  },
  contact: {
    marginTop: 10,
  },
  contactText: {
    color: '#aaa',
    fontSize: 12,
    marginBottom: 3,
  },
  copy: {
    marginTop: 15,
    color: '#666',
    fontSize: 11,
    textAlign: 'center',
  },
});