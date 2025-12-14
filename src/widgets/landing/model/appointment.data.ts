export interface AppointmentValues {
  clientName: string;
  tel: string;
  email: string;
  animalName: string;
  animalType: string;
  service: string;
  date: string;
  time: string;
  commit?: string;
}

export const defaultAppointmentValues: AppointmentValues = {
  clientName: '',
  tel: '',
  email: '',
  animalName: '',
  animalType: '',
  service: '',
  date: '',
  time: '',
  commit: '',
};

export interface AnimalOption {
  value: string;
  label: string;
}

export interface ServiceOption {
  value: string;
  label: string;
}

export const animalOptions: AnimalOption[] = [
  { value: 'dog', label: 'Собака' },
  { value: 'cat', label: 'Кошка' },
  { value: 'bird', label: 'Птица' },
  { value: 'rodent', label: 'Грызун' },
  { value: 'reptile', label: 'Рептилия' },
  { value: 'other', label: 'Другое' },
];

export const serviceOptions: ServiceOption[] = [
  { value: 'checkup', label: 'Общий осмотр' },
  { value: 'vaccination', label: 'Вакцинация' },
  { value: 'grooming', label: 'Груминг' },
  { value: 'surgery', label: 'Хирургия' },
  { value: 'dentistry', label: 'Стоматология' },
  { value: 'consultation', label: 'Консультация' },
];
