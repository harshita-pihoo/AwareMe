import React from 'react';

import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

function DevicesScreen() {
  return (
    <View style={styles.container}>

      <ScrollView
        contentContainerStyle={styles.content}>

        <Text style={styles.title}>
          Devices
        </Text>

        <Text style={styles.subtitle}>
          Connected devices that help AwareMe
          understand your surroundings.
        </Text>

        <View style={styles.deviceCard}>

          <View style={styles.deviceIcon}>
            <Text style={styles.icon}>
              📡
            </Text>
          </View>

          <View style={styles.deviceContent}>

            <Text style={styles.deviceTitle}>
              AwareMe Hub
            </Text>

            <Text style={styles.deviceStatus}>
              ● Connected
            </Text>

            <Text style={styles.deviceLocation}>
              Living room
            </Text>

          </View>

          <Text style={styles.arrow}>
            ›
          </Text>

        </View>

        <View style={styles.deviceCard}>

          <View style={styles.deviceIcon}>
            <Text style={styles.icon}>
              📱
            </Text>
          </View>

          <View style={styles.deviceContent}>

            <Text style={styles.deviceTitle}>
              Phone
            </Text>

            <Text style={styles.deviceStatus}>
              ● Connected
            </Text>

            <Text style={styles.deviceLocation}>
              With you
            </Text>

          </View>

          <Text style={styles.arrow}>
            ›
          </Text>

        </View>

        <View style={styles.deviceCard}>

          <View style={styles.deviceIcon}>
            <Text style={styles.icon}>
              📍
            </Text>
          </View>

          <View style={styles.deviceContent}>

            <Text style={styles.deviceTitle}>
              Location Services
            </Text>

            <Text style={styles.deviceStatus}>
              ● Available
            </Text>

            <Text style={styles.deviceLocation}>
              Outdoor positioning
            </Text>

          </View>

          <Text style={styles.arrow}>
            ›
          </Text>

        </View>

        <Pressable style={styles.addButton}>

          <Text style={styles.addButtonText}>
            + Add device
          </Text>

        </Pressable>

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
    lineHeight: 22,
    color: '#6B7280',
    marginTop: 6,
    marginBottom: 28,
  },

  deviceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },

  deviceIcon: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: '#F1F2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  icon: {
    fontSize: 24,
  },

  deviceContent: {
    flex: 1,
  },

  deviceTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#17181C',
    marginBottom: 4,
  },

  deviceStatus: {
    fontSize: 13,
    color: '#5B5FEF',
    marginBottom: 3,
  },

  deviceLocation: {
    fontSize: 13,
    color: '#6B7280',
  },

  arrow: {
    fontSize: 28,
    color: '#9CA3AF',
  },

  addButton: {
    height: 54,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#5B5FEF',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  addButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#5B5FEF',
  },
});

export default DevicesScreen;