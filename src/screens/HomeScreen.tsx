import React from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  StatusBar,
} from 'react-native';

import Header from '../components/Header';
import Banner from '../components/Banner';
import About from '../components/About';
import Services from '../components/Services';
import Stats from '../components/Stats';
import Projects from '../components/Projects';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const HomeScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Header />

        <Banner />

        <View style={styles.section}>
          <About />
        </View>

        <View style={styles.section}>
          <Services />
        </View>

        <View style={styles.section}>
          <Stats />
        </View>

        <View style={styles.section}>
          <Projects />
        </View>

        <View style={styles.section}>
          <Testimonials />
        </View>

        <View style={styles.section}>
          <Contact />
        </View>

        <Footer />
      </ScrollView>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  scrollContent: {
    paddingBottom: 20,
  },

  section: {
    marginTop: 10,
  },
});