import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  FlatList,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../App';
import { newsData } from '../data/mockData';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const newsCardWidth = width - 32;

  const renderNewsCard = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.8}
      style={styles.newsCard}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.cardDate}>{new Date(item.date).toLocaleDateString()}</Text>
      </View>
      <Text style={styles.newsTitle}>{item.title}</Text>
      <Text style={styles.newsDescription}>{item.description}</Text>
      <View style={styles.cardFooter}>
        <Text style={styles.readMore}>Read More →</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Welcome Section */}
      <View style={styles.welcomeSection}>
        <MaterialCommunityIcons
          name="city"
          size={40}
          color={COLORS.primary}
          style={styles.welcomeIcon}
        />
        <Text style={styles.welcomeText}>Welcome to Citypulse</Text>
        <Text style={styles.welcomeSubtext}>
          Stay connected with your city community
        </Text>
      </View>

      {/* Featured Section */}
      <View style={styles.sectionHeader}>
        <MaterialCommunityIcons
          name="newspaper"
          size={24}
          color={COLORS.primary}
        />
        <Text style={styles.sectionTitle}>Toledo City News</Text>
      </View>

      {/* News Cards */}
      <FlatList
        data={newsData}
        renderItem={renderNewsCard}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.newsList}
      />

      {/* Bottom Spacing */}
      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  welcomeSection: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  welcomeIcon: {
    marginBottom: 12,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  welcomeSubtext: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginLeft: 8,
  },
  newsList: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  newsCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  category: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.primary,
    backgroundColor: `${COLORS.primary}15`,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  cardDate: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
    lineHeight: 22,
  },
  newsDescription: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: 12,
  },
  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 10,
  },
  readMore: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
  bottomSpacing: {
    height: 20,
  },
});

export default HomeScreen;
