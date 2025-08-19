import { ICard } from './ICard';

export enum Role {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

export interface User {
  role: Role;
  fullName: string;
  email: string;
  password: string;
  createDate: Date;
  avatar: string;
  phoneNumber: string;
  createdCards: ICard[];
  id: string;
}
