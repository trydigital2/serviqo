import { STORAGE_KEYS, VISITING_FEE } from '../constants/config';
import { mockBookings } from '../data/mockData';
import { Booking, BookingStatus, CreateBookingInput, ServiceProvider } from '../types';
import { generateId } from '../utils/format';
import { storageService } from '../storage/storageService';

export interface IBookingService {
  getAllBookings(): Promise<Booking[]>;
  getBookingById(id: string): Promise<Booking | null>;
  createBooking(input: CreateBookingInput, provider: ServiceProvider): Promise<{ booking: Booking; all: Booking[] }>;
  updateBookingStatus(bookingId: string, status: BookingStatus): Promise<Booking[]>;
  cancelBooking(bookingId: string): Promise<Booking[]>;
  saveBookings(bookings: Booking[]): Promise<void>;
}

class MockBookingService implements IBookingService {
  async getAllBookings(): Promise<Booking[]> {
    return storageService.getItem<Booking[]>(STORAGE_KEYS.BOOKINGS, mockBookings);
  }

  async saveBookings(bookings: Booking[]): Promise<void> {
    await storageService.setItem(STORAGE_KEYS.BOOKINGS, bookings);
  }

  async getBookingById(id: string): Promise<Booking | null> {
    const bookings = await this.getAllBookings();
    return bookings.find((b) => b.id === id) ?? null;
  }

  async createBooking(
    input: CreateBookingInput,
    provider: ServiceProvider
  ): Promise<{ booking: Booking; all: Booking[] }> {
    const service = provider.services.find((s) => s.id === input.serviceId) ?? provider.services[0];
    const basePrice = service ? service.price : provider.startingPrice;
    const now = new Date().toISOString();

    const booking: Booking = {
      id: generateId('bk'),
      providerId: provider.id,
      providerName: provider.name,
      providerImage: provider.profileImage,
      providerCategory: provider.categoryName,
      providerLocation: provider.location,
      serviceId: service ? service.id : 'custom',
      serviceName: service ? service.name : `${provider.categoryName} Visit`,
      customerId: input.customerId,
      customerName: input.customerName,
      customerPhone: input.customerPhone,
      date: input.date,
      timeSlot: input.timeSlot,
      address: input.address,
      instructions: input.instructions.trim(),
      basePrice,
      visitingFee: VISITING_FEE,
      discount: 0,
      totalPrice: basePrice + VISITING_FEE,
      status: 'pending',
      createdAt: now,
      updatedAt: now,
      isSample: true,
    };

    const existing = await this.getAllBookings();
    const all = [booking, ...existing];
    await this.saveBookings(all);
    return { booking, all };
  }

  async updateBookingStatus(bookingId: string, status: BookingStatus): Promise<Booking[]> {
    const existing = await this.getAllBookings();
    const now = new Date().toISOString();
    const updated = existing.map((b) =>
      b.id === bookingId ? { ...b, status, updatedAt: now } : b
    );
    await this.saveBookings(updated);
    return updated;
  }

  async cancelBooking(bookingId: string): Promise<Booking[]> {
    return this.updateBookingStatus(bookingId, 'cancelled');
  }
}

export const bookingService: IBookingService = new MockBookingService();
