import React from 'react';
import { SafeAreaView, View, Text, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { allMeetings } from '../data/courses';
import MeetingItem from '../components/MeetingItem';

const MeetingListScreen = () => {
  const ItemSeparator = () => <View style={styles.separator} />;

  const ListHeader = () => (
    <View style={styles.listHeader}>
      <Text style={styles.listHeaderTitle}>📅 Daftar Pertemuan</Text>
      <Text style={styles.listHeaderSubtitle}>
        Total {allMeetings.length} pertemuan
      </Text>
    </View>
  );

  const ListEmpty = () => (
    <View style={styles.empty}>
      <Ionicons name="calendar-clear-outline" size={48} color="#ccc" />
      <Text style={styles.emptyText}>Belum ada pertemuan</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={allMeetings}
        renderItem={({ item }) => <MeetingItem meeting={item} />}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={ItemSeparator}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={ListEmpty}
        contentContainerStyle={styles.flatListContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  flatListContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  listHeader: {
    paddingVertical: 16,
    paddingHorizontal: 4,
  },
  listHeaderTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1e2a3a',
  },
  listHeaderSubtitle: {
    fontSize: 14,
    color: '#4a5568',
    marginTop: 2,
  },
  separator: {
    height: 1,
    backgroundColor: '#e2e8f0',
    marginHorizontal: 4,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    color: '#bbb',
    marginTop: 12,
  },
});

export default MeetingListScreen;