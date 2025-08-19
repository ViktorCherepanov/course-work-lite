import { inject, Injectable } from '@angular/core';
import { from, map, Observable } from 'rxjs';
import {
  addDoc,
  collection,
  collectionData,
  deleteDoc,
  doc,
  docData,
  Firestore,
  query,
  updateDoc,
  where,
} from '@angular/fire/firestore';
import { ICard } from '../../interfaces/ICard';

@Injectable({
  providedIn: 'root',
})
export class CardService {
  private firestore = inject(Firestore);
  private cardsCollection = collection(this.firestore, 'cards');

  private mapCard(card: any): ICard {
    return {
      ...card,
      createDate: card.createDate?.seconds
        ? new Date(card.createDate.seconds * 1000)
        : card.createDate,
    } as ICard;
  }

  getAllCards(): Observable<ICard[]> {
    return collectionData(this.cardsCollection, { idField: 'id' }).pipe(
      map((cards: any[]) => cards.map(this.mapCard)),
    );
  }

  getCardById(id: string): Observable<ICard | undefined> {
    const cardDoc = doc(this.firestore, `cards/${id}`);
    return docData(cardDoc, { idField: 'id' }).pipe(
      map((card) => (card ? this.mapCard(card) : undefined)),
    ) as Observable<ICard | undefined>;
  }

  getCardsByUserId(userId: string): Observable<ICard[]> {
    const cardsQuery = query(
      this.cardsCollection,
      where('creatorId', '==', userId),
    );
    return collectionData(cardsQuery, { idField: 'id' }).pipe(
      map((cards: any[]) => cards.map(this.mapCard)),
    ) as Observable<ICard[]>;
  }

  createCard(data: ICard): Observable<string> {
    const cardData = { ...data, createDate: new Date() };
    return from(addDoc(this.cardsCollection, cardData)).pipe(
      map((docRef) => docRef.id),
    );
  }

  updateCard(id: string, data: Partial<ICard>): Observable<void> {
    const cardDoc = doc(this.firestore, `cards/${id}`);
    return from(updateDoc(cardDoc, data));
  }

  deleteCard(id: string): Observable<void> {
    const cardDoc = doc(this.firestore, `cards/${id}`);
    return from(deleteDoc(cardDoc));
  }

  showSellerPhone(cardId: string): Observable<string> {
    const cardDoc = doc(this.firestore, `cards/${cardId}`);
    return docData(cardDoc).pipe(
      map((card: any) => card?.phoneNumber ?? 'Телефон недоступен'),
    );
  }
}
