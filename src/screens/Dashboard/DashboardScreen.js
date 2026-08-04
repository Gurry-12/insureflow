import React, { useCallback, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors } from '../../theme/Colors';
import { Typography, Spacing, BorderRadius, Shadows } from '../../theme/Layout';
import {
  ProfileCard,
  StatCard,
  SectionHeader,
  DashboardCard,
  ErrorView,
  Loader,
} from '../../components/common';
import useAuth from '../../hooks/useAuth';
import useDashboard from '../../hooks/useDashboard';
import { formatDate, formatCurrency, formatClaimStatus, getStatusColor } from '../../utils';

const DashboardScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const {
    overviewStats,
    claimsStats,
    recentLists,
    isLoading,
    error,
    fetchDashboard,
    refresh,
    clearError,
  } = useDashboard();

  useEffect(() => {
    if (user?.role) {
      fetchDashboard(user.role);
    }
  }, [fetchDashboard, user?.role]);

  const handleRefresh = useCallback(() => {
    if (user?.role) {
      refresh(user.role);
    }
  }, [refresh, user?.role]);

  const handleRetry = useCallback(() => {
    clearError();
    if (user?.role) {
      fetchDashboard(user.role);
    }
  }, [clearError, fetchDashboard, user?.role]);

  if (isLoading && !overviewStats) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
        <Loader size="large" style={styles.fullLoader} />
      </View>
    );
  }

  if (error && !overviewStats) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
        <ErrorView message={error} onRetry={handleRetry} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + Spacing.md },
        ]}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={handleRefresh}
            colors={[Colors.primary]}
            tintColor={Colors.primary}
          />
        }
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.welcomeSection}>
          <View style={styles.leftHeader}>
            <TouchableOpacity onPress={() => navigation.openDrawer()} style={styles.menuButton}>
              <Icon name="menu" size={28} color={Colors.textPrimary} />
            </TouchableOpacity>
            <View>
              <Text style={styles.welcomeText}>Welcome back,</Text>
              <Text style={styles.userName}>{user?.fullName || 'User'}</Text>
            </View>
          </View>
          <View style={styles.headerIcon}>
            <Icon name="bell-outline" size={24} color={Colors.textPrimary} />
          </View>
        </View>

        <ProfileCard user={user} style={styles.profileCard} />

        <SectionHeader title="Overview" icon="chart-bar" />

        {overviewStats && Array.from({ length: Math.ceil(overviewStats.length / 2) }).map((_, rowIndex) => (
          <View key={`stats-row-${rowIndex}`} style={[styles.statsGrid, rowIndex > 0 && styles.statsRow]}>
            {overviewStats.slice(rowIndex * 2, rowIndex * 2 + 2).map((stat, index) => (
              <React.Fragment key={stat.id}>
                <StatCard
                  style={{ flex: 1 }}
                  title={stat.title}
                  value={stat.value}
                  icon={stat.icon}
                  iconColor={Colors[stat.type] || Colors.primary}
                  iconBackgroundColor={Colors[`${stat.type}Light`] || Colors.primaryLight}
                />
                {index === 0 && overviewStats.length > rowIndex * 2 + 1 && (
                  <View style={styles.statsGap} />
                )}
              </React.Fragment>
            ))}
            {/* If odd number of stats in row, add invisible spacer */}
            {overviewStats.length === rowIndex * 2 + 1 && (
              <View style={{ flex: 1 }} />
            )}
          </View>
        ))}

        {claimsStats && (
          <>
            <SectionHeader title="Claims Summary" icon="clipboard-text" />
            <View style={styles.statsGrid}>
              {claimsStats.map((stat, index) => (
                <React.Fragment key={stat.id}>
                  <StatCard
                    style={{ flex: 1 }}
                    title={stat.title}
                    value={stat.value}
                    icon={stat.icon}
                    iconColor={Colors[stat.type] || Colors.primary}
                    iconBackgroundColor={Colors[`${stat.type}Light`] || Colors.primaryLight}
                  />
                  {index < claimsStats.length - 1 && <View style={styles.statsGap} />}
                </React.Fragment>
              ))}
            </View>
          </>
        )}

        {recentLists && recentLists.map((list) => (
          <View key={list.id}>
            <SectionHeader
              title={list.title}
              icon={list.icon}
              actionText="View All"
              onAction={() => {}}
            />
            {list.data.length > 0 ? (
              list.data.map((item, index) => {
                let title, subtitle, value, icon, iconColor, badge;

                if (list.type === 'claim') {
                  title = item.claimNumber || 'N/A';
                  subtitle = `${item.customerName || 'N/A'} - ${formatDate(item.dateFiled)}`;
                  value = formatCurrency(item.claimAmount);
                  icon = 'file-document-outline';
                  iconColor = getStatusColor(item.claimStatus);
                  badge = formatClaimStatus(item.claimStatus);
                } else if (list.type === 'policy') {
                  title = item.policyNumber || 'N/A';
                  subtitle = `${item.customerName || 'N/A'} - ${item.productName || 'N/A'}`;
                  value = formatCurrency(item.premiumAmount);
                  icon = 'shield-check-outline';
                  iconColor = Colors.primary;
                  badge = formatDate(item.startDate);
                } else if (list.type === 'client') {
                  title = item.fullName || 'N/A';
                  subtitle = item.email || 'N/A';
                  value = item.mobileNumber || 'N/A';
                  icon = 'account';
                  iconColor = Colors.info;
                  badge = 'Active';
                }

                return (
                  <DashboardCard
                    key={item.id || index}
                    title={title}
                    subtitle={subtitle}
                    value={value}
                    icon={icon}
                    iconColor={iconColor}
                    badge={badge}
                    onPress={() => {}}
                    style={styles.dashboardCard}
                  />
                );
              })
            ) : (
              <View style={styles.emptyCard}>
                <Icon name="inbox-outline" size={32} color={Colors.textTertiary} />
                <Text style={styles.emptyText}>No recent {list.type}s</Text>
              </View>
            )}
          </View>
        ))}

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  fullLoader: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.xxxl,
  },
  welcomeSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  welcomeText: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
  },
  userName: {
    fontSize: Typography.sizes.xxl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginTop: 2,
  },
  leftHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuButton: {
    marginRight: Spacing.md,
  },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.sm,
  },
  profileCard: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  statsGrid: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
  },
  statsGap: {
    width: Spacing.md,
  },
  statsRow: {
    marginTop: Spacing.md,
  },
  dashboardCard: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
    marginHorizontal: Spacing.lg,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    ...Shadows.sm,
  },
  emptyText: {
    color: Colors.textTertiary,
    fontSize: Typography.sizes.md,
    marginTop: Spacing.sm,
  },
  bottomSpacing: {
    height: Spacing.xxxl,
  },
});

export default DashboardScreen;
