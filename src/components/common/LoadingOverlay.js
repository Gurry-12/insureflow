import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { Colors } from '../../theme/Colors';
import { Typography, Spacing } from '../../theme/Layout';

const LoadingOverlay = ({ visible, message = '' }) => {
  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      <View style={styles.container}>
        <ActivityIndicator size="large" color={Colors.primary} />
        {message ? <Text style={styles.message}>{message}</Text> : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
  container: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingVertical: Spacing.xxl,
    paddingHorizontal: Spacing.huge,
    alignItems: 'center',
    minWidth: 120,
  },
  message: {
    marginTop: Spacing.md,
    fontSize: Typography.sizes.md,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
});

export default LoadingOverlay;
