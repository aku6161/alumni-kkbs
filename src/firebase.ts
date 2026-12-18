import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  writeBatch,
  Unsubscribe
} from 'firebase/firestore';
import { AlumniMember, Transaction, Program, SystemConfig, ProgramReceipt, HomecomingRegistration } from './types';
import { INITIAL_MEMBERS, INITIAL_TRANSACTIONS, INITIAL_CONFIG } from './data/initialData';

const getApiKey = () => {
  try {
    if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_FIREBASE_API_KEY) {
      return import.meta.env.VITE_FIREBASE_API_KEY;
    }
  } catch {}
  return "AIzaSyDummyKeyForFirestoreInit";
};

const firebaseConfig = {
  apiKey: getApiKey(),
  authDomain: "icamp-aa9e4.firebaseapp.com",
  projectId: "icamp-aa9e4",
  storageBucket: "icamp-aa9e4.firebasestorage.app",
  messagingSenderId: "367351658392",
  appId: "1:367351658392:web:icamp-alumni"
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Collection Names with 'alumni-' prefix
export const COLLECTIONS = {
  MEMBERS: 'alumni-members',
  TRANSACTIONS: 'alumni-transactions',
  PROGRAMS: 'alumni-programs',
  CONFIG: 'alumni-config',
  RECEIPTS: 'alumni-receipts',
  HOMECOMING_REGISTRATIONS: 'alumni-homecoming-registrations'
} as const;

export const INITIAL_PROGRAMS_LIST: Program[] = [
  {
    "id": "PROG-c3c80ebe",
    "namaProgram": "MINGGU TRANSFORMASI SISWA SESI I 2025/2026",
    "tarikhProgram": "29 JULAI 2025 - 01 OGOS 2026",
    "masaProgram": "8.00 PAGI - 5.00 PETANG",
    "tempatProgram": "DEWAN KULIAH, KKBS",
    "kerjasama": "Unit Pembangunan Pelajar KKBS",
    "implikasiKewangan": "Tiada",
    "sasaranPeserta": "Pelajar baharu KKBS",
    "bilanganPeserta": 60
  },
  {
    "id": "PROG-6aa60e0a",
    "namaProgram": "Program Alumni@kasih: Sumbangan Rawatan Kanser",
    "tarikhProgram": "2025-11-19T08:00:00.000Z",
    "masaProgram": "9.00 pagi",
    "tempatProgram": "Kampung Luagan Sanginan, Beaufort",
    "kerjasama": "Kolej Komuniti Beaufort",
    "implikasiKewangan": "Tiada",
    "sasaranPeserta": "Alumni KKBS",
    "bilanganPeserta": 1
  },
  {
    "id": "PROG-dcb86671",
    "namaProgram": "My Career to Industry",
    "tarikhProgram": "10 April 2026",
    "masaProgram": "8.00 pagi - 5.00 petang",
    "tempatProgram": "Kolej Komuniti Beaufort",
    "kerjasama": "Kolej Komuniti Beaufort",
    "implikasiKewangan": "Tiada",
    "sasaranPeserta": "Pelajar Sijil Teknologi Elektrik",
    "bilanganPeserta": 47
  },
  {
    "id": "PROG-992d4cce",
    "namaProgram": "Kursus Penulisan Minit Mesyuarat Ringkas JKKK Dun Lumadan",
    "tarikhProgram": "13 & 14 Jun 2026",
    "masaProgram": "8.00 pagi - 5.00 petang",
    "tempatProgram": "Makmal Komputer, KKBS",
    "kerjasama": "Kolej Komuniti Beaufort & UPPM Dun Lumadan",
    "implikasiKewangan": "Tiada",
    "sasaranPeserta": "JKKK Dun Lumadan",
    "bilanganPeserta": 70
  },
  {
    "id": "PROG-7fa4ba56",
    "namaProgram": "Alumni Lead Camp 2026",
    "tarikhProgram": "22 & 23 Julai 2026",
    "masaProgram": "8.00 pagi - 5.00 petang",
    "tempatProgram": "Kundasang, Ranau",
    "kerjasama": "Tiada",
    "implikasiKewangan": "400",
    "sasaranPeserta": "JK Persatuan Alumni KKBS",
    "bilanganPeserta": 6
  },
  {
    "id": "PROG-945edbc1",
    "namaProgram": "Cenderamata Alumni Kolej Komuniti Beaufort 2026",
    "tarikhProgram": "24 September 2026",
    "masaProgram": "8.00 pagi - 5.00 petang",
    "tempatProgram": "Dewan Rafflesia, Politeknik Kota Kinabalu",
    "kerjasama": "Kolej Komuniti Beaufort",
    "implikasiKewangan": "1037",
    "sasaranPeserta": "Graduan KKBS 2026",
    "bilanganPeserta": 120
  },
  {
    "id": "PROG-2e92ec21",
    "namaProgram": "Sumbangan Kanopi Untuk Parkir Motorsikal Pelajar KKBS",
    "tarikhProgram": "16 Jun 2026",
    "masaProgram": "10.00 pagi",
    "tempatProgram": "Kolej Komuniti Beaufort",
    "kerjasama": "Kolej Komuniti Beaufort",
    "implikasiKewangan": "1000",
    "sasaranPeserta": "Pelajar Kolej Komuniti Beaufort",
    "bilanganPeserta": 50
  },
  {
    "id": "PROG-28d198cd",
    "namaProgram": "Alumni Back to Campus",
    "tarikhProgram": "25 Jun 2026",
    "masaProgram": "2.00 petang - 4.00 petang",
    "tempatProgram": "Kolej Komuniti Beaufort",
    "kerjasama": "Kolej Komuniti Beaufort",
    "implikasiKewangan": "Tiada",
    "sasaranPeserta": "Pelajr Semester 3, KKBS",
    "bilanganPeserta": 57
  },
  {
    "id": "PROG-0ae533b6",
    "namaProgram": "CAREER LAUNCHPAD (CLP) KKBS 2026",
    "tarikhProgram": "24 & 25 JULAI 2026",
    "masaProgram": "8.00-5.00",
    "tempatProgram": "DEWAN KULIAH KKBS",
    "kerjasama": "KOLEJ KOMUNTI BEAUFORT",
    "implikasiKewangan": "TIADA",
    "sasaranPeserta": "ALUMI KKBS DAN PELAJAR KKBS",
    "bilanganPeserta": 57
  },
  {
    "id": "PROG-603aaa27",
    "namaProgram": "POLYCC FUTUREREADY BOOTCAMP 2026",
    "tarikhProgram": "21 & 22 SEPTEMBER 2026",
    "masaProgram": "8.00 PAGI - 5.00 PETANG",
    "tempatProgram": "DEWAN KULIAH",
    "kerjasama": "KOLEJ KOMUNITI BEAUFORT",
    "implikasiKewangan": "TIADA",
    "sasaranPeserta": "PELAJAR KKBS",
    "bilanganPeserta": 57
  },
  {
    "id": "PROG-c3ae9dfd",
    "namaProgram": "BAYARAN BALIK YURAN KONVO",
    "tarikhProgram": "26 OGOS 2026",
    "masaProgram": "9.00 PAGI - 11.00 PAGI",
    "tempatProgram": "KOLEJ KOMUNITI BEAUFORT",
    "kerjasama": "TIADA",
    "implikasiKewangan": "RM 475.00",
    "sasaranPeserta": "3 ORANG",
    "bilanganPeserta": 3
  },
  {
    "id": "PROG-homecoming-night",
    "namaProgram": "Alumni Homecoming Night",
    "tarikhProgram": "Akan Ditetapkan",
    "masaProgram": "7.30 Malam - 11.00 Malam",
    "tempatProgram": "Kolej Komuniti Beaufort / Dewan Makan",
    "kerjasama": "Kolej Komuniti Beaufort",
    "implikasiKewangan": "Yuran Penyertaan Peserta",
    "sasaranPeserta": "Alumni & Pensyarah KKBS",
    "bilanganPeserta": 100
  }
];

// Helper to determine active/inactive status from phone number
export const getMemberStatus = (noTelefon: string | undefined | null): 'Active' | 'Inactive' => {
  const phone = String(noTelefon || '').replace(/\D/g, '');
  if (!phone || phone === '0120000000' || phone === '01200000000' || phone === '-') {
    return 'Inactive';
  }
  return 'Active';
};

/**
 * Seed initial data if Firestore collections are empty
 */
export async function seedInitialFirestoreData(): Promise<void> {
  try {
    // 1. Check & Seed Config
    const configDocRef = doc(db, COLLECTIONS.CONFIG, 'system');
    const configSnap = await getDoc(configDocRef);
    if (!configSnap.exists()) {
      console.log('Seeding initial config to Firestore...');
      await setDoc(configDocRef, INITIAL_CONFIG);
    } else {
      await setDoc(configDocRef, { ...INITIAL_CONFIG, ...configSnap.data() }, { merge: true });
    }

    // 2. Check & Seed Programs
    const progSnap = await getDocs(collection(db, COLLECTIONS.PROGRAMS));
    if (progSnap.empty) {
      console.log('Seeding initial programs to Firestore...');
      const batch = writeBatch(db);
      INITIAL_PROGRAMS_LIST.forEach(prog => {
        const ref = doc(db, COLLECTIONS.PROGRAMS, prog.id);
        batch.set(ref, prog);
      });
      await batch.commit();
    } else {
      const hasHomecoming = progSnap.docs.some(d =>
        String(d.data()?.namaProgram || '').toLowerCase().includes('homecoming')
      );
      if (!hasHomecoming) {
        const homecomingProg = INITIAL_PROGRAMS_LIST.find(p => p.id === 'PROG-homecoming-night');
        if (homecomingProg) {
          await setDoc(doc(db, COLLECTIONS.PROGRAMS, homecomingProg.id), homecomingProg, { merge: true });
        }
      }
    }

    // 3. Check & Seed Transactions (only if INITIAL_TRANSACTIONS has records)
    const txSnap = await getDocs(collection(db, COLLECTIONS.TRANSACTIONS));
    if (txSnap.empty && INITIAL_TRANSACTIONS.length > 0) {
      console.log('Seeding initial transactions to Firestore...');
      const batch = writeBatch(db);
      INITIAL_TRANSACTIONS.forEach(tx => {
        const ref = doc(db, COLLECTIONS.TRANSACTIONS, tx.id);
        batch.set(ref, tx);
      });
      await batch.commit();
    }

    // 3b. Clean up old mock receipts from Firestore if any exist
    try {
      const mockIds = ['REC-2026-001', 'REC-2026-002'];
      for (const mId of mockIds) {
        const mRef = doc(db, COLLECTIONS.RECEIPTS, mId);
        const mSnap = await getDoc(mRef);
        if (mSnap.exists()) {
          console.log(`Removing old mock receipt ${mId} from Firestore...`);
          await deleteDoc(mRef);
        }
      }
    } catch (cleanupErr) {
      console.warn('Note on mock receipts cleanup:', cleanupErr);
    }

    // 4. Check & Seed Members (in chunks of 400 to respect 500-op limit)
    const membersSnap = await getDocs(collection(db, COLLECTIONS.MEMBERS));
    if (membersSnap.empty) {
      console.log(`Seeding ${INITIAL_MEMBERS.length} initial members to Firestore...`);
      const chunkSize = 400;
      for (let i = 0; i < INITIAL_MEMBERS.length; i += chunkSize) {
        const chunk = INITIAL_MEMBERS.slice(i, i + chunkSize);
        const batch = writeBatch(db);
        chunk.forEach(m => {
          const docId = m.id || `MEM-${m.noAhli || Math.random().toString(36).substring(7)}`;
          const ref = doc(db, COLLECTIONS.MEMBERS, docId);
          batch.set(ref, {
            ...m,
            id: docId,
            status: m.status === 'Active' ? getMemberStatus(m.noTelefon) : (m.status || getMemberStatus(m.noTelefon))
          });
        });
        await batch.commit();
        console.log(`Seeded members chunk ${i + 1} - ${Math.min(i + chunkSize, INITIAL_MEMBERS.length)}`);
      }
    }
  } catch (error) {
    console.error('Error during Firestore data seeding:', error);
  }
}

/**
 * Real-time listener for Members
 */
export function subscribeToMembers(
  onUpdate: (members: AlumniMember[]) => void,
  onError?: (err: any) => void
): Unsubscribe {
  const colRef = collection(db, COLLECTIONS.MEMBERS);
  return onSnapshot(
    colRef,
    (snapshot) => {
      const items: AlumniMember[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data() as AlumniMember;
        items.push({
          ...data,
          id: doc.id,
          status: data.status || getMemberStatus(data.noTelefon)
        });
      });
      // Sort members by noAhli (PAKKBS-00011, PAKKBS-00012, ... PAKKBS-00947)
      items.sort((a, b) => {
        const numA = parseInt((a.noAhli || '').replace(/\D/g, ''), 10) || parseInt((a.id || '').replace(/\D/g, ''), 10) || 0;
        const numB = parseInt((b.noAhli || '').replace(/\D/g, ''), 10) || parseInt((b.id || '').replace(/\D/g, ''), 10) || 0;
        return numA - numB;
      });
      onUpdate(items);
    },
    (err) => {
      console.error('Error listening to alumni-members:', err);
      if (onError) onError(err);
    }
  );
}

