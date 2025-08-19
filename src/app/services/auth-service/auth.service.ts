import { inject, Injectable } from '@angular/core';
import {
  BehaviorSubject,
  catchError,
  from,
  Observable,
  of,
  switchMap,
} from 'rxjs';
import {
  Auth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  User,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
} from '@angular/fire/auth';
import { doc, Firestore, getDoc, setDoc } from '@angular/fire/firestore';

export interface UserProfile {
  id: string;
  role: string;
  fullName: string;
  email: string;
  avatar?: string;
  phoneNumber?: string;
  createDate: number;
  createdCards?: string[];
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly auth = inject(Auth);
  private readonly firestore = inject(Firestore);

  private isAuthSubject = new BehaviorSubject<boolean | null>(null);
  public isAuth$ = this.isAuthSubject.asObservable();

  currentUser: User | null = null;
  currentUserProfile: UserProfile | null = null;
  private userProfileSubject = new BehaviorSubject<UserProfile | null>(null);
  public userProfile$ = this.userProfileSubject.asObservable();

  constructor() {
    onAuthStateChanged(this.auth, (user) => {
      this.currentUser = user;
      if (user) {
        this.loadUserProfile(user.uid).subscribe((profile) => {
          this.currentUserProfile = profile;
          this.userProfileSubject.next(profile);
          this.isAuthSubject.next(true);
        });
      } else {
        this.currentUserProfile = null;
        this.userProfileSubject.next(null);
        this.isAuthSubject.next(false);
      }
    });
  }

  loadUserProfile(uid: string): Observable<UserProfile | null> {
    const userRef = doc(this.firestore, 'users', uid);
    return from(getDoc(userRef)).pipe(
      switchMap((docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data() as UserProfile;
          console.log('Loaded user profile:', data); // <-- добавь это
          return of(data);
        }
        return of(null);
      }),
      catchError((err) => {
        console.error('Error loading profile:', err);
        return of(null);
      }),
    );
  }

  register(
    email: string,
    password: string,
    fullName: string,
    phoneNumber?: string,
  ): Observable<void> {
    return from(
      createUserWithEmailAndPassword(this.auth, email, password),
    ).pipe(
      switchMap(({ user }) => {
        const profile: UserProfile = {
          id: user.uid,
          role: 'USER',
          fullName,
          email,
          phoneNumber: phoneNumber ?? '',
          createDate: Date.now(),
          createdCards: [],
        };
        console.log('Saving profile:', profile);
        return from(setDoc(doc(this.firestore, 'users', user.uid), profile));
      }),
    );
  }

  login(email: string, password: string): Observable<User> {
    return from(signInWithEmailAndPassword(this.auth, email, password)).pipe(
      switchMap((creds) => of(creds.user)),
    );
  }

  loginWithGoogle(): Observable<User> {
    const provider = new GoogleAuthProvider();
    return from(signInWithPopup(this.auth, provider)).pipe(
      switchMap((creds) => of(creds.user)),
    );
  }

  logout(): Observable<void> {
    return from(signOut(this.auth));
  }

  isAuthenticated(): Observable<false | true | null> {
    return this.isAuth$;
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  getCurrentUserProfile(): UserProfile | null {
    return this.currentUserProfile;
  }
}
