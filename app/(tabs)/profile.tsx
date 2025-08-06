import React, { useState, Platform } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  Modal,
  Text,
  TouchableOpacity,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Avatar,
  List,
  Switch,
  Button,
  Divider,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuth } from '@/hooks/useAuth';
import { colors } from '@/constants/theme';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [alertConfig, setAlertConfig] = useState<{
    visible: boolean;
    title: string;
    message: string;
    onOk?: () => void;
  }>({ visible: false, title: '', message: '' });

  const showWebAlert = (title: string, message: string, onOk?: () => void) => {
    if (Platform.OS === 'web') {
      setAlertConfig({ visible: true, title, message, onOk });
    } else {
      Alert.alert(title, message, onOk ? [{ text: 'OK', onPress: onOk }] : undefined);
    }
  };

  const handleLogout = () => {
    if (Platform.OS === 'web') {
      setAlertConfig({
        visible: true,
        title: 'Sair da Conta',
        message: 'Tem certeza que deseja sair da sua conta?',
        onOk: () => {
          logout();
          setAlertConfig(prev => ({ ...prev, visible: false }));
        },
      });
    } else {
      Alert.alert(
        'Sair da Conta',
        'Tem certeza que deseja sair da sua conta?',
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Sair', style: 'destructive', onPress: logout },
        ]
      );
    }
  };

  const getUserTypeLabel = (type: string) => {
    switch (type) {
      case 'individual':
        return 'Pessoa Física';
      case 'corporate':
        return 'Pessoa Jurídica';
      default:
        return 'Não informado';
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Title style={styles.screenTitle}>Meu Perfil</Title>
        <Paragraph style={styles.screenSubtitle}>
          Gerencie suas informações e configurações
        </Paragraph>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <Card style={styles.profileCard}>
          <Card.Content style={styles.profileContent}>
            <Avatar.Icon
              size={80}
              icon="account"
              style={styles.profileAvatar}
            />
            
            <View style={styles.profileInfo}>
              <Title style={styles.profileName}>{user?.name}</Title>
              <Paragraph style={styles.profileEmail}>{user?.email}</Paragraph>
              <Paragraph style={styles.profileType}>
                {getUserTypeLabel(user?.type || '')}
              </Paragraph>
            </View>
            
            <Button
              mode="outlined"
              icon="pencil"
              style={styles.editButton}
              onPress={() => console.log('Editar perfil')}
            >
              Editar
            </Button>
          </Card.Content>
        </Card>

        <Card style={styles.infoCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Informações Pessoais</Title>
            
            <List.Item
              title="Telefone"
              description={user?.phone || 'Não informado'}
              left={() => <List.Icon icon="phone" />}
              onPress={() => console.log('Editar telefone')}
            />
            
            <Divider />
            
            <List.Item
              title="Membro desde"
              description={user?.createdAt ? new Date(user.createdAt).toLocaleDateString('pt-BR') : 'Não disponível'}
              left={() => <List.Icon icon="calendar" />}
            />
          </Card.Content>
        </Card>

        <Card style={styles.settingsCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Configurações</Title>
            
            <List.Item
              title="Notificações Push"
              description="Receba alertas no seu dispositivo"
              left={() => <List.Icon icon="bell" />}
              right={() => (
                <Switch
                  value={pushNotifications}
                  onValueChange={setPushNotifications}
                />
              )}
            />
            
            <Divider />
            
            <List.Item
              title="Notificações por Email"
              description="Receba alertas por email"
              left={() => <List.Icon icon="email" />}
              right={() => (
                <Switch
                  value={emailNotifications}
                  onValueChange={setEmailNotifications}
                />
              )}
            />
          </Card.Content>
        </Card>

        <Card style={styles.actionsCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Ações</Title>
            
            <List.Item
              title="Central de Ajuda"
              description="Dúvidas frequentes e suporte"
              left={() => <List.Icon icon="help-circle" />}
              right={() => <List.Icon icon="chevron-right" />}
              onPress={() => console.log('Abrir central de ajuda')}
            />
            
            <Divider />
            
            <List.Item
              title="Termos de Uso"
              description="Políticas e termos de serviço"
              left={() => <List.Icon icon="file-document" />}
              right={() => <List.Icon icon="chevron-right" />}
              onPress={() => console.log('Abrir termos')}
            />
            
            <Divider />
            
            <List.Item
              title="Política de Privacidade"
              description="Como protegemos seus dados"
              left={() => <List.Icon icon="shield-check" />}
              right={() => <List.Icon icon="chevron-right" />}
              onPress={() => console.log('Abrir política')}
            />
            
            <Divider />
            
            <List.Item
              title="Sobre o App"
              description="Versão 1.0.0"
              left={() => <List.Icon icon="information" />}
              right={() => <List.Icon icon="chevron-right" />}
              onPress={() => console.log('Sobre o app')}
            />
          </Card.Content>
        </Card>

        <Card style={styles.logoutCard}>
          <Card.Content>
            <Button
              mode="contained"
              icon="logout"
              onPress={handleLogout}
              style={styles.logoutButton}
              buttonColor={colors.error}
            >
              Sair da Conta
            </Button>
          </Card.Content>
        </Card>
      </ScrollView>

      {Platform.OS === 'web' && (
        <Modal visible={alertConfig.visible} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>{alertConfig.title}</Text>
              <Text style={styles.modalMessage}>{alertConfig.message}</Text>
              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={() => setAlertConfig(prev => ({ ...prev, visible: false }))}
                >
                  <Text style={styles.cancelButtonText}>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalButton, styles.confirmButton]}
                  onPress={() => {
                    alertConfig.onOk?.();
                    setAlertConfig(prev => ({ ...prev, visible: false }));
                  }}
                >
                  <Text style={styles.confirmButtonText}>Sair</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )}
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
  profileCard: {
    marginBottom: 16,
    elevation: 3,
  },
  profileContent: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  profileAvatar: {
    backgroundColor: colors.primary,
    marginBottom: 16,
  },
  profileInfo: {
    alignItems: 'center',
    marginBottom: 16,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
  },
  profileEmail: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 4,
  },
  profileType: {
    fontSize: 14,
    color: colors.primary,
    textAlign: 'center',
    marginTop: 2,
  },
  editButton: {
    borderColor: colors.primary,
  },
  infoCard: {
    marginBottom: 16,
    elevation: 3,
  },
  settingsCard: {
    marginBottom: 16,
    elevation: 3,
  },
  actionsCard: {
    marginBottom: 16,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  logoutCard: {
    elevation: 3,
  },
  logoutButton: {
    paddingVertical: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 8,
    minWidth: 300,
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  modalMessage: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
    color: colors.textSecondary,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    flex: 1,
    padding: 12,
    borderRadius: 4,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  cancelButton: {
    backgroundColor: colors.surfaceVariant,
  },
  confirmButton: {
    backgroundColor: colors.error,
  },
  cancelButtonText: {
    color: colors.text,
    fontWeight: 'bold',
  },
  confirmButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});