/**
 * Real-time listener for Transactions
 */
export function subscribeToTransactions(
  onUpdate: (txs: Transaction[]) => void,
  onError?: (err: any) => void
): Unsubscribe {
  const colRef = collection(db, COLLECTIONS.TRANSACTIONS);
  return onSnapshot(
    colRef,
    (snapshot) => {
      const items: Transaction[] = [];
      snapshot.forEach((doc) => {
        items.push({ ...(doc.data() as Transaction), id: doc.id });
      });
      onUpdate(items);
    },
    (err) => {
      console.error('Error listening to alumni-transactions:', err);
      if (onError) onError(err);
    }
  );
}

/**
 * Real-time listener for Programs
 */
export function subscribeToPrograms(
  onUpdate: (programs: Program[]) => void,
  onError?: (err: any) => void
): Unsubscribe {
  const colRef = collection(db, COLLECTIONS.PROGRAMS);
  return onSnapshot(
    colRef,
    (snapshot) => {
      const items: Program[] = [];
      snapshot.forEach((doc) => {
        items.push({ ...(doc.data() as Program), id: doc.id });
      });
      onUpdate(items);
    },
    (err) => {
      console.error('Error listening to alumni-programs:', err);
      if (onError) onError(err);
    }
  );
}

/**
 * Real-time listener for System Config
 */
