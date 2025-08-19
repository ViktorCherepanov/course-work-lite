export enum PlacementType {
  SmallBusiness = 'Малый бизнес',
  MediumBusiness = 'Средний бизнес',
  LargeBusiness = 'Большой бизнес',
  Warehouse = 'Склад',
  CoveredPlace = 'Крытое помещение',
  ForCatering = 'Для общепита',
}

export enum AdType {
  Sale = 'Продажа',
  Rent = 'Аренда',
}

export interface ICard {
  title: string;
  createDate: Date;
  fullNameCreator: string;
  phoneNumber: string;
  placementType: PlacementType;
  address: string;
  cost: number;
  description: string;
  creatorId: string;
  adType: AdType;
  views: number;
  id: string;
  isUserProfile: boolean;
  isOwner: boolean;
}
