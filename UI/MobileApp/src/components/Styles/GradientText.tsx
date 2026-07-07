import React from 'react';
import { Text, StyleSheet, TextStyle, StyleProp } from 'react-native';
import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';

interface GradientTextProps {
  text: string;
  style?: StyleProp<TextStyle>;
}

const GradientText = ({ text, style }: GradientTextProps) => {
  return (
    <MaskedView
      maskElement={<Text style={[style, styles.maskText]}>{text}</Text>}
    >
      <LinearGradient
        colors={['#3b82f6', '#8b5cf6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Text style={[style, styles.transparentText]}>{text}</Text>
      </LinearGradient>
    </MaskedView>
  );
};

const styles = StyleSheet.create({
  maskText: {
    backgroundColor: 'transparent',
  },
  transparentText: {
    opacity: 0,
  },
});

export default GradientText;