export function subscribeToConfig(
  onUpdate: (cfg: SystemConfig) => void,
  onError?: (err: any) => void
): Unsubscribe {
  const docRef = doc(db, COLLECTIONS.CONFIG, 'system');
  return onSnapshot(
    docRef,
    (snapshot) => {
      if (snapshot.exists()) {
        onUpdate({ ...INITIAL_CONFIG, ...snapshot.data() } as SystemConfig);
      } else {
        onUpdate(INITIAL_CONFIG);
      }
    },
    (err) => {
      console.error('Error listening to alumni-config:', err);
      if (onError) onError(err);
    }
  );
}

// ----------------- CRUD Operations -----------------

export async function addOrUpdateMember(member: AlumniMember): Promise<boolean> {
  try {
    const docId = member.id || `MEM-${Date.now()}`;
    const docRef = doc(db, COLLECTIONS.MEMBERS, docId);
    await setDoc(docRef, { ...member, id: docId }, { merge: true });
    return true;
  } catch (err) {
    console.error('Error saving member to Firestore:', err);
    return false;
  }
}

export async function updateMemberPartial(id: string, data: Partial<AlumniMember>): Promise<boolean> {
  try {
    const docRef = doc(db, COLLECTIONS.MEMBERS, id);
    await updateDoc(docRef, data);
    return true;
  } catch (err) {
    console.error(`Error updating member ${id}:`, err);
    return false;
  }
}

