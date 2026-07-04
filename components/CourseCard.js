import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const CourseCard = ({ course }) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.code}>{course.code}</Text>
        <View style={styles.creditsBadge}>
          <Text style={styles.creditsText}>{course.credits} SKS</Text>
        </View>
      </View>
      <Text style={styles.name}>{course.name}</Text>
      <View style={styles.lecturerRow}>
        <Ionicons name="person-circle-outline" size={18} color="#0d6e6e" />
        <Text style={styles.lecturer}>{course.lecturer}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    borderLeftWidth: 4,
    borderLeftColor: '#0d6e6e',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  code: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0d6e6e',
    letterSpacing: 0.5,
  },
  creditsBadge: {
    backgroundColor: '#e0f2f1',
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 12,
  },
  creditsText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0d6e6e',
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e2a3a',
    marginBottom: 6,
  },
  lecturerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lecturer: {
    fontSize: 14,
    color: '#4a5568',
    marginLeft: 6,
  },
});

export default CourseCard;