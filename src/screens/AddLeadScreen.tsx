import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { Input } from '../components/Input';
import { Picker } from '../components/Picker';
import { Button } from '../components/Button';
import apiService from '../services/api';
import { CreateLeadPayload } from '../types';

const schema = yup.object().shape({
  client_name: yup.string().required('Name is required').min(2, 'Name must be at least 2 characters'),
  mobile_number: yup
    .string()
    .required('Mobile number is required')
    .matches(/^[0-9]{10,12}$/, 'Mobile number must be 10-12 digits'),
  dial_code: yup.string().required('Dial code is required'),
  email: yup.string().email('Invalid email format').optional(),
  project_id: yup.number().required('Project is required').min(1, 'Please select a project'),
  source: yup.string().required('Source is required'),
  assignee_email: yup.string().required('Assignee is required'),
});

export const AddLeadScreen = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);

  const projects = apiService.getProjects();
  const agents = apiService.getAgents();
  const sources = apiService.getSources();

  const projectOptions = projects.map(p => ({ label: `${p.name} - ${p.builder}`, value: p.id }));
  const agentOptions = agents.map(a => ({ label: a.name, value: a.email }));
  const sourceOptions = sources.map(s => ({ label: s.charAt(0).toUpperCase() + s.slice(1), value: s }));

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateLeadPayload>({
    resolver: yupResolver(schema),
    defaultValues: {
      client_name: '',
      mobile_number: '',
      dial_code: '+971',
      email: '',
      project_id: 0,
      source: '',
      assignee_email: '',
    },
  });

  const onSubmit = async (data: CreateLeadPayload) => {
    setLoading(true);
    try {
      await apiService.createLead(data);
      Alert.alert('Success', 'Lead created successfully', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to create lead');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={styles.content}>
          <Text style={styles.title}>Add New Lead</Text>

          <Controller
            control={control}
            name="client_name"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Client Name *"
                value={value}
                onChangeText={onChange}
                placeholder="Enter client name"
                error={errors.client_name?.message}
              />
            )}
          />

          <View style={styles.row}>
            <View style={styles.dialCode}>
              <Controller
                control={control}
                name="dial_code"
                render={({ field: { onChange, value } }) => (
                  <Input
                    label="Code *"
                    value={value}
                    onChangeText={onChange}
                    placeholder="+971"
                    keyboardType="phone-pad"
                    error={errors.dial_code?.message}
                  />
                )}
              />
            </View>
            <View style={styles.mobileNumber}>
              <Controller
                control={control}
                name="mobile_number"
                render={({ field: { onChange, value } }) => (
                  <Input
                    label="Mobile Number *"
                    value={value}
                    onChangeText={onChange}
                    placeholder="Enter mobile number"
                    keyboardType="phone-pad"
                    error={errors.mobile_number?.message}
                  />
                )}
              />
            </View>
          </View>

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Email (Optional)"
                value={value}
                onChangeText={onChange}
                placeholder="Enter email"
                keyboardType="email-address"
                autoCapitalize="none"
                error={errors.email?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="project_id"
            render={({ field: { onChange, value } }) => (
              <Picker
                label="Project *"
                value={value}
                options={projectOptions}
                onValueChange={onChange}
                error={errors.project_id?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="source"
            render={({ field: { onChange, value } }) => (
              <Picker
                label="Source *"
                value={value}
                options={sourceOptions}
                onValueChange={onChange}
                error={errors.source?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="assignee_email"
            render={({ field: { onChange, value } }) => (
              <Picker
                label="Assign To *"
                value={value}
                options={agentOptions}
                onValueChange={onChange}
                error={errors.assignee_email?.message}
              />
            )}
          />

          <View style={styles.buttons}>
            <Button
              title="Create Lead"
              onPress={handleSubmit(onSubmit)}
              loading={loading}
            />
            <Button
              title="Cancel"
              onPress={() => navigation.goBack()}
              variant="secondary"
              style={styles.cancelButton}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  dialCode: {
    width: 80,
  },
  mobileNumber: {
    flex: 1,
  },
  buttons: {
    marginTop: 8,
  },
  cancelButton: {
    marginTop: 12,
  },
});