export async function deleteMemberFromFirestore(id: string): Promise<boolean> {
  try {
    const docRef = doc(db, COLLECTIONS.MEMBERS, id);
    await deleteDoc(docRef);
    return true;
  } catch (err) {
    console.error(`Error deleting member ${id}:`, err);
    return false;
  }
}

export async function bulkAddMembersToFirestore(
  newMembers: AlumniMember[]
): Promise<{ success: boolean; count: number; error?: string }> {
  try {
    const chunkSize = 400;
    let addedCount = 0;
    for (let i = 0; i < newMembers.length; i += chunkSize) {
      const chunk = newMembers.slice(i, i + chunkSize);
      const batch = writeBatch(db);
      chunk.forEach((m) => {
        const docId = m.id || `MEM-${m.noKp || m.noAhli || Date.now().toString(36) + Math.random().toString(36).substring(2, 6)}`;
        const ref = doc(db, COLLECTIONS.MEMBERS, docId);
        batch.set(
          ref,
          {
            ...m,
            id: docId,
            status: m.status || 'Active',
            role: m.role || 'Member'
          },
          { merge: true }
        );
      });
      await batch.commit();
      addedCount += chunk.length;
    }
    return { success: true, count: addedCount };
  } catch (err: any) {
    console.error('Error in bulkAddMembersToFirestore:', err);
    return { success: false, count: 0, error: err.message || 'Ralat menyimpan data ahli ke Firestore' };
  }
}

export async function addOrUpdateTransaction(tx: Transaction): Promise<boolean> {
  try {
    const docId = tx.id || `TX-${Date.now()}`;
    const docRef = doc(db, COLLECTIONS.TRANSACTIONS, docId);
    await setDoc(docRef, { ...tx, id: docId }, { merge: true });
    return true;
  } catch (err) {
    console.error('Error saving transaction:', err);
    return false;
  }
}

