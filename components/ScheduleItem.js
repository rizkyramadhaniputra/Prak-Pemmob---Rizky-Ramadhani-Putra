import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ScheduleItem = ({ item }) => {
  return (
    <View style={styles.item}>
      <View style={styles.left}>
        <Text style={styles.courseName}>{item.courseName}</Text>
        <Text style={styles.code}>{item.courseCode}</Text>
      </View>
      <View style={styles.right}>
        <View style={styles.row}>
          <Ionicons name="location-outline" size={14} color="#4a5568" />
          <Text style={styles.room}>{item.room}</Text>
        </View>
        <View style={styles.row}>
          <Ionicons name="time-outline" size={14} color="#4a5568" />
          <Text style={styles.time}>{item.start} – {item.end}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  left: {
    flex: 1,
    marginRight: 12,
  },
  courseName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e2a3a',
  },
  code: {
    fontSize: 13,
    color: '#999',
    marginTop: 2,
  },
  right: {
    alignItems: 'flex-end',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  room: {
    fontSize: 14,
    color: '#4a5568',
    marginLeft: 4,
  },
  time: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0d6e6e',
    marginLeft: 4,
  },
});

export default ScheduleItem;