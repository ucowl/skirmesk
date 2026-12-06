import { initializeApp } from 'firebase/app';
import { connectFirestoreEmulator, getFirestore, type Firestore } from 'firebase/firestore';
import { firebaseConfig } from './firebase-config';

// `npm run dev` talks to the local emulator; `npm run dev:live` and production builds use the real project.
export const usingEmulator = import.meta.env.MODE === 'development';

// Must match --project in the `emulators` script. The demo- prefix keeps the emulator from ever reaching a real project.
const emulatorProjectId = 'demo-greathelm-scifi';

let db: Firestore | undefined;

// Pages are prerendered in Node at build time, so Firestore is only created on first use, which must be in the browser.
export function firestore(): Firestore {
  if (db) return db;
  const app = initializeApp(usingEmulator ? { projectId: emulatorProjectId } : firebaseConfig);
  db = getFirestore(app);
  if (usingEmulator) connectFirestoreEmulator(db, '127.0.0.1', 8080);
  return db;
}
