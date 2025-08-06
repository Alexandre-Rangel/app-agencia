import { Trip, Pendency, Document, Notification, ChatMessage } from '@/types';

export const mockTrips: Trip[] = [
  {
    id: '1',
    title: 'Paris Romântico',
    destination: 'Paris, França',
    startDate: '2024-03-15',
    endDate: '2024-03-22',
    status: 'confirmed',
    totalValue: 8500,
    paidValue: 6000,
    image: 'https://images.unsplash.com/photo-1502602898536-47ad22581b52',
    description: 'Pacote romântico para Paris incluindo voos, hospedagem 5 estrelas e passeios.',
    itinerary: [
      {
        id: '1',
        date: '2024-03-15',
        time: '08:00',
        type: 'flight',
        title: 'Voo São Paulo - Paris',
        description: 'Air France AF 442',
        location: 'Aeroporto de Guarulhos',
      },
      {
        id: '2',
        date: '2024-03-15',
        time: '18:30',
        type: 'hotel',
        title: 'Check-in Hotel Le Meurice',
        description: 'Hotel 5 estrelas no centro de Paris',
        location: 'Rue de Rivoli, Paris',
      },
    ],
    documents: [
      {
        id: '1',
        name: 'Passaporte',
        type: 'passport',
        required: true,
        uploaded: true,
        expiryDate: '2025-12-31',
      },
      {
        id: '2',
        name: 'Seguro Viagem',
        type: 'insurance',
        required: true,
        uploaded: false,
      },
    ],
  },
  {
    id: '2',
    title: 'Tóquio Cultural',
    destination: 'Tóquio, Japão',
    startDate: '2024-05-10',
    endDate: '2024-05-20',
    status: 'pending',
    totalValue: 12000,
    paidValue: 3000,
    description: 'Experiência cultural completa no Japão.',
    itinerary: [],
    documents: [],
  },
];

export const mockPendencies: Pendency[] = [
  {
    id: '1',
    type: 'payment',
    title: 'Pagamento Pendente - Paris',
    description: 'Restam R$ 2.500,00 para quitar a viagem para Paris',
    dueDate: '2024-02-15',
    priority: 'high',
    amount: 2500,
  },
  {
    id: '2',
    type: 'document',
    title: 'Seguro Viagem Obrigatório',
    description: 'Envie seu seguro viagem para a Europa',
    dueDate: '2024-03-01',
    priority: 'medium',
  },
];

export const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'Lembrete de Pagamento',
    message: 'Seu pagamento para Paris vence em 5 dias',
    type: 'warning',
    read: false,
    createdAt: '2024-01-25T10:00:00Z',
  },
  {
    id: '2',
    title: 'Documentos Aprovados',
    message: 'Seus documentos para Tóquio foram aprovados',
    type: 'success',
    read: true,
    createdAt: '2024-01-24T15:30:00Z',
  },
];

export const mockChatMessages: ChatMessage[] = [
  {
    id: '1',
    message: 'Olá! Como posso ajudá-lo hoje?',
    sender: 'agent',
    timestamp: '2024-01-25T09:00:00Z',
    read: true,
  },
  {
    id: '2',
    message: 'Gostaria de saber sobre o status da minha viagem para Paris',
    sender: 'client',
    timestamp: '2024-01-25T09:05:00Z',
    read: true,
  },
  {
    id: '3',
    message: 'Sua viagem está confirmada! Falta apenas o pagamento final de R$ 2.500',
    sender: 'agent',
    timestamp: '2024-01-25T09:10:00Z',
    read: false,
  },
];