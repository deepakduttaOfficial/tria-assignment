import { AsyncStateStatus } from '@types';

export interface ValidationResult {
  error?: string;
  success: boolean;
}

export interface InputValueResult {
  isValid: boolean;
  result: ValidationResult[];
  value: string;
}

export interface AsyncState<T> {
  state: AsyncStateStatus;
  data: T;
  error: string;
}

export interface LoginResponse {
  resultKey: number;
  resultValue: User;
}

export interface User {
  id: number;
  name: string;
  rold_id: number;
  usertype: string[];
  token: string;
  session_id: string;
  email: string;
  loc: Country[];
}

export interface Country {
  name: string;
  locid: number;
}

export interface ActiveServicesResponse {
  resultKey: number;
  resultValue: ServiceData[];
}

export interface ServiceData {
  id: number;
  image: ServiceImage;
  price: number;
  service_description: string;
  service_information: string;
  service_length: number;
  service_name: string;
}

export interface ServiceImage {
  access_url: string;
  id: number;
  service_id: number;
  s3_link: string;
}
export interface LocationsServicesResponse {
  resultKey: number;
  resultValue: LocationsServiceData[];
}
export interface LocationsServiceData {
  id: number;
  location_name: string;
  location_address: string;
  contact_number: string;
  contact_email: string;
  location_description: string;
}
export interface BookAppointmentServiceResponse {
  resultKey: number;
  resultValue: BookAppointmentServiceData;
}
export interface BookAppointmentServiceData {
  service: ServiceData;
  location: LocationsServiceData;
}
