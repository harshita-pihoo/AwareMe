import React from 'react';

import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

function ProfileScreen({onLogout}: any) {
  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>

        <Text style={styles.title}>
          Profile
        </Text>

        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              A
            </Text>
          </View>

          <View style={styles.profileInfo}>
            <Text style={styles.name}>
              AwareMe User
            </Text>

            <Text style={styles.email}>
              user@example.com
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          Preferences
        </Text>

        <View style={styles.optionCard}>
          <Text style={styles.optionIcon}>
            🔔
          </Text>

          <View style={styles.optionContent}>
            <Text style={styles.optionTitle}>
              Notifications
            </Text>

            <Text style={styles.optionDescription}>
              Manage reminder notifications
            </Text>
          </View>

          <Text style={styles.arrow}>
            ›
          </Text>
        </View>

        <View style={styles.optionCard}>
          <Text style={styles.optionIcon}>
            📍
          </Text>

          <View style={styles.optionContent}>
            <Text style={styles.optionTitle}>
              Location
            </Text>

            <Text style={styles.optionDescription}>
              Manage location-based reminders
            </Text>
          </View>

          <Text style={styles.arrow}>
            ›
          </Text>
        </View>

        <View style={styles.optionCard}>
          <Text style={styles.optionIcon}>
            📅
          </Text>

          <View style={styles.optionContent}>
            <Text style={styles.optionTitle}>
              Calendar
            </Text>

            <Text style={styles.optionDescription}>
              Google Calendar connection
            </Text>
          </View>

          <Text style={styles.arrow}>
            ›
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          Account
        </Text>

        <View style={styles.optionCard}>
          <Text style={styles.optionIcon}>
            ⚙️
          </Text>

          <View style={styles.optionContent}>
            <Text style={styles.optionTitle}>
              Settings
            </Text>

            <Text style={styles.optionDescription}>
              App preferences and permissions
            </Text>
          </View>

          <Text style={styles.arrow}>
            ›
          </Text>
        </View>

        <Pressable
          style={styles.logoutButton}
          onPress={onLogout}>

          <Text style={styles.logoutText}>
            Log out
          </Text>

        </Pressable>

        <Text style={styles.version}>
          AwareMe · Prototype v1.0
        </Text>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },

  content: {
    padding: 20,
    paddingTop: 24,
    paddingBottom: 40,
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#17181C',
    marginBottom: 24,
  },

  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: '#F1F2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },

  avatarText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#5B5FEF',
  },

  profileInfo: {
    flex: 1,
  },

  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#17181C',
    marginBottom: 5,
  },

  email: {
    fontSize: 14,
    color: '#6B7280',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#17181C',
    marginBottom: 12,
  },

  optionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  optionIcon: {
    fontSize: 23,
    marginRight: 14,
  },

  optionContent: {
    flex: 1,
  },

  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#17181C',
    marginBottom: 4,
  },

  optionDescription: {
    fontSize: 13,
    color: '#6B7280',
  },

  arrow: {
    fontSize: 26,
    color: '#9CA3AF',
  },

  logoutButton: {
    height: 54,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
  },

  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#D64545',
  },

  version: {
    textAlign: 'center',
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 24,
  },
});

export default ProfileScreen;