export async function deleteTransactionFromFirestore(id: string): Promise<boolean> {
  try {
    const docRef = doc(db, COLLECTIONS.TRANSACTIONS, id);
    await deleteDoc(docRef);
    return true;
  } catch (err) {
    console.error('Error deleting transaction:', err);
    return false;
  }
}

export async function addOrUpdateProgram(program: Program): Promise<boolean> {
  try {
    const docId = program.id || `PROG-${Date.now()}`;
    const docRef = doc(db, COLLECTIONS.PROGRAMS, docId);
    await setDoc(docRef, { ...program, id: docId }, { merge: true });
    return true;
  } catch (err) {
    console.error('Error saving program:', err);
    return false;
  }
}

export async function deleteProgramFromFirestore(id: string): Promise<boolean> {
  try {
    const docRef = doc(db, COLLECTIONS.PROGRAMS, id);
    await deleteDoc(docRef);
    return true;
  } catch (err) {
    console.error('Error deleting program:', err);
    return false;
  }
}

export async function updateSystemConfig(config: SystemConfig): Promise<boolean> {
  try {
    const docRef = doc(db, COLLECTIONS.CONFIG, 'system');
    await setDoc(docRef, config, { merge: true });
    return true;
  } catch (err) {
    console.error('Error updating system config:', err);
    return false;
  }
}

const LOCAL_RECEIPTS_KEY = 'alumni_kkbs_receipts_cache';
const LOCAL_DELETED_RECEIPTS_KEY = 'alumni_kkbs_deleted_receipts_cache';

