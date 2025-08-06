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
  List,
  ProgressBar,
  Divider,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '@/constants/theme';
import { mockTrips } from '@/services/mockData';
import { Document } from '@/types';

export default function DocumentsScreen() {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  }, []);

  const getDocumentIcon = (type: Document['type']) => {
    switch (type) {
      case 'passport':
        return 'flight';
      case 'visa':
        return 'card-membership';
      case 'insurance':
        return 'security';
      case 'ticket':
        return 'airplane-ticket';
      case 'voucher':
        return 'receipt';
      default:
        return 'description';
    }
  };

  const getDocumentTypeName = (type: Document['type']) => {
    switch (type) {
      case 'passport':
        return 'Passaporte';
      case 'visa':
        return 'Visto';
      case 'insurance':
        return 'Seguro Viagem';
      case 'ticket':
        return 'Passagem';
      case 'voucher':
        return 'Voucher';
      default:
        return 'Documento';
    }
  };

  const allDocuments = mockTrips.flatMap(trip => 
    trip.documents.map(doc => ({
      ...doc,
      tripTitle: trip.title,
      tripId: trip.id,
    }))
  );

  const requiredDocuments = allDocuments.filter(doc => doc.required);
  const uploadedDocuments = requiredDocuments.filter(doc => doc.uploaded);
  const completionPercentage = requiredDocuments.length > 0 
    ? (uploadedDocuments.length / requiredDocuments.length) * 100 
    : 100;

  const renderDocumentItem = (doc: any) => (
    <List.Item
      key={`${doc.tripId}-${doc.id}`}
      title={getDocumentTypeName(doc.type)}
      description={`${doc.tripTitle}${doc.expiryDate ? ` • Válido até ${new Date(doc.expiryDate).toLocaleDateString('pt-BR')}` : ''}`}
      left={() => (
        <List.Icon 
          icon={() => (
            <MaterialIcons 
              name={getDocumentIcon(doc.type)} 
              size={24} 
              color={doc.uploaded ? colors.success : colors.textSecondary} 
            />
          )}
        />
      )}
      right={() => (
        <View style={styles.documentActions}>
          {doc.uploaded ? (
            <Chip
              icon="check"
              style={[styles.statusChip, { backgroundColor: colors.success + '20' }]}
              textStyle={[styles.statusText, { color: colors.success }]}
            >
              Enviado
            </Chip>
          ) : (
            <Chip
              icon={doc.required ? 'alert' : 'info'}
              style={[
                styles.statusChip, 
                { backgroundColor: doc.required ? colors.warning + '20' : colors.info + '20' }
              ]}
              textStyle={[
                styles.statusText, 
                { color: doc.required ? colors.warning : colors.info }
              ]}
            >
              {doc.required ? 'Obrigatório' : 'Opcional'}
            </Chip>
          )}
        </View>
      )}
      onPress={() => console.log('Gerenciar documento:', doc.id)}
    />
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Title style={styles.screenTitle}>Documentação</Title>
        <Paragraph style={styles.screenSubtitle}>
          Gerencie seus documentos de viagem
        </Paragraph>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <Card style={styles.progressCard}>
          <Card.Content>
            <View style={styles.progressHeader}>
              <Title style={styles.progressTitle}>Progresso Geral</Title>
              <Chip
                style={[styles.progressChip, { backgroundColor: colors.primary + '20' }]}
                textStyle={[styles.progressText, { color: colors.primary }]}
              >
                {uploadedDocuments.length}/{requiredDocuments.length}
              </Chip>
            </View>
            
            <ProgressBar
              progress={completionPercentage / 100}
              color={colors.primary}
              style={styles.progressBar}
            />
            
            <Paragraph style={styles.progressDescription}>
              {completionPercentage === 100 
                ? 'Todos os documentos obrigatórios foram enviados!'
                : `${Math.round(completionPercentage)}% dos documentos obrigatórios enviados`
              }
            </Paragraph>
          </Card.Content>
        </Card>

        <Card style={styles.actionsCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Ações Rápidas</Title>
            
            <View style={styles.actionsContainer}>
              <Button
                mode="contained"
                icon="upload"
                style={styles.actionButton}
                onPress={() => console.log('Upload de documento')}
              >
                Enviar Documento
              </Button>
              
              <Button
                mode="outlined"
                icon="camera"
                style={styles.actionButton}
                onPress={() => console.log('Fotografar documento')}
              >
                Fotografar
              </Button>
            </View>
          </Card.Content>
        </Card>

        <Card style={styles.documentsCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Documentos por Viagem</Title>
          </Card.Content>

          {mockTrips.map((trip, tripIndex) => (
            <View key={trip.id}>
              <List.Subheader style={styles.tripSubheader}>
                {trip.title} - {trip.destination}
              </List.Subheader>
              
              {trip.documents.length > 0 ? (
                trip.documents.map((doc, docIndex) => (
                  <View key={doc.id}>
                    {renderDocumentItem({ ...doc, tripTitle: trip.title, tripId: trip.id })}
                    {docIndex < trip.documents.length - 1 && <Divider />}
                  </View>
                ))
              ) : (
                <List.Item
                  title="Nenhum documento necessário"
                  description="Esta viagem não requer documentos específicos"
                  left={() => (
                    <List.Icon 
                      icon={() => (
                        <MaterialIcons 
                          name="check-circle" 
                          size={24} 
                          color={colors.success} 
                        />
                      )}
                    />
                  )}
                />
              )}
              
              {tripIndex < mockTrips.length - 1 && <Divider style={styles.tripDivider} />}
            </View>
          ))}
        </Card>

        <Card style={styles.helpCard}>
          <Card.Content>
            <View style={styles.helpHeader}>
              <MaterialIcons name="help-outline" size={24} color={colors.info} />
              <Title style={styles.helpTitle}>Precisa de Ajuda?</Title>
            </View>
            
            <Paragraph style={styles.helpText}>
              Não sabe quais documentos são necessários? Nossa equipe pode ajudar!
            </Paragraph>
            
            <Button
              mode="outlined"
              icon="chat"
              style={styles.helpButton}
              onPress={() => console.log('Abrir chat')}
            >
              Falar com Consultor
            </Button>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingTop: 8,
    paddingBottom: 100,
  },
  progressCard: {
    marginBottom: 16,
    elevation: 3,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  progressChip: {
    alignSelf: 'flex-start',
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 12,
  },
  progressDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  actionsCard: {
    marginBottom: 16,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  documentsCard: {
    marginBottom: 16,
    elevation: 3,
  },
  tripSubheader: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
    backgroundColor: colors.primaryContainer,
  },
  documentActions: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  statusChip: {
    alignSelf: 'flex-end',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  tripDivider: {
    marginVertical: 8,
    backgroundColor: colors.border,
    height: 2,
  },
  helpCard: {
    elevation: 3,
  },
  helpHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  helpTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginLeft: 8,
  },
  helpText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 16,
    lineHeight: 20,
  },
  helpButton: {
    borderColor: colors.info,
  },
});