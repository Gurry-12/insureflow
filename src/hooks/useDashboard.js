import { useState, useCallback } from 'react';
import { DashboardService } from '../services';

const useDashboard = () => {
  const [overviewStats, setOverviewStats] = useState(null);
  const [claimsStats, setClaimsStats] = useState(null);
  const [recentLists, setRecentLists] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchDashboard = useCallback(async (role) => {
    try {
      setIsLoading(true);
      setError(null);

      let data;
      if (role === 'ROLE_ADMIN') {
        data = await DashboardService.getAdminDashboard();
      } else if (role === 'ROLE_INTERNAL_STAFF' || role === 'ROLE_STAFF') {
        data = await DashboardService.getStaffDashboard();
      } else if (role === 'ROLE_CUSTOMER') {
        data = await DashboardService.getCustomerDashboard();
      } else {
        throw new Error(`Unknown role: ${role}`);
      }

      setOverviewStats(data.overviewStats);
      setClaimsStats(data.claimsStats);
      setRecentLists(data.recentLists);

      return data;
    } catch (err) {
      const errorMessage = err?.message || 'Failed to load dashboard';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refresh = useCallback(async (role) => {
    return fetchDashboard(role);
  }, [fetchDashboard]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    overviewStats,
    claimsStats,
    recentLists,
    isLoading,
    error,
    fetchDashboard,
    refresh,
    clearError,
  };
};

export default useDashboard;
