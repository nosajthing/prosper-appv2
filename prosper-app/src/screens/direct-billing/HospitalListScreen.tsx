import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Screen } from '../../components/layout/Screen';
import { Header } from '../../components/layout/Header';
import { Icon } from '../../components/common/Icon';
import { useLanguage, useInsurance } from '../../context/AppContext';
import { colors, spacing, borderRadius, shadows, typography } from '../../theme';
import { HomeStackParamList } from '../../navigation/types';
import { Hospital } from '../../types';

type NavigationProp = NativeStackNavigationProp<HomeStackParamList>;

type FilterType = 'all' | 'preferred' | 'nearby';

export const HospitalListScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { t, isZh } = useLanguage();
  const { hospitals, favoriteHospitals, toggleFavoriteHospital } = useInsurance();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filteredHospitals = useMemo(() => {
    let result = hospitals;

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(h =>
        h.name.toLowerCase().includes(query) ||
        h.nameEn.toLowerCase().includes(query) ||
        h.address.toLowerCase().includes(query) ||
        h.addressEn.toLowerCase().includes(query)
      );
    }

    // Apply category filter
    switch (activeFilter) {
      case 'preferred':
        result = result.filter(h => h.isPreferred);
        break;
      case 'nearby':
        result = [...result].sort((a, b) =>
          parseFloat(a.distance) - parseFloat(b.distance)
        );
        break;
    }

    return result;
  }, [hospitals, searchQuery, activeFilter]);

  const isFavorite = (hospitalId: string): boolean => {
    return favoriteHospitals.some(h => h.id === hospitalId);
  };

  const handleHospitalPress = (hospital: Hospital) => {
    navigation.navigate('HospitalDetail', { hospitalId: hospital.id });
  };

  const renderHospitalCard = ({ item: hospital }: { item: Hospital }) => (
    <TouchableOpacity
      style={styles.hospitalCard}
      onPress={() => handleHospitalPress(hospital)}
    >
      <View style={styles.hospitalHeader}>
        <View style={styles.hospitalInfo}>
          <Text style={styles.hospitalName} numberOfLines={1}>
            {isZh ? hospital.name : hospital.nameEn}
          </Text>
          <View style={styles.hospitalMeta}>
            <View style={styles.hospitalDistance}>
              <Icon name="location" size={14} color={colors.textSecondary} />
              <Text style={styles.hospitalDistanceText}>{hospital.distance}</Text>
            </View>
            <View style={[
              styles.hospitalType,
              hospital.type === 'private' && styles.hospitalTypePrivate,
            ]}>
              <Text style={[
                styles.hospitalTypeText,
                hospital.type === 'private' && styles.hospitalTypeTextPrivate,
              ]}>
                {hospital.type === 'public' ? '公立' : '私立'}
              </Text>
            </View>
          </View>
        </View>
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => toggleFavoriteHospital(hospital.id)}
        >
          <Icon
            name={isFavorite(hospital.id) ? 'heart' : 'heart-outline'}
            size={24}
            color={isFavorite(hospital.id) ? colors.error : colors.textTertiary}
          />
        </TouchableOpacity>
      </View>

      <Text style={styles.hospitalAddress} numberOfLines={2}>
        {isZh ? hospital.address : hospital.addressEn}
      </Text>

      <View style={styles.hospitalTags}>
        {(isZh ? hospital.tags : hospital.tagsEn).slice(0, 3).map((tag, index) => (
          <View key={index} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>

      {hospital.isPreferred && (
        <View style={styles.preferredBadge}>
          <Icon name="star" size={12} color={colors.warning} />
          <Text style={styles.preferredText}>
            {isZh ? '优选医院' : 'Preferred'}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );

  const filters: { key: FilterType; label: string }[] = [
    { key: 'all', label: t('directBilling.allHospitals') },
    { key: 'preferred', label: t('directBilling.preferredHospitals') },
    { key: 'nearby', label: t('directBilling.nearbyHospitals') },
  ];

  return (
    <Screen>
      <Header title={t('directBilling.title')} showBack />

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Icon name="search" size={20} color={colors.textTertiary} />
          <TextInput
            style={styles.searchInput}
            placeholder={t('directBilling.searchHospital')}
            placeholderTextColor={colors.textTertiary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Icon name="close" size={18} color={colors.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        {filters.map((filter) => (
          <TouchableOpacity
            key={filter.key}
            style={[
              styles.filterTab,
              activeFilter === filter.key && styles.filterTabActive,
            ]}
            onPress={() => setActiveFilter(filter.key)}
          >
            <Text style={[
              styles.filterText,
              activeFilter === filter.key && styles.filterTextActive,
            ]}>
              {filter.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Hospital List */}
      <FlatList
        data={filteredHospitals}
        keyExtractor={(item) => item.id}
        renderItem={renderHospitalCard}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Icon name="hospital-building" size={64} color={colors.textTertiary} />
            <Text style={styles.emptyText}>{t('common.noData')}</Text>
          </View>
        )}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  searchContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.white,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    height: 44,
    gap: spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: typography.fontSize.md,
    color: colors.textPrimary,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.sm,
  },
  filterTab: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.background,
  },
  filterTabActive: {
    backgroundColor: colors.primary,
  },
  filterText: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    fontWeight: typography.fontWeight.medium,
  },
  filterTextActive: {
    color: colors.white,
  },
  listContent: {
    padding: spacing.lg,
  },
  separator: {
    height: spacing.md,
  },
  hospitalCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    ...shadows.sm,
  },
  hospitalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  hospitalInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  hospitalName: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  hospitalMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  hospitalDistance: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  hospitalDistanceText: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
  },
  hospitalType: {
    backgroundColor: colors.infoBg,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.xs,
  },
  hospitalTypePrivate: {
    backgroundColor: colors.warningBg,
  },
  hospitalTypeText: {
    fontSize: typography.fontSize.xs,
    color: colors.info,
    fontWeight: typography.fontWeight.medium,
  },
  hospitalTypeTextPrivate: {
    color: colors.warning,
  },
  favoriteButton: {
    padding: spacing.xs,
  },
  hospitalAddress: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  hospitalTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  tag: {
    backgroundColor: colors.background,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.xs,
  },
  tagText: {
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
  },
  preferredBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.warningBg,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.xs,
    gap: 4,
  },
  preferredText: {
    fontSize: typography.fontSize.xs,
    color: colors.warning,
    fontWeight: typography.fontWeight.medium,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing['4xl'],
  },
  emptyText: {
    fontSize: typography.fontSize.md,
    color: colors.textTertiary,
    marginTop: spacing.lg,
  },
});
