
export enum BikeClass {
  FIRST_CLASS = '1st Class (High-end)',
  SECOND_CLASS = '2nd Class (Standard)'
}

export enum BookingType {
  PICKUP = 'Pickup at Office',
  DELIVERY = 'Direct Delivery'
}

export interface BookingFormData {
  name: string;
  phone: string;
  bikeClass: BikeClass;
  duration: string;
  bookingType: BookingType;
  address: string;
  notes: string;
}
