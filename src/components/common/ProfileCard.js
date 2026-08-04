import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors } from '../../theme/Colors';
import { Typography, Spacing, BorderRadius, Shadows } from '../../theme/Layout';

const ProfileCard = ({ user, style }) => {
  if (!user) return null;

  return (
    <View style={[styles.container, style]}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user.fullName?.charAt(0)?.toUpperCase() || '?'}
            </Text>
          </View>
          <View style={styles.onlineIndicator} />
        </View>
        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={1}>
            {user.fullName || 'N/A'}
          </Text>
          <Text style={styles.email} numberOfLines={1}>
            {user.email || 'N/A'}
          </Text>
          {user.role && (
            <View style={styles.roleBadge}>
              <Icon name="shield-account" size={12} color={Colors.primary} />
              <Text style={styles.roleText}>
                {user.role?.replace('ROLE_', '') || ''}
              </Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.xl,
    ...Shadows.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: Colors.white,
    fontSize: Typography.sizes.xxxl,
    fontWeight: Typography.weights.bold,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Colors.success,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  info: {
    marginLeft: Spacing.lg,
    flex: 1,
  },
  name: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  email: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
    marginTop: Spacing.sm,
    alignSelf: 'flex-start',
  },
  roleText: {
    fontSize: Typography.sizes.sm,
    color: Colors.primary,
    fontWeight: Typography.weights.medium,
    marginLeft: Spacing.xs,
    textTransform: 'uppercase',
  },
});

export default ProfileCard;
