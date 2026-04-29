import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  FlatList,
  TouchableOpacity,
  SectionList,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../App';
import { eventsData } from '../data/mockData';

const EventsScreen = () => {
  const getCategoryColor = (category) => {
    const colors = {
      Festival: '#ec4899',
      Fitness: '#f59e0b',
      Networking: '#3b82f6',
      Arts: '#8b5cf6',
      Food: '#f97316',
    };
    return colors[category] || COLORS.primary;
  };

  const getCategoryIcon = (category) => {
    const icons = {
      Festival: 'party-popper',
      Fitness: 'dumbbell',
      Networking: 'handshake',
      Arts: 'palette',
      Food: 'silverware-fork-knife',
    };
    return icons[category] || 'calendar';
  };

  const renderEventCard = ({ item }) => {
    const categoryColor = getCategoryColor(item.category);
    const categoryIcon = getCategoryIcon(item.category);
    const eventDate = new Date(item.date);
    const today = new Date();
    const isUpcoming = eventDate >= today;

    return (
      <TouchableOpacity
        activeOpacity={0.7}
        style={[
          styles.eventCard,
          !isUpcoming && styles.eventCardPast,
        ]}
      >
        <View style={styles.eventCardLeft}>
          <View
            style={[
              styles.dateBox,
              { backgroundColor: `${categoryColor}20` },
            ]}
          >
            <Text
              style={[
                styles.dateDay,
                { color: categoryColor },
              ]}
            >
              {eventDate.getDate()}
            </Text>
            <Text
              style={[
                styles.dateMonth,
                { color: categoryColor },
              ]}
            >
              {eventDate.toLocaleString('default', { month: 'short' })}
            </Text>
          </View>

          <View style={styles.eventCardContent}>
            <View style={styles.categoryBadge}>
              <MaterialCommunityIcons
                name={categoryIcon}
                size={12}
                color={categoryColor}
                style={styles.categoryIcon}
              />
              <Text
                style={[
                  styles.categoryText,
                  { color: categoryColor },
                ]}
              >
                {item.category}
              </Text>
            </View>

            <Text style={styles.eventTitle}>{item.title}</Text>

            <View style={styles.eventMeta}>
              <MaterialCommunityIcons
                name="clock"
                size={13}
                color={COLORS.textSecondary}
                style={styles.metaIcon}
              />
              <Text style={styles.metaText}>{item.time}</Text>
            </View>

            <View style={styles.eventMeta}>
              <MaterialCommunityIcons
                name="map-marker"
                size={13}
                color={COLORS.textSecondary}
                style={styles.metaIcon}
              />
              <Text style={styles.metaText}>{item.location}</Text>
            </View>

            <View style={styles.attendeesContainer}>
              <MaterialCommunityIcons
                name="account-multiple"
                size={13}
                color={COLORS.textSecondary}
                style={styles.metaIcon}
              />
              <Text style={styles.attendeesText}>
                {item.attendees.toLocaleString()} people interested
              </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.interestButton,
            { backgroundColor: `${categoryColor}20` },
          ]}
        >
          <MaterialCommunityIcons
            name="heart-outline"
            size={18}
            color={categoryColor}
          />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={eventsData}
        renderItem={renderEventCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.headerSection}>
            <Text style={styles.headerText}>
              {eventsData.length} Upcoming Events
            </Text>
            <TouchableOpacity style={styles.filterButton}>
              <MaterialCommunityIcons
                name="filter-variant"
                size={18}
                color={COLORS.primary}
              />
              <Text style={styles.filterButtonText}>Filter</Text>
            </TouchableOpacity>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons
              name="calendar-blank"
              size={48}
              color={COLORS.textSecondary}
              style={styles.emptyIcon}
            />
            <Text style={styles.emptyText}>No events found</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingVertical: 8,
  },
  headerText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
  },
  filterButton: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: `${COLORS.primary}15`,
  },
  filterButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
    marginLeft: 4,
  },
  eventCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  eventCardPast: {
    opacity: 0.6,
  },
  eventCardLeft: {
    flex: 1,
    flexDirection: 'row',
  },
  dateBox: {
    width: 56,
    height: 56,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  dateDay: {
    fontSize: 16,
    fontWeight: '700',
  },
  dateMonth: {
    fontSize: 10,
    fontWeight: '600',
  },
  eventCardContent: {
    flex: 1,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  categoryIcon: {
    marginRight: 4,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  eventTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 6,
    lineHeight: 18,
  },
  eventMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  metaIcon: {
    marginRight: 4,
  },
  metaText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  attendeesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  attendeesText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  interestButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
});

export default EventsScreen;
