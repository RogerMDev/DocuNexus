import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Colors } from '../../themes/colors';

const BasicHeader = () => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[
      styles.headerContainer, 
      { paddingTop: Math.max(insets.top, 15) + 15 }
    ]}>
      <TouchableOpacity 
        style={styles.logoGroup} 
        onPress={() => router.push('/')}
        activeOpacity={0.7}
      >
        <Image 
          source={require('../../assets/Logo.png')} 
          style={styles.logoImg} 
          resizeMode="contain"
        />
        <Text style={styles.logoText}>DocuNexus</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: Colors.bgDark,
    paddingHorizontal: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  logoGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoImg: {
    height: 32,
    width: 32,
  },
  logoText: {
    fontWeight: 'bold',
    fontSize: 20,
    color: Colors.textMain,
    letterSpacing: -0.5,
  }
});

export default BasicHeader;