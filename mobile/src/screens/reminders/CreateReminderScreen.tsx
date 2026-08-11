import React from 'react';

import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

function CreateReminderScreen({navigation}: any) {
  return (
    <View style={styles.container}>

      <ScrollView
        contentContainerStyle={styles.content}>

        <Text style={styles.title}>
          Create reminder
        </Text>

        <Text style={styles.subtitle}>
          Tell AwareMe what you want to remember
          and when it matters.
        </Text>

        <Text style={styles.label}>
          What do you need to remember?
        </Text>

        <TextInput
          style={styles.input}
          placeholder="e.g. Put clothes in the laundry"
          placeholderTextColor="#9CA3AF"
        />

        <Text style={styles.label}>
          When?
        </Text>

        <TextInput
          style={styles.input}
          placeholder="e.g. 6:30 PM"
          placeholderTextColor="#9CA3AF"
        />

        <Text style={styles.label}>
          Where?
        </Text>

        <TextInput
          style={styles.input}
          placeholder="e.g. Laundry area"
          placeholderTextColor="#9CA3AF"
        />

        <Text style={styles.label}>
          Context trigger
        </Text>

        <View style={styles.contextCard}>

          <Text style={styles.contextIcon}>
            📍
          </Text>

          <View style={styles.contextContent}>

            <Text style={styles.contextTitle}>
              When I'm nearby
            </Text>

            <Text style={styles.contextDescription}>
              Remind me when I enter the selected area.
            </Text>

          </View>

        </View>

        <View style={styles.contextCard}>

          <Text style={styles.contextIcon}>
            ⏰
          </Text>

          <View style={styles.contextContent}>

            <Text style={styles.contextTitle}>
              At a specific time
            </Text>

            <Text style={styles.contextDescription}>
              Remind me at the selected time.
            </Text>

          </View>

        </View>

      </ScrollView>

      <Pressable
        style={styles.button}
        onPress={() => navigation.goBack()}>

        <Text style={styles.buttonText}>
          Save reminder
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

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#17181C',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: '#6B7280',
    marginBottom: 24,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#17181C',
    marginTop: 16,
    marginBottom: 8,
  },

  input: {
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#17181C',
  },

  contextCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    marginBottom: 12,
  },

  contextIcon: {
    fontSize: 24,
    marginRight: 14,
  },

  contextContent: {
    flex: 1,
  },

  contextTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#17181C',
    marginBottom: 4,
  },

  contextDescription: {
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

export default CreateReminderScreen;