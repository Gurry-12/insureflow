import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  StatusBar,
  Animated,
} from 'react-native';
import { Colors } from '../../theme/Colors';
import { Typography, Spacing } from '../../theme/Layout';
import useAuth from '../../hooks/useAuth';

const LOGO = require('../../assets/logo/insurance-heart-vector.png');

const SplashScreen = ({ navigation }) => {
  const { isLoading, isAuthenticated } = useAuth();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, scaleAnim]);

  // Let RootNavigator handle the unmounting when isLoading is set to false.
  useEffect(() => {
    // The AuthContext maintains isLoading for exactly 2 seconds, guaranteeing 
    // this splash animation finishes before RootNavigator unmounts this screen.
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Image source={LOGO} style={styles.logo} resizeMode="contain" />
        <Text style={styles.appName}>InsureFlow</Text>
        <Text style={styles.tagline}>Insurance Policy Management</Text>
      </Animated.View>
      <View style={styles.footer}>
        <Text style={styles.version}>Version 1.0.0</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
  },
  logo: {
    width: 180,
    height: 180,
    marginBottom: Spacing.xxl,
  },
  appName: {
    fontSize: 36,
    fontWeight: Typography.weights.bold,
    color: Colors.white,
    letterSpacing: 1,
  },
  tagline: {
    fontSize: Typography.sizes.lg,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: Spacing.sm,
  },
  footer: {
    position: 'absolute',
    bottom: 50,
  },
  version: {
    fontSize: Typography.sizes.sm,
    color: 'rgba(255, 255, 255, 0.6)',
  },
});

export default SplashScreen;
