import React from 'react';

import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

function HomeScreen() {
  return (
    <View style={styles.container}>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>

        <Text style={styles.greeting}>
          Good morning 👋
        </Text>

        <Text style={styles.date}>
          Tuesday, August 11
        </Text>

        <Text style={styles.title}>
          What's happening today?
        </Text>

        <View style={styles.weatherCard}>

          <View>
            <Text style={styles.weatherLabel}>
              WEATHER
            </Text>

            <Text style={styles.temperature}>
              28°
            </Text>

            <Text style={styles.weatherDescription}>
              Partly cloudy
            </Text>
          </View>

          <Text style={styles.weatherIcon}>
            ☀️
          </Text>

        </View>

        <Text style={styles.sectionTitle}>
          Today's schedule
        </Text>

        <View style={styles.eventCard}>

          <Text style={styles.eventTime}>
            10:00 AM
          </Text>

          <Text style={styles.eventTitle}>
            Team Meeting
          </Text>

          <Text style={styles.eventLocation}>
            📍 Office
          </Text>

        </View>

        <Text style={styles.sectionTitle}>
          Context reminders
        </Text>

        <View style={styles.reminderCard}>

          <Text style={styles.reminderIcon}>
            🧺
          </Text>

          <View style={styles.reminderContent}>

            <Text style={styles.reminderTitle}>
              Laundry
            </Text>

            <Text style={styles.reminderDescription}>
              Best time: 6:30 PM
            </Text>

            <Text style={styles.reminderContext}>
              Waiting for you near the laundry area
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
    paddingBottom: 40,
  },

  greeting: {
    fontSize: 16,
    color: '#6B7280',
  },

  date: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 6,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#17181C',
    marginTop: 28,
    marginBottom: 20,
  },

  weatherCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 28,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  weatherLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9CA3AF',
    letterSpacing: 1,
  },

  temperature: {
    fontSize: 42,
    fontWeight: '700',
    color: '#17181C',
    marginTop: 2,
  },

  weatherDescription: {
    fontSize: 14,
    color: '#6B7280',
  },

  weatherIcon: {
    fontSize: 48,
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
    marginBottom: 28,
  },

  eventTime: {
    fontSize: 13,
    fontWeight: '600',
    color: '#5B5FEF',
    marginBottom: 6,
  },

  eventTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#17181C',
    marginBottom: 6,
  },

  eventLocation: {
    fontSize: 14,
    color: '#6B7280',
  },

  reminderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
  },

  reminderIcon: {
    fontSize: 28,
    marginRight: 14,
  },

  reminderContent: {
    flex: 1,
  },

  reminderTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#17181C',
    marginBottom: 5,
  },

  reminderDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 5,
  },

  reminderContext: {
    fontSize: 13,
    color: '#5B5FEF',
  },
});

export default HomeScreen;