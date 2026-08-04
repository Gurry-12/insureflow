import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors } from '../theme/Colors';
import { Typography, Spacing, BorderRadius } from '../theme/Layout';
import { Avatar } from '../components/common';
import { DashboardScreen } from '../screens/Dashboard';
import { SettingsScreen } from '../screens/Settings';
import { ProfileScreen } from '../screens/Profile';
import useAuth from '../hooks/useAuth';
import { formatRole } from '../utils';

const Drawer = createDrawerNavigator();

const CustomDrawerContent = ({ navigation, state }) => {
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();

  const menuItems = [
    {
      icon: 'view-dashboard',
      label: 'Dashboard',
      route: 'Dashboard',
    },
    {
      icon: 'account-outline',
      label: 'Profile',
      route: 'Profile',
    },
    {
      icon: 'cog',
      label: 'Settings',
      route: 'Settings',
    },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      // Conditional routing automatically handles stack unmounting
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <View style={styles.drawerContainer}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.lg }]}>
        <Avatar name={user?.fullName} size={56} />
        <Text style={styles.userName} numberOfLines={1}>
          {user?.fullName || 'User'}
        </Text>
        <Text style={styles.userEmail} numberOfLines={1}>
          {user?.email || 'user@email.com'}
        </Text>
        <View style={styles.roleBadge}>
          <Text style={styles.roleText}>
            {formatRole(user?.role) || 'N/A'}
          </Text>
        </View>
      </View>

      <ScrollView style={styles.menuScrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.menuSection}>
          {menuItems.map((item, index) => {
            const isActive = state.index === index;
            return (
              <TouchableOpacity
                key={item.route}
                style={[
                  styles.menuItem,
                  isActive && styles.menuItemActive,
                ]}
                onPress={() => navigation.navigate(item.route)}
                activeOpacity={0.7}
              >
                <Icon
                  name={item.icon}
                  size={22}
                  color={isActive ? Colors.primary : Colors.textSecondary}
                />
                <Text
                  style={[
                    styles.menuLabel,
                    isActive && styles.menuLabelActive,
                  ]}
                >
                  {item.label}
                </Text>
                {isActive && <View style={styles.activeIndicator} />}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.lg }]}>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          activeOpacity={0.7}
        >
          <Icon name="logout" size={20} color={Colors.danger} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const DrawerContent = (props) => <CustomDrawerContent {...props} />;

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      drawerContent={DrawerContent}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          width: 280,
          backgroundColor: Colors.white,
        },
        drawerType: 'front',
      }}
    >
      <Drawer.Screen name="Dashboard" component={DashboardScreen} />
      <Drawer.Screen name="Profile" component={ProfileScreen} />
      <Drawer.Screen name="Settings" component={SettingsScreen} />
    </Drawer.Navigator>
  );
};

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  userName: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginTop: Spacing.md,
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
  menuScrollView: {
    flex: 1,
  },
  menuSection: {
    paddingVertical: Spacing.lg,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    marginHorizontal: Spacing.md,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.xs,
  },
  menuItemActive: {
    backgroundColor: Colors.primaryLight,
  },
  menuLabel: {
    fontSize: Typography.sizes.lg,
    color: Colors.textSecondary,
    marginLeft: Spacing.md,
    fontWeight: Typography.weights.medium,
  },
  menuLabelActive: {
    color: Colors.primary,
  },
  activeIndicator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.primary,
    marginLeft: 'auto',
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    backgroundColor: Colors.dangerLight,
    borderRadius: BorderRadius.sm,
  },
  logoutText: {
    color: Colors.danger,
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.semibold,
    marginLeft: Spacing.md,
  },
});

export default DrawerNavigator;
