export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: 'individual' | 'corporate';
  createdAt: string;
}

export interface Trip {
  id: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  totalValue: number;
  paidValue: number;
  image?: string;
  description: string;
  itinerary: ItineraryItem[];
  documents: Document[];
}

export interface ItineraryItem {
  id: string;
  date: string;
  time: string;
  type: 'flight' | 'hotel' | 'activity' | 'transport';
  title: string;
  description: string;
  location: string;
}

export interface Document {
  id: string;
  name: string;
  type: 'passport' | 'visa' | 'insurance' | 'ticket' | 'voucher' | 'other';
  required: boolean;
  uploaded: boolean;
  url?: string;
  expiryDate?: string;
}

export interface Pendency {
  id: string;
  type: 'payment' | 'document' | 'confirmation';
  title: string;
  description: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  amount?: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  read: boolean;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  message: string;
  sender: 'client' | 'agent';
  timestamp: string;
  read: boolean;
}