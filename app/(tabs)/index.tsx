import React from 'react';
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
  Button,
  Chip,
  Avatar,
  Divider,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuth } from '@/hooks/useAuth';
import { colors } from '@/constants/theme';
import { mockTrips, mockPendencies, mockNotifications } from '@/services/mockData';

export default function DashboardScreen() {
  const { user } = useAuth();
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  }, []);

  const upcomingTrips = mockTrips.filter(trip => 
    new Date(trip.startDate) > new Date() && trip.status === 'confirmed'
  );

  const pendingPayments = mockPendencies.filter(p => p.type === 'payment');
  const unreadNotifications = mockNotifications.filter(n => !n.read);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.header}>
          <View style={styles.welcomeContainer}>
            <Title style={styles.welcomeTitle}>
              Olá, {user?.name?.split(' ')[0]}! 👋
            </Title>
            <Paragraph style={styles.welcomeSubtitle}>
              Aqui está um resumo das suas viagens
            </Paragraph>
          </View>
          <Avatar.Icon
            size={50}
            icon="account"
            style={styles.avatar}
          />
        </View>

        <View style={styles.statsContainer}>
          <Card style={styles.statCard}>
            <Card.Content style={styles.statContent}>
              <MaterialIcons name="flight" size={24} color={colors.primary} />
              <Title style={styles.statNumber}>{upcomingTrips.length}</Title>
              <Paragraph style={styles.statLabel}>Próximas Viagens</Paragraph>
            </Card.Content>
          </Card>

          <Card style={styles.statCard}>
            <Card.Content style={styles.statContent}>
              <MaterialIcons name="warning" size={24} color={colors.warning} />
              <Title style={styles.statNumber}>{pendingPayments.length}</Title>
              <Paragraph style={styles.statLabel}>Pendências</Paragraph>
            </Card.Content>
          </Card>

          <Card style={styles.statCard}>
            <Card.Content style={styles.statContent}>
              <MaterialIcons name="notifications" size={24} color={colors.info} />
              <Title style={styles.statNumber}>{unreadNotifications.length}</Title>
              <Paragraph style={styles.statLabel}>Notificações</Paragraph>
            </Card.Content>
          </Card>
        </View>

        {upcomingTrips.length > 0 && (
          <Card style={styles.sectionCard}>
            <Card.Content>
              <View style={styles.sectionHeader}>
                <Title style={styles.sectionTitle}>Próxima Viagem</Title>
                <Chip
                  icon="calendar"
                  textStyle={styles.chipText}
                  style={[styles.chip, { backgroundColor: colors.primaryContainer }]}
                >
                  {new Date(upcomingTrips[0].startDate).toLocaleDateString('pt-BR')}
                </Chip>
              </View>
              
              <View style={styles.tripContainer}>
                <View style={styles.tripInfo}>
                  <Title style={styles.tripTitle}>{upcomingTrips[0].title}</Title>
                  <Paragraph style={styles.tripDestination}>
                    {upcomingTrips[0].destination}
                  </Paragraph>
                  <View style={styles.tripDetails}>
                    <Chip
                      icon="calendar-range"
                      textStyle={styles.chipText}
                      style={styles.dateChip}
                    >
                      {new Date(upcomingTrips[0].startDate).toLocaleDateString('pt-BR')} - {new Date(upcomingTrips[0].endDate).toLocaleDateString('pt-BR')}
                    </Chip>
                  </View>
                </View>
              </View>

              <Button
                mode="outlined"
                style={styles.viewTripButton}
                onPress={() => console.log('Ver detalhes da viagem')}
              >
                Ver Detalhes
              </Button>
            </Card.Content>
          </Card>
        )}

        {pendingPayments.length > 0 && (
          <Card style={styles.sectionCard}>
            <Card.Content>
              <View style={styles.sectionHeader}>
                <Title style={styles.sectionTitle}>Pendências Financeiras</Title>
                <Chip
                  icon="alert"
                  textStyle={styles.chipText}
                  style={[styles.chip, { backgroundColor: colors.warning + '20' }]}
                >
                  {pendingPayments.length}
                </Chip>
              </View>

              {pendingPayments.map((pendency, index) => (
                <View key={pendency.id}>
                  <View style={styles.pendencyItem}>
                    <View style={styles.pendencyInfo}>
                      <Paragraph style={styles.pendencyTitle}>
                        {pendency.title}
                      </Paragraph>
                      <Paragraph style={styles.pendencyDescription}>
                        {pendency.description}
                      </Paragraph>
                      <Paragraph style={styles.pendencyDate}>
                        Vencimento: {new Date(pendency.dueDate).toLocaleDateString('pt-BR')}
                      </Paragraph>
                    </View>
                    <View style={styles.pendencyAmount}>
                      <Title style={styles.amountText}>
                        R$ {pendency.amount?.toLocaleString('pt-BR')}
                      </Title>
                    </View>
                  </View>
                  {index < pendingPayments.length - 1 && <Divider style={styles.divider} />}
                </View>
              ))}

              <Button
                mode="contained"
                style={styles.payButton}
                onPress={() => console.log('Realizar pagamento')}
              >
                Quitar Pendências
              </Button>
            </Card.Content>
          </Card>
        )}

        <Card style={styles.sectionCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Ações Rápidas</Title>
            
            <View style={styles.actionsContainer}>
              <Button
                mode="outlined"
                icon="plus"
                style={styles.actionButton}
                onPress={() => console.log('Nova viagem')}
              >
                Nova Viagem
              </Button>
              
              <Button
                mode="outlined"
                icon="upload"
                style={styles.actionButton}
                onPress={() => console.log('Enviar documentos')}
              >
                Enviar Docs
              </Button>
            </View>

            <View style={styles.actionsContainer}>
              <Button
                mode="outlined"
                icon="chat"
                style={styles.actionButton}
                onPress={() => console.log('Falar com consultor')}
              >
                Falar com Consultor
              </Button>
              
              <Button
                mode="outlined"
                icon="help"
                style={styles.actionButton}
                onPress={() => console.log('Ajuda')}
              >
                Ajuda
              </Button>
            </View>
          </Card.Content>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  welcomeContainer: {
    flex: 1,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: 4,
  },
  avatar: {
    backgroundColor: colors.primary,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
    elevation: 2,
  },
  statContent: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 4,
    color: colors.text,
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
    color: colors.textSecondary,
  },
  sectionCard: {
    marginBottom: 16,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  chip: {
    alignSelf: 'flex-start',
  },
  chipText: {
    fontSize: 12,
  },
  tripContainer: {
    marginBottom: 16,
  },
  tripInfo: {
    flex: 1,
  },
  tripTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  tripDestination: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  tripDetails: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateChip: {
    backgroundColor: colors.surfaceVariant,
  },
  viewTripButton: {
    borderColor: colors.primary,
  },
  pendencyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  pendencyInfo: {
    flex: 1,
    marginRight: 16,
  },
  pendencyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  pendencyDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
  },
  pendencyDate: {
    fontSize: 12,
    color: colors.warning,
    marginTop: 4,
  },
  pendencyAmount: {
    alignItems: 'flex-end',
  },
  amountText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  divider: {
    marginVertical: 8,
  },
  payButton: {
    marginTop: 16,
    backgroundColor: colors.primary,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
    borderColor: colors.primary,
  },
});