import ApiService from '../api';
import Config from '../constants/Config';
import { CLAIM_STATUS } from '../constants';

const parseList = (res) => (Array.isArray(res) ? res : (res?.content ?? []));
const getCount = (res) => res?.length ?? res?.totalElements ?? 0;

const DashboardService = {
  getAdminDashboard: async () => {
    // 7 parallel calls for Admin
    const [
      customersRes,
      plansRes,
      productsRes,
      usersRes,
      claimsResStats,
      claimsResRecent,
      policiesResRecent,
    ] = await Promise.all([
      ApiService.getCustomers(0, 1),
      ApiService.getActivePlans(0, 1),
      ApiService.getActiveProducts(0, 1),
      ApiService.getUsers(0, 1),
      ApiService.getClaims(0, 100),
      ApiService.getClaims(0, Config.DASHBOARD_RECENT_LIMIT),
      ApiService.getPolicies(0, Config.DASHBOARD_RECENT_LIMIT),
    ]);

    const claimsForStats = parseList(claimsResStats);
    const pendingClaims = claimsForStats.filter(
      (c) => c.claimStatus === CLAIM_STATUS.SUBMITTED || c.claimStatus === CLAIM_STATUS.UNDER_REVIEW
    ).length;
    const reviewedClaims = claimsForStats.filter(
      (c) =>
        c.claimStatus === CLAIM_STATUS.APPROVED ||
        c.claimStatus === CLAIM_STATUS.REJECTED ||
        c.claimStatus === CLAIM_STATUS.REVIEWED
    ).length;

    const recentClaims = parseList(claimsResRecent).slice(0, Config.DASHBOARD_RECENT_LIMIT);
    const recentPolicies = parseList(policiesResRecent).slice(0, Config.DASHBOARD_RECENT_LIMIT);

    return {
      overviewStats: [
        { id: 'customers', title: 'Customers', value: getCount(customersRes), icon: 'account-group', type: 'primary' },
        { id: 'policies', title: 'Active Policies', value: getCount(plansRes), icon: 'file-document', type: 'success' },
        { id: 'products', title: 'Products', value: getCount(productsRes), icon: 'package-variant', type: 'warning' },
        { id: 'users', title: 'Active Users', value: getCount(usersRes), icon: 'account-check', type: 'info' },
      ],
      claimsStats: [
        { id: 'pending', title: 'Pending', value: pendingClaims, icon: 'clock-outline', type: 'warning' },
        { id: 'reviewed', title: 'Reviewed', value: reviewedClaims, icon: 'check-decagram', type: 'success' },
      ],
      recentLists: [
        { id: 'recent-claims', title: 'Recent Claims', icon: 'file-clock', data: recentClaims, type: 'claim' },
        { id: 'recent-policies', title: 'Recent Policies', icon: 'file-certificate', data: recentPolicies, type: 'policy' },
      ]
    };
  },

  getStaffDashboard: async () => {
    // 4 parallel calls for Staff
    const [customersRes, policiesRes, claimsRes, paymentsRes] = await Promise.all([
      ApiService.getCustomers(0, 100),
      ApiService.getPolicies(0, 100),
      ApiService.getClaims(0, 100),
      ApiService.getPayments(0, 1),
    ]);

    const customers = parseList(customersRes);
    const policies = parseList(policiesRes);
    const claims = parseList(claimsRes);

    const pendingClaims = claims.filter(
      (c) => c.claimStatus === CLAIM_STATUS.SUBMITTED || c.claimStatus === CLAIM_STATUS.UNDER_REVIEW
    ).length;
    const reviewedClaims = claims.filter(
      (c) =>
        c.claimStatus === CLAIM_STATUS.APPROVED ||
        c.claimStatus === CLAIM_STATUS.REJECTED ||
        c.claimStatus === CLAIM_STATUS.REVIEWED
    ).length;

    // Sort by ID descending (mocking ID sorting if no ID exists, fallback to standard reverse)
    const recentClients = [...customers].sort((a, b) => (b.id || 0) - (a.id || 0)).slice(0, Config.DASHBOARD_RECENT_LIMIT);
    const recentPolicies = [...policies].sort((a, b) => (b.id || 0) - (a.id || 0)).slice(0, Config.DASHBOARD_RECENT_LIMIT);
    const recentClaims = [...claims].sort((a, b) => (b.id || 0) - (a.id || 0)).slice(0, Config.DASHBOARD_RECENT_LIMIT);

    return {
      overviewStats: [
        { id: 'my-clients', title: 'My Clients', value: customers.length, icon: 'account-group', type: 'primary' },
        { id: 'active-policies', title: 'Active Policies', value: policies.length, icon: 'file-document', type: 'success' },
        { id: 'premium-payments', title: 'Premium Payments', value: getCount(paymentsRes), icon: 'cash', type: 'warning' },
      ],
      claimsStats: [
        { id: 'pending', title: 'Pending', value: pendingClaims, icon: 'clock-outline', type: 'warning' },
        { id: 'reviewed', title: 'Reviewed', value: reviewedClaims, icon: 'check-decagram', type: 'success' },
      ],
      recentLists: [
        { id: 'recent-clients', title: 'Recent Clients', icon: 'account-clock', data: recentClients, type: 'client' },
        { id: 'recent-policies', title: 'Recent Policies', icon: 'file-certificate', data: recentPolicies, type: 'policy' },
        { id: 'recent-claims', title: 'Recent Claims', icon: 'file-clock', data: recentClaims, type: 'claim' },
      ]
    };
  },

  getCustomerDashboard: async () => {
    // 3 parallel calls for Customer
    const [policiesRes, claimsRes, paymentsRes] = await Promise.all([
      ApiService.getMyPolicies(0, 100),
      ApiService.getMyClaims(0, 100),
      ApiService.getMyPayments(0, 1),
    ]);

    const policies = parseList(policiesRes);
    const claims = parseList(claimsRes);

    const pendingPayments = policies.filter((p) => p.policyStatus === 'PENDING_PAYMENT').length;
    const activePolicies = [...policies].sort((a, b) => (b.id || 0) - (a.id || 0)).slice(0, 4);
    const recentClaims = [...claims].sort((a, b) => (b.id || 0) - (a.id || 0)).slice(0, 4);

    return {
      overviewStats: [
        { id: 'my-policies', title: 'My Policies', value: policies.length, icon: 'file-document', type: 'primary' },
        { id: 'pending-payments', title: 'Pending Payments', value: pendingPayments, icon: 'clock-alert', type: 'warning' },
        { id: 'payment-history', title: 'Total Payments', value: getCount(paymentsRes), icon: 'cash-multiple', type: 'success' },
      ],
      claimsStats: null,
      recentLists: [
        { id: 'my-active-policies', title: 'My Active Policies', icon: 'shield-check-outline', data: activePolicies, type: 'policy' },
        { id: 'my-recent-claims', title: 'My Recent Claims', icon: 'clipboard-text-clock', data: recentClaims, type: 'claim' },
      ]
    };
  }
};

export default DashboardService;
