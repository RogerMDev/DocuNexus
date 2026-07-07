import React from "react";
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import type { ILandingButton } from "../../types/Buttons/ILandingButton";
import { Colors } from "../../themes/colors";

const LandingButton = ({ variant = 'primary', children, style, ...props }: ILandingButton) => {
  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity 
      style={[styles.button, isPrimary ? styles.primaryBg : styles.secondaryBg, style]} 
      activeOpacity={0.8}
      {...props}
    >
      <Text style={[styles.text, isPrimary ? styles.primaryText : styles.secondaryText]}>
        {children as string}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginBottom: 12,
  },
  text: {
    fontWeight: '600',
    fontSize: 16,
    letterSpacing: 0.5,
  },
  primaryBg: {
    backgroundColor: Colors.primaryButton,
    shadowColor: Colors.primaryButton,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  secondaryBg: {
    backgroundColor: 'rgba(37, 99, 235, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(37, 99, 235, 0.4)',
  },
  primaryText: {
    color: '#FFFFFF',
  },
  secondaryText: {
    color: '#e2e8f0',
  }
});

export default LandingButton;