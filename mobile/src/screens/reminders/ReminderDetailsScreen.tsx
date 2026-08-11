import React from 'react';

import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

function ReminderDetailsScreen({navigation}: any) {
  return (
    <View style={styles.container}>

      <ScrollView
        contentContainerStyle={styles.content}>

        <View style={styles.iconContainer}>
          <Text style={styles.icon}>
            🧺
          </Text>
        </View>

        <Text style={styles.title}>
          Laundry
        </Text>

        <Text style={styles.description}>
          Put the clothes in the washing machine.
        </Text>

        <View style={styles.card}>

          <Text style={styles.label}>
            BEST TIME
          </Text>

          <Text style={styles.value}>
            6:30 PM
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.label}>
            LOCATION
          </Text>

          <Text style={styles.value}>
            Laundry area
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.label}>
            CONTEXT
          </Text>

          <Text style={styles.value}>
            Remind me when I am near the laundry area.
          </Text>

        </View>

        <View style={styles.statusCard}>

          <Text style={styles.statusDot}>
            ●
          </Text>

          <View style={styles.statusContent}>

            <Text style={styles.statusTitle}>
              Waiting for context
            </Text>

            <Text style={styles.statusText}>
              AwareMe will remind you at the appropriate
              moment.
            </Text>

          </View>

        </View>

      </ScrollView>

      <Pressable
        style={styles.button}
        onPress={() => navigation.goBack()}>

        <Text style={styles.buttonText}>
          Done
        </Text>

      </Pressable>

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
    paddingBottom: 100,
  },

  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: '#F1F2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  icon: {
    fontSize: 38,
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#17181C',
    marginBottom: 8,
  },

  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#6B7280',
    marginBottom: 28,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
  },

  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    color: '#9CA3AF',
    marginBottom: 7,
  },

  value: {
    fontSize: 16,
    color: '#17181C',
  },

  statusCard: {
    backgroundColor: '#F1F2FF',
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    marginTop: 12,
  },

  statusDot: {
    color: '#5B5FEF',
    fontSize: 18,
    marginRight: 12,
  },

  statusContent: {
    flex: 1,
  },

  statusTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#17181C',
    marginBottom: 4,
  },

  statusText: {
    fontSize: 13,
    lineHeight: 19,
    color: '#6B7280',
  },

  button: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 20,
    height: 54,
    borderRadius: 16,
    backgroundColor: '#5B5FEF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ReminderDetailsScreen;