import React from 'react';

import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

function CalendarScreen() {
  return (
    <View style={styles.container}>

      <ScrollView
        contentContainerStyle={styles.content}>

        <Text style={styles.title}>
          Calendar
        </Text>

        <Text style={styles.subtitle}>
          Your schedule for today.
        </Text>

        <View style={styles.dateCard}>

          <Text style={styles.day}>
            TUE
          </Text>

          <Text style={styles.date}>
            11
          </Text>

          <Text style={styles.month}>
            AUGUST
          </Text>

        </View>

        <Text style={styles.sectionTitle}>
          Today's events
        </Text>

        <View style={styles.eventCard}>

          <Text style={styles.time}>
            10:00 AM
          </Text>

          <View style={styles.eventContent}>

            <Text style={styles.eventTitle}>
              Team Meeting
            </Text>

            <Text style={styles.eventLocation}>
              📍 Office
            </Text>

          </View>

        </View>

        <View style={styles.eventCard}>

          <Text style={styles.time}>
            2:00 PM
          </Text>

          <View style={styles.eventContent}>

            <Text style={styles.eventTitle}>
              Project Discussion
            </Text>

            <Text style={styles.eventLocation}>
              📍 Conference Room
            </Text>

          </View>

        </View>

        <View style={styles.infoCard}>

          <Text style={styles.infoIcon}>
            📅
          </Text>

          <View style={styles.infoContent}>

            <Text style={styles.infoTitle}>
              Google Calendar
            </Text>

            <Text style={styles.infoText}>
              Your calendar will appear here once
              Google Calendar is connected.
            </Text>

          </View>

        </View>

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
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#17181C',
  },

  subtitle: {
    fontSize: 15,
    color: '#6B7280',
    marginTop: 6,
    marginBottom: 24,
  },

  dateCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    alignItems: 'center',
    marginBottom: 28,
  },

  day: {
    fontSize: 12,
    fontWeight: '700',
    color: '#5B5FEF',
    letterSpacing: 1,
  },

  date: {
    fontSize: 48,
    fontWeight: '700',
    color: '#17181C',
  },

  month: {
    fontSize: 12,
    color: '#9CA3AF',
    letterSpacing: 1,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#17181C',
    marginBottom: 12,
  },

  eventCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    marginBottom: 12,
  },

  time: {
    width: 72,
    fontSize: 13,
    fontWeight: '600',
    color: '#5B5FEF',
  },

  eventContent: {
    flex: 1,
  },

  eventTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#17181C',
    marginBottom: 5,
  },

  eventLocation: {
    fontSize: 13,
    color: '#6B7280',
  },

  infoCard: {
    backgroundColor: '#F1F2FF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    marginTop: 20,
  },

  infoIcon: {
    fontSize: 24,
    marginRight: 12,
  },

  infoContent: {
    flex: 1,
  },

  infoTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#17181C',
    marginBottom: 4,
  },

  infoText: {
    fontSize: 13,
    lineHeight: 19,
    color: '#6B7280',
  },
});

export default CalendarScreen;