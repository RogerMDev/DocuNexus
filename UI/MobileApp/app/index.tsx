import React, {useEffect, useRef} from 'react';
import { View, Text, StyleSheet,} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import BasicHeader from '../src/components/Header/BasicHeader';
import LandingButton from '../src/components/Buttons/LandingButton';
import GradientText from '../src/components/Styles/GradientText';
import { Colors } from '../src/themes/colors';

const LandingPage = () => {
  return (
    <View style={styles.pageWrapper}>
      <BasicHeader />
      
      <View style={styles.heroContainer}>
        <LinearGradient
          colors={['#1e293b', Colors.bgDark]}
          style={StyleSheet.absoluteFillObject}
        />

        <View style={styles.heroContent}>
          <View style={styles.titleContainer}>
            <Text style={styles.titleMain}>DocuNexus</Text>
            
            <GradientText 
              text="For Developers, By Developers" 
              style={styles.titleSub} 
            />
          </View>
          
          <Text style={styles.heroDescription}>
            The central hub for your technical growth. 
            Access unified documentation, cheat sheets, and 
            AI-powered coding assistance without breaking your flow.
          </Text>

          <View style={styles.heroActions}>
            <LandingButton variant="secondary" onPress={() => router.push('/login')}>
              Inicia Sesión
            </LandingButton>
            
            <LandingButton variant="primary" onPress={() => router.push('/register')}>
              Regístrate
            </LandingButton>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  pageWrapper: {
    flex: 1,
    backgroundColor: Colors.bgDark,
  },
  heroContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 40, 
  },
  heroContent: {
    width: '100%',
    alignItems: 'center',
    zIndex: 10,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  titleMain: {
    fontSize: 48,
    fontWeight: '800',
    color: Colors.textMain,
    letterSpacing: -1.5,
    marginBottom: 4,
    textAlign: 'center',
  },
  titleSub: {
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
  },
  heroDescription: {
    fontSize: 16,
    lineHeight: 24,
    color: Colors.textMuted,
    textAlign: 'center',
    marginBottom: 35,
  },
  heroActions: {
    width: '100%',
    maxWidth: 320,
    gap: 12, 
  }
});

export default LandingPage;