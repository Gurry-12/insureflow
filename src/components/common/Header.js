import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors } from '../../theme/Colors';
import { Typography, Spacing } from '../../theme/Layout';

const Header = ({
  title,
  subtitle,
  leftIcon,
  rightIcon,
  onLeftPress,
  onRightPress,
  transparent = false,
  style,
}) => {
  const insets = useSafeAreaInsets();
  const statusBarHeight = Platform.OS === 'ios' ? insets.top : StatusBar.currentHeight || 0;

  return (
    <View
      style={[
        styles.container,
        transparent && styles.transparent,
        { paddingTop: statusBarHeight },
        style,
      ]}
    >
      <View style={styles.content}>
        <View style={styles.leftSection}>
          {leftIcon && (
            <Icon.Button
              name={leftIcon}
              size={24}
              color={transparent ? Colors.white : Colors.textPrimary}
              backgroundColor="transparent"
              onPress={onLeftPress}
              style={styles.iconButton}
            />
          )}
        </View>

        <View style={styles.centerSection}>
          <Text
            style={[
              styles.title,
              transparent && styles.titleTransparent,
            ]}
            numberOfLines={1}
          >
            {title}
          </Text>
          {subtitle && (
            <Text
              style={[
                styles.subtitle,
                transparent && styles.subtitleTransparent,
              ]}
              numberOfLines={1}
            >
              {subtitle}
            </Text>
          )}
        </View>

        <View style={styles.rightSection}>
          {rightIcon && (
            <Icon.Button
              name={rightIcon}
              size={24}
              color={transparent ? Colors.white : Colors.textPrimary}
              backgroundColor="transparent"
              onPress={onRightPress}
              style={styles.iconButton}
            />
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  transparent: {
    backgroundColor: 'transparent',
    borderBottomWidth: 0,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56,
    paddingHorizontal: Spacing.sm,
  },
  leftSection: {
    width: 48,
    alignItems: 'flex-start',
  },
  centerSection: {
    flex: 1,
    alignItems: 'center',
  },
  rightSection: {
    width: 48,
    alignItems: 'flex-end',
  },
  iconButton: {
    padding: Spacing.xs,
  },
  title: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.semibold,
    color: Colors.textPrimary,
  },
  titleTransparent: {
    color: Colors.white,
  },
  subtitle: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  subtitleTransparent: {
    color: 'rgba(255,255,255,0.8)',
  },
});

export default Header;
