import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

const navItems = ['Home', 'About', 'Projects', 'Contact'];

const Header: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Text style={styles.logo}>Interior</Text>

        <TouchableOpacity>
          <Text style={styles.menu}>☰</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.navRow}>
        {navItems.map((item, index) => (
          <TouchableOpacity key={index} style={styles.navButton}>
            <Text style={styles.navItem}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000',
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logo: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  menu: {
    color: '#fff',
    fontSize: 22,
  },

  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },

  navButton: {
    paddingVertical: 5,
    paddingHorizontal: 8,
  },

  navItem: {
    color: '#ccc',
    fontSize: 14,
  },
});