const getLocalReceipts = (): ProgramReceipt[] => {
  try {
    const raw = localStorage.getItem(LOCAL_RECEIPTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const setLocalReceipts = (list: ProgramReceipt[]) => {
  try {
    localStorage.setItem(LOCAL_RECEIPTS_KEY, JSON.stringify(list));
  } catch {}
};

const getLocalDeletedReceipts = (): string[] => {
  try {
    const raw = localStorage.getItem(LOCAL_DELETED_RECEIPTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const setLocalDeletedReceipts = (ids: string[]) => {
  try {
    localStorage.setItem(LOCAL_DELETED_RECEIPTS_KEY, JSON.stringify(Array.from(new Set(ids))));
  } catch {}
};

/**
 * Real-time listener for Program Receipts
 * Menggunakan dokumen 'receipts' dalam 'alumni-config' yang sah kebenarannya dalam Firestore
 * serta mengimbas semula transaksi sekiranya ada resit yang tercatat dalam lejar.
 */
export function subscribeToReceipts(
  onUpdate: (receipts: ProgramReceipt[]) => void,
  onError?: (err: any) => void
): Unsubscribe {
  const docRef = doc(db, COLLECTIONS.CONFIG, 'receipts');
  
  // Berikan data setempat dahulu untuk paparan serta-merta tanpa menunggu (kecuali yang telah dipadam)
  const initialDeleted = new Set(getLocalDeletedReceipts());
  const cached = getLocalReceipts().filter(
    r => !initialDeleted.has(r.id) && !initialDeleted.has(r.receiptNo)
  );
  if (cached.length > 0) {
    onUpdate(cached);
  }

  return onSnapshot(
    docRef,
    async (snapshot) => {
      let items: ProgramReceipt[] = [];
      let firestoreDeleted: string[] = [];
      if (snapshot.exists()) {
        const data = snapshot.data();
        if (Array.isArray(data.list)) {
          items = data.list;
        }
        if (Array.isArray(data.deletedReceiptNos)) {
          firestoreDeleted = data.deletedReceiptNos;
        }
      }

      // Gabungkan senarai ID/No. Resit yang telah dipadam secara kekal
      const deletedSet = new Set<string>([...firestoreDeleted, ...getLocalDeletedReceipts()]);
      if (deletedSet.size > 0) {
        setLocalDeletedReceipts(Array.from(deletedSet));
      }

      // Tapis item yang telah dipadam
      items = items.filter(r => !deletedSet.has(r.id) && !deletedSet.has(r.receiptNo));

      // Gabungkan dengan cache tempatan jika ada item baharu (yang tidak dipadam)
      const localItems = getLocalReceipts().filter(
        r => !deletedSet.has(r.id) && !deletedSet.has(r.receiptNo)
      );
      const existingIds = new Set(items.map(r => r.id || r.receiptNo));
      localItems.forEach(l => {
        if (!existingIds.has(l.id || l.receiptNo)) {
          items.push(l);
          existingIds.add(l.id || l.receiptNo);
        }
      });

      // Pemulihan automatik dari rekod lejar (alumni-transactions) jika wujud resit (abaikan yang telah dipadam)
      try {
        const txSnap = await getDocs(collection(db, COLLECTIONS.TRANSACTIONS));
        txSnap.forEach(d => {
          const t = d.data() as Transaction;
          const match = (t.description || '').match(/\[(INV-[^\]]+)\]\s*(.*?)\s*-\s*(.*)/);
          if (match) {
            const rNo = match[1];
            const pName = match[2];
            const progName = match[3];
            const generatedId = `REC-${t.id || d.id}`;
            if (deletedSet.has(rNo) || deletedSet.has(generatedId)) {
              return;
            }
            const found = items.some(r => r.receiptNo === rNo);
            if (!found) {
              items.push({
                id: generatedId,
                receiptNo: rNo,
                date: t.date ? t.date.substring(0, 10) : new Date().toISOString().substring(0, 10),
                payerName: pName,
                programName: progName,
                paymentCategory: 'Bayaran Program Khas',
                paymentMethod: 'Pindahan Bank (Online)',
                referenceNo: `REF-${t.id || 'AUTO'}`,
                amount: Number(t.amount || 0),
                description: `Bayaran bagi ${progName}`,
                receivedBy: 'SITI NURHAWA NABILAH BINTI FEDELIS',
                status: 'Lunas',
                createdAt: t.date || new Date().toISOString(),
                autoLedgerSync: true
              });
            }
          }
        });
      } catch (scanErr) {
        console.warn('Note on tx auto-recovery:', scanErr);
      }

      // Susun mengikut tarikh terkini dahulu
      items.sort((a, b) => new Date(b.date || b.createdAt).getTime() - new Date(a.date || a.createdAt).getTime());
      
      setLocalReceipts(items);
      onUpdate(items);
    },
    (err) => {
      console.warn('Warning listening to alumni-config/receipts, using local cache:', err);
      const deletedSet = new Set(getLocalDeletedReceipts());
      const fallback = getLocalReceipts().filter(
        r => !deletedSet.has(r.id) && !deletedSet.has(r.receiptNo)
      );
      if (fallback.length > 0) {
        onUpdate(fallback);
      }
      if (onError) onError(err);
    }
  );
}

export async function addOrUpdateReceipt(receipt: ProgramReceipt): Promise<boolean> {
  try {
    const docId = receipt.id || `REC-${Date.now()}`;
    const cleanReceipt = Object.fromEntries(
      Object.entries({ ...receipt, id: docId }).filter(([_, v]) => v !== undefined)
    ) as unknown as ProgramReceipt;

    // Pastikan jika nombor resit ini pernah dipadam, ia dikeluarkan dari senarai padam apabila ditambah semula secara manual
    const localDeleted = getLocalDeletedReceipts().filter(
      k => k !== cleanReceipt.id && k !== cleanReceipt.receiptNo
    );
    setLocalDeletedReceipts(localDeleted);

    // 1. Simpan ke local cache serta-merta
    const local = getLocalReceipts();
    const updatedLocal = [cleanReceipt, ...local.filter(r => r.id !== cleanReceipt.id && r.receiptNo !== cleanReceipt.receiptNo)];
    setLocalReceipts(updatedLocal);

    // 2. Simpan ke dokumen Firestore 'alumni-config/receipts'
    const docRef = doc(db, COLLECTIONS.CONFIG, 'receipts');
    const snap = await getDoc(docRef);
    let currentList: ProgramReceipt[] = [];
    let currentDeleted: string[] = [];
    if (snap.exists()) {
      const data = snap.data();
      if (Array.isArray(data?.list)) currentList = data.list;
      if (Array.isArray(data?.deletedReceiptNos)) currentDeleted = data.deletedReceiptNos;
    }
    const updatedFirestore = [cleanReceipt, ...currentList.filter(r => r.id !== cleanReceipt.id && r.receiptNo !== cleanReceipt.receiptNo)];
    const updatedDeleted = currentDeleted.filter(k => k !== cleanReceipt.id && k !== cleanReceipt.receiptNo);
    await setDoc(
      docRef,
      { list: updatedFirestore, deletedReceiptNos: updatedDeleted, updatedAt: new Date().toISOString() },
      { merge: true }
    );
    
    return true;
  } catch (err) {
    console.error('Error saving program receipt to Firestore config:', err);
    return true; // Tetap benar kerana sudah tersimpan dalam cache tempatan
  }
}

export async function deleteReceiptFromFirestore(id: string, receiptNo?: string): Promise<boolean> {
  try {
    // 1. Kenal pasti semua kunci (id & receiptNo) untuk dipadam secara kekal
    const local = getLocalReceipts();
    const matchedLocal = local.find(r => r.id === id || r.receiptNo === id || (receiptNo && r.receiptNo === receiptNo));
    const keysToDelete = [id, receiptNo, matchedLocal?.id, matchedLocal?.receiptNo].filter(
      (v): v is string => Boolean(v && v.trim())
    );

    const updatedDeletedLocal = Array.from(new Set([...getLocalDeletedReceipts(), ...keysToDelete]));
    setLocalDeletedReceipts(updatedDeletedLocal);

    // 2. Padam dari local cache
    const deleteSet = new Set(updatedDeletedLocal);
    const updatedLocal = local.filter(r => !deleteSet.has(r.id) && !deleteSet.has(r.receiptNo));
    setLocalReceipts(updatedLocal);

    // 3. Padam dari Firestore & rekodkan dalam deletedReceiptNos supaya tidak dipulihkan semula
    const docRef = doc(db, COLLECTIONS.CONFIG, 'receipts');
    const snap = await getDoc(docRef);
    let currentList: ProgramReceipt[] = [];
    let currentDeleted: string[] = [];
    if (snap.exists()) {
      const data = snap.data();
      if (Array.isArray(data?.list)) currentList = data.list;
      if (Array.isArray(data?.deletedReceiptNos)) currentDeleted = data.deletedReceiptNos;
    }

    const matchedRemote = currentList.find(r => r.id === id || r.receiptNo === id || (receiptNo && r.receiptNo === receiptNo));
    if (matchedRemote?.id) deleteSet.add(matchedRemote.id);
    if (matchedRemote?.receiptNo) deleteSet.add(matchedRemote.receiptNo);

    const mergedDeleted = Array.from(new Set([...currentDeleted, ...Array.from(deleteSet)]));
    setLocalDeletedReceipts(mergedDeleted);

    const updatedFirestore = currentList.filter(r => !deleteSet.has(r.id) && !deleteSet.has(r.receiptNo));
    await setDoc(
      docRef,
      { list: updatedFirestore, deletedReceiptNos: mergedDeleted, updatedAt: new Date().toISOString() },
      { merge: true }
    );
    return true;
  } catch (err) {
    console.error('Error deleting program receipt from Firestore:', err);
    return true;
  }
}

/**
 * Seragamkan semua nombor ahli dalam Firestore kepada format piawai rasmi: PAKKBS-xxxxx
 */
export async function standardizeAllMemberNumbersInFirestore(): Promise<{ success: boolean; count: number; error?: string }> {
  try {
    const colRef = collection(db, COLLECTIONS.MEMBERS);
    const snap = await getDocs(colRef);
    let maxKnown = 0;
    const docsToUpdate: { ref: any; newNo: string }[] = [];

    // Cari nombor siri tertinggi sedia ada yang standard PAKKBS-xxxxx
    snap.forEach((docSnap) => {
      const data = docSnap.data() as AlumniMember;
      const no = (data.noAhli || '').trim();
      const m = no.match(/^PAKKBS-(\d{5})$/);
      if (m) {
        const val = parseInt(m[1], 10);
        if (val > maxKnown && val < 900000) maxKnown = val;
      }
    });

    let counter = maxKnown;
    snap.forEach((docSnap) => {
      const data = docSnap.data() as AlumniMember;
      const no = (data.noAhli || '').trim();
      const isAlreadyStandard = /^PAKKBS-\d{5}$/.test(no);
      if (!isAlreadyStandard) {
        let finalNum = 0;
        const digits = no.replace(/\D/g, '');
        if (digits && parseInt(digits, 10) > 0 && parseInt(digits, 10) < 900000) {
          finalNum = parseInt(digits, 10);
        } else {
          counter++;
          finalNum = counter;
        }
        const standardized = `PAKKBS-${String(finalNum).padStart(5, '0')}`;
        docsToUpdate.push({ ref: docSnap.ref, newNo: standardized });
      }
    });

    if (docsToUpdate.length === 0) {
      return { success: true, count: 0 };
    }

    const chunkSize = 400;
    for (let i = 0; i < docsToUpdate.length; i += chunkSize) {
      const chunk = docsToUpdate.slice(i, i + chunkSize);
      const batch = writeBatch(db);
      chunk.forEach(item => {
        batch.update(item.ref, { noAhli: item.newNo });
      });
      await batch.commit();
    }

    return { success: true, count: docsToUpdate.length };
  } catch (err: any) {
    console.error('Error in standardizeAllMemberNumbersInFirestore:', err);
    return { success: false, count: 0, error: err.message };
  }
}

const LOCAL_HOMECOMING_KEY = 'alumni_kkbs_homecoming_registrations_cache';

const getLocalHomecomingRegistrations = (): HomecomingRegistration[] => {
  try {
    const raw = localStorage.getItem(LOCAL_HOMECOMING_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const setLocalHomecomingRegistrations = (list: HomecomingRegistration[]) => {
  try {
    localStorage.setItem(LOCAL_HOMECOMING_KEY, JSON.stringify(list));
  } catch {}
};

/**
 * Real-time listener untuk pendaftaran program Alumni Homecoming Night
 * Disimpan dalam dokumen 'homecoming_registrations' di bawah koleksi 'alumni-config'
 */
export function subscribeToHomecomingRegistrations(
  onUpdate: (registrations: HomecomingRegistration[]) => void,
  onError?: (err: any) => void
): Unsubscribe {
  const docRef = doc(db, COLLECTIONS.CONFIG, 'homecoming_registrations');

  const cached = getLocalHomecomingRegistrations();
  if (cached.length > 0) {
    onUpdate(cached);
  }

  return onSnapshot(
    docRef,
    (snapshot) => {
      let items: HomecomingRegistration[] = [];
      if (snapshot.exists()) {
        const data = snapshot.data();
        if (Array.isArray(data.list)) {
          items = data.list;
        }
      }

      const localItems = getLocalHomecomingRegistrations();
      const existingIds = new Set(items.map(r => r.id));
      localItems.forEach(l => {
        if (!existingIds.has(l.id)) {
          items.push(l);
          existingIds.add(l.id);
        }
      });

      items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setLocalHomecomingRegistrations(items);
      onUpdate(items);
    },
    (err) => {
      console.warn('Warning listening to alumni-config/homecoming_registrations, using local cache:', err);
      const fallback = getLocalHomecomingRegistrations();
      if (fallback.length > 0) {
        onUpdate(fallback);
      }
      if (onError) onError(err);
    }
  );
}

export async function addOrUpdateHomecomingRegistration(
  registration: HomecomingRegistration
): Promise<boolean> {
  try {
    const docId = registration.id || `HCN-${Date.now()}`;
    const cleanReg = Object.fromEntries(
      Object.entries({ ...registration, id: docId }).filter(([_, v]) => v !== undefined)
    ) as unknown as HomecomingRegistration;

    const local = getLocalHomecomingRegistrations();
    const updatedLocal = [cleanReg, ...local.filter(r => r.id !== cleanReg.id)];
    setLocalHomecomingRegistrations(updatedLocal);

    const docRef = doc(db, COLLECTIONS.CONFIG, 'homecoming_registrations');
    const snap = await getDoc(docRef);
    let currentList: HomecomingRegistration[] = [];
    if (snap.exists() && Array.isArray(snap.data()?.list)) {
      currentList = snap.data()?.list;
    }
    const updatedFirestore = [cleanReg, ...currentList.filter(r => r.id !== cleanReg.id)];
    await setDoc(docRef, { list: updatedFirestore, updatedAt: new Date().toISOString() }, { merge: true });
    return true;
  } catch (err) {
    console.error('Error saving homecoming registration to Firestore:', err);
    return true;
  }
}

export async function deleteHomecomingRegistrationFromFirestore(id: string): Promise<boolean> {
  try {
    const local = getLocalHomecomingRegistrations();
    const updatedLocal = local.filter(r => r.id !== id);
    setLocalHomecomingRegistrations(updatedLocal);

    const docRef = doc(db, COLLECTIONS.CONFIG, 'homecoming_registrations');
    const snap = await getDoc(docRef);
    if (snap.exists() && Array.isArray(snap.data()?.list)) {
      const currentList: HomecomingRegistration[] = snap.data()?.list;
      const updatedFirestore = currentList.filter(r => r.id !== id);
      await setDoc(docRef, { list: updatedFirestore, updatedAt: new Date().toISOString() }, { merge: true });
    }
    return true;
  } catch (err) {
    console.error('Error deleting homecoming registration:', err);
    return true;
  }
}
