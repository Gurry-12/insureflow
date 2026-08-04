import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors } from '../../theme/Colors';
import { Typography, Spacing, BorderRadius, Shadows } from '../../theme/Layout';
import { Avatar, ConfirmationDialog } from '../../components/common';
import { ThemeContext } from '../../context/ThemeContext';
import useAuth from '../../hooks/useAuth';
import { formatRole } from '../../utils';

const SettingsScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      navigation.reset({
        index: 0,
        routes: [{ name: 'Auth' }],
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setIsLoggingOut(false);
      setShowLogoutDialog(false);
    }
  };

  const menuItems = [
    {
      section: 'Account',
      items: [
        {
          icon: 'account-edit',
          title: 'Edit Profile',
          subtitle: 'Update your personal information',
          onPress: () => {},
        },
        {
          icon: 'lock',
          title: 'Change Password',
          subtitle: 'Update your password',
          onPress: () => {},
        },
        {
          icon: 'bell',
          title: 'Notifications',
          subtitle: 'Manage notification preferences',
          onPress: () => {},
        },
      ],
    },
    {
      section: 'Preferences',
      items: [
        {
          icon: 'theme-light-dark',
          title: 'Dark Mode',
          subtitle: isDarkMode ? 'Dark theme enabled' : 'Light theme enabled',
          isSwitch: true,
          switchValue: isDarkMode,
          onToggle: toggleTheme,
        },
      ],
    },
    {
      section: 'Support',
      items: [
        {
          icon: 'help-circle',
          title: 'Help & Support',
          subtitle: 'Get help with the app',
          onPress: () => {},
        },
        {
          icon: 'information',
          title: 'About',
          subtitle: 'Version 1.0.0',
          onPress: () => {},
        },
      ],
    },
    {
      section: '',
      items: [
        {
          icon: 'logout',
          title: 'Logout',
          subtitle: 'Sign out of your account',
          onPress: () => setShowLogoutDialog(true),
          isDestructive: true,
        },
      ],
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + Spacing.md },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => navigation.openDrawer()} style={styles.menuButton}>
            <Icon name="menu" size={28} color={Colors.textPrimary} />
          </TouchableOpacity>
        </View>

        <View style={styles.profileSection}>
          <Avatar name={user?.fullName} size={72} />
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{user?.fullName || 'N/A'}</Text>
            <Text style={styles.userEmail}>{user?.email || 'N/A'}</Text>
            <View style={styles.roleBadge}>
              <Text style={styles.roleText}>
                {formatRole(user?.role) || 'N/A'}
              </Text>
            </View>
          </View>
        </View>

        {menuItems.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            {section.section ? (
              <Text style={styles.sectionTitle}>{section.section}</Text>
            ) : null}
            <View style={styles.menuContainer}>
              {section.items.map((item, itemIndex) => (
                <TouchableOpacity
                  key={itemIndex}
                  style={[
                    styles.menuItem,
                    itemIndex === section.items.length - 1 && styles.menuItemLast,
                  ]}
                  onPress={item.isSwitch ? item.onToggle : item.onPress}
                  activeOpacity={item.isSwitch ? 1 : 0.6}
                >
                  <View
                    style={[
                      styles.menuIcon,
                      item.isDestructive && styles.menuIconDestructive,
                    ]}
                  >
                    <Icon
                      name={item.icon}
                      size={22}
                      color={item.isDestructive ? Colors.danger : Colors.primary}
                    />
                  </View>
                  <View style={styles.menuContent}>
                    <Text
                      style={[
                        styles.menuTitle,
                        item.isDestructive && styles.menuTitleDestructive,
                      ]}
                    >
                      {item.title}
                    </Text>
                    <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                  </View>
                  {item.isSwitch ? (
                    <Switch
                      value={item.switchValue}
                      onValueChange={item.onToggle}
                      trackColor={{ false: Colors.border, true: Colors.primaryLight }}
                      thumbColor={item.switchValue ? Colors.primary : Colors.textTertiary}
                    />
                  ) : (
                    <Icon
                      name="chevron-right"
                      size={20}
                      color={Colors.textTertiary}
                    />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        <View style={styles.bottomSpacing} />
      </ScrollView>

      <ConfirmationDialog
        visible={showLogoutDialog}
        onClose={() => setShowLogoutDialog(false)}
        onConfirm={handleLogout}
        title="Logout"
        message="Are you sure you want to logout from your account?"
        confirmText={isLoggingOut ? 'Logging out...' : 'Logout'}
        cancelText="Cancel"
        confirmColor={Colors.danger}
        icon="logout"
        iconColor={Colors.danger}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.xxxl,
  },
  topBar: {
    paddingHorizontal: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  menuButton: {
    padding: Spacing.xs,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    padding: Spacing.xl,
    borderRadius: BorderRadius.md,
    ...Shadows.sm,
  },
  profileInfo: {
    marginLeft: Spacing.lg,
    flex: 1,
  },
  userName: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  userEmail: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  roleBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
    marginTop: Spacing.sm,
  },
  roleText: {
    fontSize: Typography.sizes.sm,
    color: Colors.primary,
    fontWeight: Typography.weights.medium,
    textTransform: 'uppercase',
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.semibold,
    color: Colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    paddingHorizontal: Spacing.xxl,
    marginBottom: Spacing.sm,
  },
  menuContainer: {
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
    ...Shadows.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  menuIconDestructive: {
    backgroundColor: Colors.dangerLight,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.medium,
    color: Colors.textPrimary,
  },
  menuTitleDestructive: {
    color: Colors.danger,
  },
  menuSubtitle: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  bottomSpacing: {
    height: Spacing.xxxl,
  },
});

export default SettingsScreen;
