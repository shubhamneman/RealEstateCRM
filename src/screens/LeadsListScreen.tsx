import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Lead, LeadFilters } from '../types';
import { LeadCard } from '../components/LeadCard';
import { Input } from '../components/Input';
import { Picker } from '../components/Picker';
import apiService from '../services/api';
import { useAuth } from '../store/AuthContext';

type RootStackParamList = {
  LeadsList: undefined;
  LeadDetail: { leadId: number };
  AddLead: undefined;
};

export const LeadsListScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { logout } = useAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [filters, setFilters] = useState<LeadFilters>({ page: 1, per_page: 20 });
  const [hasMore, setHasMore] = useState(true);
  const [searchText, setSearchText] = useState('');

  const statuses = apiService.getStatuses();
  const statusOptions = [{ label: 'All Statuses', value: '' }, ...statuses];

  const fetchLeads = async (newFilters: LeadFilters, append = false) => {
    try {
      const response = await apiService.getLeads(newFilters);
      setLeads(prev => append ? [...prev, ...response.data] : response.data);
      setHasMore(response.pagination.next_page !== null);
    } catch (error) {
      console.error('Failed to fetch leads:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchLeads(filters);
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    const newFilters = { ...filters, page: 1 };
    setFilters(newFilters);
    fetchLeads(newFilters);
  };

  const handleLoadMore = () => {
    if (!loadingMore && hasMore) {
      setLoadingMore(true);
      const newFilters = { ...filters, page: (filters.page || 1) + 1 };
      setFilters(newFilters);
      fetchLeads(newFilters, true);
    }
  };

  const handleSearch = useCallback(() => {
    setLoading(true);
    const newFilters = { ...filters, search: searchText, page: 1 };
    setFilters(newFilters);
    fetchLeads(newFilters);
  }, [searchText, filters]);

  const handleStatusFilter = (status: string | number) => {
    setLoading(true);
    const newFilters = { ...filters, status: status as string, page: 1 };
    setFilters(newFilters);
    fetchLeads(newFilters);
  };

  const handleSort = () => {
    setLoading(true);
    const newOrder = filters.sort_order === 'desc' ? 'asc' : 'desc';
    const newFilters = { ...filters, sort_by: 'created_at', sort_order: newOrder, page: 1 };
    setFilters(newFilters);
    fetchLeads(newFilters);
  };

  const renderFooter = () => {
    if (!loadingMore) return null;
    return <ActivityIndicator style={styles.loadingMore} color="#3B82F6" />;
  };

  if (loading && leads.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#3B82F6" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Leads</Text>
        <TouchableOpacity onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filters}>
        <View style={styles.searchRow}>
          <View style={styles.searchInput}>
            <Input
              label=""
              value={searchText}
              onChangeText={setSearchText}
              placeholder="Search by name or mobile"
              onSubmitEditing={handleSearch}
            />
          </View>
          <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
            <Text style={styles.searchButtonText}>🔍</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.filterRow}>
          <View style={styles.filterItem}>
            <Picker
              label=""
              value={filters.status || ''}
              options={statusOptions}
              onValueChange={handleStatusFilter}
            />
          </View>
          <TouchableOpacity style={styles.sortButton} onPress={handleSort}>
            <Text style={styles.sortButtonText}>
              {filters.sort_order === 'desc' ? '↓' : '↑'} Date
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={leads}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <LeadCard
            lead={item}
            onPress={() => navigation.navigate('LeadDetail', { leadId: item.id })}
          />
        )}
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No leads found</Text>
          </View>
        }
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddLead')}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  logoutText: {
    color: '#EF4444',
    fontSize: 14,
    fontWeight: '600',
  },
  filters: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    marginRight: 8,
  },
  searchButton: {
    backgroundColor: '#3B82F6',
    width: 48,
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  searchButtonText: {
    fontSize: 20,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterItem: {
    flex: 1,
    marginRight: 8,
  },
  sortButton: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  sortButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  list: {
    padding: 16,
  },
  loadingMore: {
    paddingVertical: 20,
  },
  emptyContainer: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#9CA3AF',
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
  },
  fabText: {
    fontSize: 32,
    color: '#fff',
    fontWeight: '300',
  },
});
