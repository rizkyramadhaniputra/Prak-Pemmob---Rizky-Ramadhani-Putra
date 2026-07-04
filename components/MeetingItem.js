import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const MeetingItem = ({ meeting }) => {
  return (
    <View style={styles.item}>
      <View style={styles.left}>
        <Text style={styles.courseName}>{meeting.courseName}</Text>
        <View style={styles.detailRow}>
          <Text style={styles.meetingNumber}>Pertemuan ke-{meeting.number}</Text>
          <Text style={styles.topic}> • {meeting.topic}</Text>
        </View>
      </View>
      <View style={styles.right}>
        <Text style={styles.date}>{meeting.date}</Text>
        <Text style={styles.code}>{meeting.courseCode}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 4,
    backgroundColor: '#fff',
    borderRadius: 10,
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
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  meetingNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0d6e6e',
  },
  topic: {
    fontSize: 14,
    color: '#4a5568',
  },
  right: {
    alignItems: 'flex-end',
  },
  date: {
    fontSize: 13,
    fontWeight: '500',
    color: '#0d6e6e',
  },
  code: {
    fontSize: 12,
    color: '#aaa',
    marginTop: 2,
  },
});

export default MeetingItem;