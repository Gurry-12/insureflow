export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const formatCurrency = (amount) => {
  if (amount === null || amount === undefined) return '₹0.00';
  return `₹${Number(amount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export const formatNumber = (num) => {
  if (num === null || num === undefined) return '0';
  return Number(num).toLocaleString('en-IN');
};

export const truncateText = (text, maxLength = 30) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const getInitials = (name) => {
  if (!name) return '?';
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

export const capitalizeFirst = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const formatRole = (role) => {
  if (!role) return '';
  return role.replace('ROLE_', '').replace('_', ' ');
};

export const getStatusColor = (status) => {
  const statusColors = {
    SUBMITTED: '#1A73E8',
    UNDER_REVIEW: '#E37400',
    APPROVED: '#0D904F',
    REJECTED: '#D93025',
    REVIEWED: '#5F6368',
    ACTIVE: '#0D904F',
    INACTIVE: '#D93025',
    PENDING: '#E37400',
  };
  return statusColors[status?.toUpperCase()] || '#5F6368';
};

export const formatClaimStatus = (status) => {
  if (!status) return '';
  return status
    .split('_')
    .map((word) => capitalizeFirst(word))
    .join(' ');
};

export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
