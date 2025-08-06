import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Chip,
  Button,
  Searchbar,
  SegmentedButtons,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '@/constants/theme';
import { mockTrips } from '@/services/mockData';
import { Trip } from '@/types';

export default function TripsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  }, []);

  const getStatusColor = (status: Trip['status']) => {
    switch (status) {
      case 'confirmed':
        return colors.success;
      case 'pending':
        return colors.warning;
      case 'cancelled':
        return colors.error;
      case 'completed':
        return colors.info;
      default:
        return colors.textSecondary;
    }
  };

  const getStatusLabel = (status: Trip['status']) => {
    switch (status) {
      case 'confirmed':
        return 'Confirmada';
      case 'pending':
        return 'Pendente';
      case 'cancelled':
        return 'Cancelada';
      case 'completed':
        return 'Concluída';
      default:
        return 'Desconhecido';
    }
  };

  const filteredTrips = mockTrips.filter(trip => {
    const matchesSearch = trip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         trip.destination.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || trip.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const renderTripCard = (trip: Trip) => (
    <Card key={trip.id} style={styles.tripCard}>
      <Card.Content>
        <View style={styles.tripHeader}>
          <View style={styles.tripTitleContainer}>
            <Title style={styles.tripTitle}>{trip.title}</Title>
            <Chip
              style={[styles.statusChip, { backgroundColor: getStatusColor(trip.status) + '20' }]}
              textStyle={[styles.statusText, { color: getStatusColor(trip.status) }]}
            >
              {getStatusLabel(trip.status)}
            </Chip>
          </View>
        </View>

        <View style={styles.tripDetails}>
          <View style={styles.detailRow}>
            <MaterialIcons name="place" size={16} color={colors.textSecondary} />
            <Paragraph style={styles.detailText}>{trip.destination}</Paragraph>
          </View>
          
          <View style={styles.detailRow}>
            <MaterialIcons name="calendar-today" size={16} color={colors.textSecondary} />
            <Paragraph style={styles.detailText}>
              {new Date(trip.startDate).toLocaleDateString('pt-BR')} - {new Date(trip.endDate).toLocaleDateString('pt-BR')}
            </Paragraph>
          </View>

          <View style={styles.detailRow}>
            <MaterialIcons name="attach-money" size={16} color={colors.textSecondary} />
            <Paragraph style={styles.detailText}>
              R$ {trip.totalValue.toLocaleString('pt-BR')} 
              {trip.paidValue < trip.totalValue && (
                <Paragraph style={styles.pendingAmount}>
                  {' '}(Pago: R$ {trip.paidValue.toLocaleString('pt-BR')})
                </Paragraph>
              )}
            </Paragraph>
          </View>
        </View>

        <Paragraph style={styles.tripDescription} numberOfLines={2}>
          {trip.description}
        </Paragraph>

        <View style={styles.tripActions}>
          <Button
            mode="outlined"
            style={styles.actionButton}
            onPress={() => console.log('Ver detalhes:', trip.id)}
          >
            Ver Detalhes
          </Button>
          
          {trip.status === 'pending' && (
            <Button
              mode="contained"
              style={styles.actionButton}
              onPress={() => console.log('Confirmar:', trip.id)}
            >
              Confirmar
            </Button>
          )}
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Title style={styles.screenTitle}>Minhas Viagens</Title>
        <Paragraph style={styles.screenSubtitle}>
          Gerencie todas as suas viagens
        </Paragraph>
      </View>

      <View style={styles.filtersContainer}>
        <Searchbar
          placeholder="Buscar viagens..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />

        <SegmentedButtons
          value={filterStatus}
          onValueChange={setFilterStatus}
          buttons={[
            { value: 'all', label: 'Todas' },
            { value: 'confirmed', label: 'Confirmadas' },
            { value: 'pending', label: 'Pendentes' },
            { value: 'completed', label: 'Concluídas' },
          ]}
          style={styles.segmentedButtons}
        />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {filteredTrips.length > 0 ? (
          filteredTrips.map(renderTripCard)
        ) : (
          <Card style={styles.emptyCard}>
            <Card.Content style={styles.emptyContent}>
              <MaterialIcons name="flight-takeoff" size={64} color={colors.textSecondary} />
              <Title style={styles.emptyTitle}>Nenhuma viagem encontrada</Title>
              <Paragraph style={styles.emptyText}>
                {searchQuery || filterStatus !== 'all' 
                  ? 'Tente ajustar os filtros de busca'
                  : 'Suas viagens aparecerão aqui'
                }
              </Paragraph>
            </Card.Content>
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: 16,
    paddingBottom: 8,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
  },
  screenSubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: 4,
  },
  filtersContainer: {
    padding: 16,
    paddingTop: 8,
  },
  searchbar: {
    marginBottom: 16,
    elevation: 2,
  },
  segmentedButtons: {
    marginBottom: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingTop: 8,
    paddingBottom: 100,
  },
  tripCard: {
    marginBottom: 16,
    elevation: 3,
  },
  tripHeader: {
    marginBottom: 12,
  },
  tripTitleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  tripTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    flex: 1,
    marginRight: 12,
  },
  statusChip: {
    alignSelf: 'flex-start',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  tripDetails: {
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailText: {
    marginLeft: 8,
    fontSize: 14,
    color: colors.text,
  },
  pendingAmount: {
    color: colors.warning,
    fontWeight: '600',
  },
  tripDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 16,
    lineHeight: 20,
  },
  tripActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  emptyCard: {
    marginTop: 32,
    elevation: 2,
  },
  emptyContent: {
    alignItems: 'center',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textSecondary,
    marginTop: 16,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 8,
  },
});