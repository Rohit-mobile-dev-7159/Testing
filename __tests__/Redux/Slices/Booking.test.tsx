import bookingReducer, {
  addBooking,
  updateBooking,
  removeBooking,
  clearBookings,
  BookingItem,
} from '../../../src/Redux/Slices/Booking';

describe('bookingSlice reducer', () => {
  const booking1: BookingItem = {
    id: '1',
    name: 'Rohit',
    date: '2026-02-04',
    service: 'Hair Cut',
  };

  const booking2: BookingItem = {
    id: '2',
    name: 'Amit',
    date: '2026-02-05',
    service: 'Shave',
  };

  it('should return initial state', () => {
    const state = bookingReducer(undefined, { type: 'unknown' });
    expect(state).toEqual([]);
  });

  it('should add a booking if not exists', () => {
    const state = bookingReducer([], addBooking(booking1));
    expect(state).toEqual([booking1]);
  });

  it('should remove booking if same id exists (toggle behavior)', () => {
    const initialState = [booking1];
    const state = bookingReducer(initialState, addBooking(booking1));
    expect(state).toEqual([]);
  });

  it('should update booking data', () => {
    const initialState = [booking1];

    const state = bookingReducer(
      initialState,
      updateBooking({
        id: '1',
        data: { service: 'Beard Trim' },
      }),
    );

    expect(state[0].service).toBe('Beard Trim');
    expect(state[0].name).toBe('Rohit'); // unchanged
  });

  it('should not update if booking id not found', () => {
    const state = bookingReducer(
      [booking1],
      updateBooking({
        id: '999',
        data: { service: 'Spa' },
      }),
    );

    expect(state).toEqual([booking1]);
  });

  it('should remove booking by id', () => {
    const initialState = [booking1, booking2];
    const state = bookingReducer(initialState, removeBooking('1'));

    expect(state).toEqual([booking2]);
  });

  it('should clear all bookings', () => {
    const initialState = [booking1, booking2];
    const state = bookingReducer(initialState, clearBookings());

    expect(state).toEqual([]);
  });
});
