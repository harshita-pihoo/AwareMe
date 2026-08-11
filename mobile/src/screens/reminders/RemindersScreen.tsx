import React from 'react';

import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

function RemindersScreen({navigation}: any) {
  const reminders = [
    {
      id: '1',
      title: 'Laundry',
      time: '6:30 PM',
      location: 'Laundry area',
      icon: '🧺',
    },
    {
      id: '2',
      title: 'Study',
      time: '7:00 PM',
      location: 'Desk',
      icon: '📚',
    },
    {
      id: '3',
      title: 'Take medicine',
      time: '8:00 PM',
      location: 'Home',
      icon: '💊',
    },
    {
      id: '4',
      title: 'Buy groceries',
      time: '5:00 PM',
      location: 'Supermarket',
      icon: '🛒',
    },
  ];

  return (
    <View style={styles.container}>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>

        <Text style={styles.title}>
          Reminders
        </Text>

        <Text style={styles.subtitle}>
          Things AwareMe is keeping track of for you.
        </Text>

        {reminders.map(reminder => (
          <Pressable
            key={reminder.id}
            style={styles.card}
            onPress={() =>
              navigation.navigate('ReminderDetails')
            }>

            <View style={styles.iconContainer}>
              <Text style={styles.icon}>
                {reminder.icon}
              </Text>
            </View>

            <View style={styles.cardContent}>

              <Text style={styles.cardTitle}>
                {reminder.title}
              </Text>

              <Text style={styles.cardTime}>
                Today · {reminder.time}
              </Text>

              <Text style={styles.cardContext}>
                {reminder.location}
              </Text>

            </View>

            <Text style={styles.arrow}>
              ›
            </Text>

          </Pressable>
        ))}

      </ScrollView>

      <Pressable
        style={styles.addButton}
        onPress={() =>
          navigation.navigate('CreateReminder')
        }>

        <Text style={styles.addButtonText}>
          + Add reminder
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
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 120,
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
    marginBottom: 28,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#F1F2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  icon: {
    fontSize: 24,
  },

  cardContent: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#17181C',
    marginBottom: 5,
  },

  cardTime: {
    fontSize: 14,
    color: '#5B5FEF',
    marginBottom: 4,
  },

  cardContext: {
    fontSize: 13,
    color: '#6B7280',
  },

  arrow: {
    fontSize: 28,
    color: '#9CA3AF',
  },

  addButton: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 76,
    height: 54,
    borderRadius: 16,
    backgroundColor: '#5B5FEF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  addButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default RemindersScreen;