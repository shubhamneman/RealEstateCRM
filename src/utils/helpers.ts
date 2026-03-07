export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatDateTime = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatPhoneNumber = (dialCode: string, number: string): string => {
  return `${dialCode} ${number}`;
};

export const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    new: '#3B82F6',
    contacted: '#8B5CF6',
    qualified: '#10B981',
    meeting_scheduled: '#F59E0B',
    meeting_done: '#06B6D4',
    hot: '#EF4444',
    booking_done: '#22C55E',
  };
  return colors[status] || '#6B7280';
};
