import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function App() {
  // Track the current count value.
  const [count, setCount] = useState<number>(0);

  const incrementCount = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const decrementCount = () => {
    // Keep the counter from going below zero.
    setCount((prevCount) => Math.max(0, prevCount - 1));
  };

  const resetCount = () => {
    setCount(0);
  };

  // Show encouraging feedback based on progress.
  const progressMessage = useMemo(
    () => (count < 10 ? 'Keep Going! 🚀' : 'Awesome! 🎉'),
    [count],
  );

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <Text style={styles.title}>Counter App</Text>
      <Text style={styles.counterValue}>{count}</Text>
      <Text style={styles.message}>{progressMessage}</Text>

      <View style={styles.buttonRow}>
        <Pressable style={[styles.button, styles.incrementButton]} onPress={incrementCount}>
          <Text style={styles.buttonText}>+</Text>
        </Pressable>

        <Pressable style={[styles.button, styles.decrementButton]} onPress={decrementCount}>
          <Text style={styles.buttonText}>-</Text>
        </Pressable>

        <Pressable style={[styles.button, styles.resetButton]} onPress={resetCount}>
          <Text style={styles.buttonText}>Reset</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f7ff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 12,
  },
  counterValue: {
    fontSize: 74,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 10,
  },
  message: {
    fontSize: 16,
    color: '#334155',
    marginBottom: 32,
    fontWeight: '500',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  button: {
    minWidth: 90,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0f172a',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 3,
  },
  incrementButton: {
    backgroundColor: '#22c55e',
  },
  decrementButton: {
    backgroundColor: '#f59e0b',
  },
  resetButton: {
    backgroundColor: '#3b82f6',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
  },
});
