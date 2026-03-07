import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Linking,
  Alert,
  TextInput,
} from 'react-native';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { Lead } from '../types';
import { formatDateTime, formatPhoneNumber, getStatusColor } from '../utils/helpers';
import { Picker } from '../components/Picker';
import { Button } from '../components/Button';
import apiService from '../services/api';

type RootStackParamList = {
  LeadDetail: { leadId: number };
};

export const LeadDetailScreen = () => {
  const route = useRoute<RouteProp<RootStackParamList, 'LeadDetail'>>();
  const navigation = useNavigation();
  const [lead, setLead] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [newComment, setNewComment] = useState('');

  const statuses = apiService.getStatuses();

  useEffect(() => {
    fetchLead();
  }, []);

  const fetchLead = async () => {
    try {
      const data = await apiService.getLeadById(route.params.leadId);
      setLead(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to load lead details');
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (status: string | number) => {
    if (!lead) return;
    setUpdating(true);
    try {
      const updated = await apiService.updateLeadStatus(lead.id, status as Lead['status']);
      setLead(updated);
      Alert.alert('Success', 'Status updated successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  const handleAddComment = async () => {
    if (!lead || !newComment.trim()) return;
    setUpdating(true);
    try {
      const updated = await apiService.addLeadComment(lead.id, newComment);
      setLead(updated);
      setNewComment('');
      Alert.alert('Success', 'Comment added successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to add comment');
    } finally {
      setUpdating(false);
    }
  };

  const handleCall = () => {
    if (lead) {
      Linking.openURL(`tel:${lead.client.dial_code}${lead.client.mobile_number}`);
    }
  };

  const handleWhatsApp = () => {
    if (lead) {
      Linking.openURL(`whatsapp://send?phone=${lead.client.dial_code}${lead.client.mobile_number}`);
    }
  };

  const handleEmail = () => {
    if (lead?.client.email) {
      Linking.openURL(`mailto:${lead.client.email}`);
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#3B82F6" />
      </View>
    );
  }

  if (!lead) return null;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.id}>Lead #{lead.id}</Text>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(lead.status) }]}>
            <Text style={styles.statusText}>{lead.status.replace('_', ' ').toUpperCase()}</Text>
          </View>
        </View>
        <Text style={styles.name}>{lead.client.name}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Information</Text>
        <InfoRow label="Mobile" value={formatPhoneNumber(lead.client.dial_code, lead.client.mobile_number)} />
        <InfoRow label="Email" value={lead.client.email || 'N/A'} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Project Details</Text>
        <InfoRow label="Project" value={lead.project.name} />
        <InfoRow label="Builder" value={lead.project.builder} />
        <InfoRow label="Source" value={lead.source} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Agent Information</Text>
        <InfoRow label="Name" value={lead.agent.name} />
        <InfoRow label="Email" value={lead.agent.email} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Timeline</Text>
        <InfoRow label="Created" value={formatDateTime(lead.created_at)} />
        <InfoRow label="Updated" value={formatDateTime(lead.updated_at)} />
      </View>

      <View style={styles.section}>
        <Picker
          label="Update Status"
          value={lead.status}
          options={statuses}
          onValueChange={handleStatusUpdate}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Comments</Text>
        <Text style={styles.comments}>{lead.comments || 'No comments yet'}</Text>
        
        <TextInput
          style={styles.commentInput}
          value={newComment}
          onChangeText={setNewComment}
          placeholder="Add a comment..."
          multiline
          numberOfLines={3}
        />
        <Button
          title="Add Comment"
          onPress={handleAddComment}
          loading={updating}
          disabled={!newComment.trim()}
        />
      </View>

      <View style={styles.actions}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionButton} onPress={handleCall}>
            <Text style={styles.actionIcon}>📞</Text>
            <Text style={styles.actionText}>Call</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={handleWhatsApp}>
            <Text style={styles.actionIcon}>💬</Text>
            <Text style={styles.actionText}>WhatsApp</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, !lead.client.email && styles.actionButtonDisabled]}
            onPress={handleEmail}
            disabled={!lead.client.email}
          >
            <Text style={styles.actionIcon}>✉️</Text>
            <Text style={styles.actionText}>Email</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const InfoRow = ({ label, value }: { label: string; value: string }) => (
  <View style={styles.infoRow}>
    <Text style={styles.infoLabel}>{label}:</Text>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);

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
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  id: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  section: {
    backgroundColor: '#fff',
    padding: 16,
    marginTop: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  infoLabel: {
    fontSize: 14,
    color: '#6B7280',
    width: 100,
  },
  infoValue: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
    fontWeight: '500',
  },
  comments: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 16,
    fontStyle: 'italic',
  },
  commentInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#111827',
    marginBottom: 12,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  actions: {
    backgroundColor: '#fff',
    padding: 16,
    marginTop: 12,
    marginBottom: 24,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    alignItems: 'center',
    padding: 12,
  },
  actionButtonDisabled: {
    opacity: 0.4,
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 4,
  },
  actionText: {
    fontSize: 12,
    color: '#374151',
    fontWeight: '500',
  },
});
