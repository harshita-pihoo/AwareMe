import React from 'react';

import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

function WelcomeScreen({onContinue}: any) {
  return (
    <View style={styles.container}>

      <View style={styles.content}>

        <Text style={styles.logo}>
          AwareMe
        </Text>

        <Text style={styles.title}>
          Remember at the right moment.
        </Text>

        <Text style={styles.subtitle}>
          Context-aware reminders that fit into
          your everyday life.
        </Text>

      </View>

      <Pressable
        style={styles.button}
        onPress={onContinue}>

        <Text style={styles.buttonText}>
          Continue
        </Text>

      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
    padding: 24,
    justifyContent: 'space-between',
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    fontSize: 26,
    fontWeight: '700',
    color: '#5B5FEF',
    marginBottom: 28,
  },

  title: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '700',
    color: '#17181C',
    textAlign: 'center',
    marginBottom: 16,
  },

  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#6B7280',
    textAlign: 'center',
    maxWidth: 320,
  },

  button: {
    height: 56,
    borderRadius: 16,
    backgroundColor: '#5B5FEF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default WelcomeScreen;