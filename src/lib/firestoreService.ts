import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { deleteObject, ref as storageRef, uploadBytes } from 'firebase/storage';
import { db, handleFirestoreError, OperationType, storage } from './firebase';
import {
  BAR_COUNCIL_DEFAULT_LAWS,
  getTodayDateId,
  makeSafeId,
  type ChunkStatus,
  type DailyStudyLog,
  type ExamAttempt,
  type Law,
  type LawCategory,
  type PdfDocument,
  type PdfPage,
  type PdfStatus,
  type PersonalNote,
  type ProcessingChunk,
  type StorageMode,
  type StudyBackupPayload,
  type StudyItem,
  type StudyItemType,
  type ThemeMode,
  type UserProfile,
} from '../types';
import { deletePdfBlobLocal, savePdfBlobLocal } from './offlineDb';

const clip = (val: string, max: number): string => String(val ?? '').slice(0, max);

// ===== User Profile =====
export async function ensureUserProfile(user: {
  uid: string;
  displayName: string | null;
  email: string | null;
}): Promise<UserProfile> {
  const path = `users/${user.uid}`;
  const docRef = doc(db, 'users', user.uid);
  try {
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return snap.data() as UserProfile;
    }
    const profile: Omit<UserProfile, 'createdAt' | 'updatedAt'> = {
      uid: user.uid,
      displayName: clip(user.displayName || 'আইন শিক্ষার্থী', 120),
      email: clip(user.email || '', 200),
      dailyGoalMinutes: 60,
      dailyMcqGoal: 25,
      examDate: '',
      totalStudyMinutes: 0,
      streakDays: 0,
      lastStudyDate: '',
      theme: 'light',
    };
    await setDoc(docRef, {
      ...profile,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    // Seed the 7 official Bangladesh Bar Council syllabus subjects once on initial profile creation
    await seedDefaultBarCouncilLaws(user.uid);
    return profile;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function seedDefaultBarCouncilLaws(uid: string): Promise<void> {
  const path = `users/${uid}/laws`;
  try {
    const batch = writeBatch(db);
    for (const law of BAR_COUNCIL_DEFAULT_LAWS) {
      const ref = doc(db, 'users', uid, 'laws', law.id);
      batch.set(ref, {
        ownerId: uid,
        name: clip(law.name, 160),
        shortCode: clip(law.shortCode, 32),
        category: law.category,
        description: clip(law.description, 600),
        order: law.order,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function updateUserProfile(
  uid: string,
  updates: Partial<{
    displayName: string;
    dailyGoalMinutes: number;
    dailyMcqGoal: number;
    examDate: string;
    totalStudyMinutes: number;
    streakDays: number;
    lastStudyDate: string;
    theme: ThemeMode;
  }>,
): Promise<void> {
  const path = `users/${uid}`;
  try {
    const safeUpdates: Record<string, unknown> = { updatedAt: serverTimestamp() };
    if (updates.displayName !== undefined) safeUpdates.displayName = clip(updates.displayName, 120);
    if (updates.dailyGoalMinutes !== undefined)
      safeUpdates.dailyGoalMinutes = Math.max(5, Math.min(720, Math.round(updates.dailyGoalMinutes)));
    if (updates.dailyMcqGoal !== undefined)
      safeUpdates.dailyMcqGoal = Math.max(5, Math.min(500, Math.round(updates.dailyMcqGoal)));
    if (updates.examDate !== undefined) safeUpdates.examDate = clip(updates.examDate, 20);
    if (updates.totalStudyMinutes !== undefined)
      safeUpdates.totalStudyMinutes = Math.max(0, Math.min(1000000, Math.round(updates.totalStudyMinutes)));
    if (updates.streakDays !== undefined)
      safeUpdates.streakDays = Math.max(0, Math.min(10000, Math.round(updates.streakDays)));
    if (updates.lastStudyDate !== undefined) safeUpdates.lastStudyDate = clip(updates.lastStudyDate, 20);
    if (updates.theme !== undefined) safeUpdates.theme = updates.theme;

    await updateDoc(doc(db, 'users', uid), safeUpdates);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

// ===== Laws =====
export async function listLaws(uid: string): Promise<Law[]> {
  const path = `users/${uid}/laws`;
  try {
    const q = query(
      collection(db, 'users', uid, 'laws'),
      where('ownerId', '==', uid),
      limit(100),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<Law, 'id'>) }))
      .sort((a, b) => a.order - b.order);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function createLaw(
  uid: string,
  input: {
    id?: string;
    name: string;
    shortCode: string;
    category: LawCategory;
    description: string;
    order: number;
  },
): Promise<Law> {
  const id = input.id && /^[a-zA-Z0-9_\-]+$/.test(input.id) ? input.id : makeSafeId('law');
  const path = `users/${uid}/laws/${id}`;
  const docData = {
    ownerId: uid,
    name: clip(input.name.trim(), 160),
    shortCode: clip(input.shortCode.trim(), 32),
    category: input.category,
    description: clip(input.description.trim(), 600),
    order: Math.max(0, Math.min(1000, Math.round(input.order))),
  };
  try {
    await setDoc(doc(db, 'users', uid, 'laws', id), {
      ...docData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { id, ...docData };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function deleteLaw(uid: string, lawId: string): Promise<void> {
  const path = `users/${uid}/laws/${lawId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'laws', lawId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

// ===== PDFs & Pages =====
export async function listPdfs(uid: string): Promise<PdfDocument[]> {
  const path = `users/${uid}/pdfs`;
  try {
    const q = query(
      collection(db, 'users', uid, 'pdfs'),
      where('ownerId', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(100),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PdfDocument, 'id'>) }));
  } catch {
    // Fallback without orderBy in case index is not present yet
    try {
      const q = query(
        collection(db, 'users', uid, 'pdfs'),
        where('ownerId', '==', uid),
        limit(100),
      );
      const snap = await getDocs(q);
      return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PdfDocument, 'id'>) }));
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, path);
    }
  }
}

export async function createPdfRecord(
  uid: string,
  input: {
    id: string;
    title: string;
    fileName: string;
    fileHash: string;
    fileSizeBytes: number;
    pageCount: number;
    lawId: string;
    lawName: string;
    status: PdfStatus;
    processedPages: number;
    totalChunks: number;
    processedChunks: number;
    storagePath: string;
    storageMode: StorageMode;
  },
): Promise<PdfDocument> {
  const path = `users/${uid}/pdfs/${input.id}`;
  const docData = {
    ownerId: uid,
    title: clip(input.title.trim() || input.fileName, 200),
    fileName: clip(input.fileName, 200),
    fileHash: clip(input.fileHash.replace(/[^a-zA-Z0-9_\-]/g, ''), 128),
    fileSizeBytes: Math.max(0, Math.min(104857600, Math.round(input.fileSizeBytes))),
    pageCount: Math.max(0, Math.min(3000, Math.round(input.pageCount))),
    lawId: clip(input.lawId, 128),
    lawName: clip(input.lawName, 160),
    status: input.status,
    processedPages: Math.max(0, Math.min(3000, Math.round(input.processedPages))),
    totalChunks: Math.max(0, Math.min(1000, Math.round(input.totalChunks))),
    processedChunks: Math.max(0, Math.min(1000, Math.round(input.processedChunks))),
    errorMessage: '',
    storagePath: clip(input.storagePath, 300),
    storageMode: input.storageMode,
  };
  try {
    await setDoc(doc(db, 'users', uid, 'pdfs', input.id), {
      ...docData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { id: input.id, ...docData };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function updatePdfRecord(
  uid: string,
  pdfId: string,
  updates: Partial<{
    title: string;
    pageCount: number;
    lawId: string;
    lawName: string;
    status: PdfStatus;
    processedPages: number;
    totalChunks: number;
    processedChunks: number;
    errorMessage: string;
    storagePath: string;
    storageMode: StorageMode;
  }>,
): Promise<void> {
  const path = `users/${uid}/pdfs/${pdfId}`;
  try {
    const safeUpdates: Record<string, unknown> = { updatedAt: serverTimestamp() };
    if (updates.title !== undefined) safeUpdates.title = clip(updates.title, 200);
    if (updates.pageCount !== undefined) safeUpdates.pageCount = Math.max(0, Math.min(3000, Math.round(updates.pageCount)));
    if (updates.lawId !== undefined) safeUpdates.lawId = clip(updates.lawId, 128);
    if (updates.lawName !== undefined) safeUpdates.lawName = clip(updates.lawName, 160);
    if (updates.status !== undefined) safeUpdates.status = updates.status;
    if (updates.processedPages !== undefined)
      safeUpdates.processedPages = Math.max(0, Math.min(3000, Math.round(updates.processedPages)));
    if (updates.totalChunks !== undefined)
      safeUpdates.totalChunks = Math.max(0, Math.min(1000, Math.round(updates.totalChunks)));
    if (updates.processedChunks !== undefined)
      safeUpdates.processedChunks = Math.max(0, Math.min(1000, Math.round(updates.processedChunks)));
    if (updates.errorMessage !== undefined) safeUpdates.errorMessage = clip(updates.errorMessage, 600);
    if (updates.storagePath !== undefined) safeUpdates.storagePath = clip(updates.storagePath, 300);
    if (updates.storageMode !== undefined) safeUpdates.storageMode = updates.storageMode;
    await updateDoc(doc(db, 'users', uid, 'pdfs', pdfId), safeUpdates);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

/**
 * Always saves the PDF blob locally in IndexedDB for instant offline Android access,
 * and attempts Firebase Storage sync only when requested (never failing upload if Storage isn't enabled on Spark tier).
 */
export async function storePdfFile(
  uid: string,
  pdfId: string,
  file: File,
  tryCloudStorage: boolean,
): Promise<{ storageMode: StorageMode; storagePath: string; cloudNote?: string }> {
  await savePdfBlobLocal(pdfId, file);
  if (!tryCloudStorage || file.size > 24 * 1024 * 1024) {
    return { storageMode: 'indexeddb', storagePath: '' };
  }
  const safeName = file.name.replace(/[^a-zA-Z0-9._\-]/g, '_').slice(0, 120) || 'document.pdf';
  const cloudPath = `users/${uid}/pdfs/${pdfId}/${safeName}`;
  try {
    const fileRef = storageRef(storage, cloudPath);
    await uploadBytes(fileRef, file, { contentType: 'application/pdf' });
    return { storageMode: 'firebase_storage', storagePath: cloudPath };
  } catch {
    return {
      storageMode: 'indexeddb',
      storagePath: '',
      cloudNote: 'ফ্রি প্ল্যানে PDF ফাইলটি নিরাপদে আপনার ফোনে (অফলাইন স্টোরেজে) সংরক্ষিত হয়েছে এবং সব পৃষ্ঠার টেক্সট ক্লাউড ডাটাবেজে সেভ হয়েছে।',
    };
  }
}

export async function savePdfPagesBatch(
  uid: string,
  pdfId: string,
  pages: Array<{ pageNumber: number; text: string; charCount: number }>,
): Promise<void> {
  const path = `users/${uid}/pdfs/${pdfId}/pages`;
  // Commit in groups of 15 to respect Firestore batch limits and keep mobile memory low
  for (let i = 0; i < pages.length; i += 15) {
    const slice = pages.slice(i, i + 15);
    const batch = writeBatch(db);
    for (const p of slice) {
      const pageId = `p_${String(p.pageNumber).padStart(4, '0')}`;
      const text = clip(p.text, 44000);
      batch.set(doc(db, 'users', uid, 'pdfs', pdfId, 'pages', pageId), {
        ownerId: uid,
        pdfId,
        pageNumber: p.pageNumber,
        text,
        charCount: text.length,
        createdAt: serverTimestamp(),
      });
    }
    try {
      await batch.commit();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  }
}

export async function listPdfPages(uid: string, pdfId: string): Promise<PdfPage[]> {
  const path = `users/${uid}/pdfs/${pdfId}/pages`;
  try {
    const q = query(
      collection(db, 'users', uid, 'pdfs', pdfId, 'pages'),
      where('ownerId', '==', uid),
      limit(300),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<PdfPage, 'id'>) }))
      .sort((a, b) => a.pageNumber - b.pageNumber);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function deletePdfAndChildren(
  uid: string,
  pdf: PdfDocument,
  chunks: ProcessingChunk[],
): Promise<void> {
  // Delete local blob
  await deletePdfBlobLocal(pdf.id);
  // Best-effort Firebase Storage deletion
  if (pdf.storageMode === 'firebase_storage' && pdf.storagePath) {
    try {
      await deleteObject(storageRef(storage, pdf.storagePath));
    } catch {
      // Ignore if already deleted
    }
  }
  // Delete extracted pages
  try {
    const pages = await listPdfPages(uid, pdf.id);
    for (let i = 0; i < pages.length; i += 25) {
      const batch = writeBatch(db);
      for (const p of pages.slice(i, i + 25)) {
        batch.delete(doc(db, 'users', uid, 'pdfs', pdf.id, 'pages', p.id));
      }
      await batch.commit();
    }
  } catch {
    // Continue deletion
  }
  // Delete chunks
  const ownChunks = chunks.filter((c) => c.pdfId === pdf.id);
  for (let i = 0; i < ownChunks.length; i += 25) {
    const batch = writeBatch(db);
    for (const c of ownChunks.slice(i, i + 25)) {
      batch.delete(doc(db, 'users', uid, 'chunks', c.id));
    }
    await batch.commit();
  }
  const path = `users/${uid}/pdfs/${pdf.id}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'pdfs', pdf.id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

// ===== Processing Chunks =====
export async function listChunks(uid: string): Promise<ProcessingChunk[]> {
  const path = `users/${uid}/chunks`;
  try {
    const q = query(
      collection(db, 'users', uid, 'chunks'),
      where('ownerId', '==', uid),
      limit(300),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<ProcessingChunk, 'id'>) }))
      .sort((a, b) => a.chunkIndex - b.chunkIndex);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function createChunksBatch(
  uid: string,
  pdfId: string,
  lawId: string,
  planned: Array<{ chunkIndex: number; startPage: number; endPage: number }>,
): Promise<ProcessingChunk[]> {
  const created: ProcessingChunk[] = [];
  const path = `users/${uid}/chunks`;
  for (let i = 0; i < planned.length; i += 20) {
    const slice = planned.slice(i, i + 20);
    const batch = writeBatch(db);
    for (const ch of slice) {
      const id = `${pdfId}_c${String(ch.chunkIndex).padStart(3, '0')}`;
      const row = {
        ownerId: uid,
        pdfId,
        lawId: clip(lawId, 128),
        chapterTitle: '',
        chunkIndex: ch.chunkIndex,
        startPage: ch.startPage,
        endPage: ch.endPage,
        status: 'pending' as ChunkStatus,
        errorMessage: '',
        itemsGenerated: 0,
        attempts: 0,
      };
      batch.set(doc(db, 'users', uid, 'chunks', id), {
        ...row,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      created.push({ id, ...row });
    }
    try {
      await batch.commit();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  }
  return created;
}

export async function updateChunk(
  uid: string,
  chunkId: string,
  updates: Partial<{
    chapterTitle: string;
    status: ChunkStatus;
    errorMessage: string;
    itemsGenerated: number;
    attempts: number;
  }>,
): Promise<void> {
  const path = `users/${uid}/chunks/${chunkId}`;
  try {
    const safe: Record<string, unknown> = { updatedAt: serverTimestamp() };
    if (updates.chapterTitle !== undefined) safe.chapterTitle = clip(updates.chapterTitle, 200);
    if (updates.status !== undefined) safe.status = updates.status;
    if (updates.errorMessage !== undefined) safe.errorMessage = clip(updates.errorMessage, 600);
    if (updates.itemsGenerated !== undefined)
      safe.itemsGenerated = Math.max(0, Math.min(500, Math.round(updates.itemsGenerated)));
    if (updates.attempts !== undefined)
      safe.attempts = Math.max(0, Math.min(50, Math.round(updates.attempts)));
    await updateDoc(doc(db, 'users', uid, 'chunks', chunkId), safe);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

// ===== Study Items =====
export async function listStudyItems(uid: string): Promise<StudyItem[]> {
  const path = `users/${uid}/studyItems`;
  try {
    const q = query(
      collection(db, 'users', uid, 'studyItems'),
      where('ownerId', '==', uid),
      limit(500),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StudyItem, 'id'>) }));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveStudyItemsBatch(
  uid: string,
  items: Array<Omit<StudyItem, 'id' | 'ownerId' | 'createdAt' | 'updatedAt'>>,
): Promise<StudyItem[]> {
  const saved: StudyItem[] = [];
  const path = `users/${uid}/studyItems`;
  for (let i = 0; i < items.length; i += 20) {
    const slice = items.slice(i, i + 20);
    const batch = writeBatch(db);
    for (const raw of slice) {
      const id = makeSafeId('item');
      const isMcq = raw.type === 'mcq';
      const opts = isMcq
        ? (raw.options || []).slice(0, 4).map((o) => clip(o, 500))
        : [];
      const row = {
        ownerId: uid,
        pdfId: clip(raw.pdfId, 128),
        pdfTitle: clip(raw.pdfTitle, 200),
        lawId: clip(raw.lawId, 128),
        lawName: clip(raw.lawName, 160),
        chapterTitle: clip(raw.chapterTitle, 200),
        sectionNumber: clip(raw.sectionNumber, 80),
        type: raw.type as StudyItemType,
        title: clip(raw.title.trim() || 'আইনগত বিষয়', 300),
        originalText: clip(raw.originalText, 12000),
        explanationBn: clip(raw.explanationBn, 10000),
        question: clip(raw.question, 2000),
        options: opts,
        correctIndex: isMcq ? Math.max(-1, Math.min(3, Math.round(raw.correctIndex))) : -1,
        modelAnswer: clip(raw.modelAnswer, 12000),
        sourcePage: Math.max(0, Math.min(3000, Math.round(raw.sourcePage))),
        sourceEndPage: Math.max(0, Math.min(3000, Math.round(raw.sourceEndPage || raw.sourcePage))),
        sourceQuote: clip(raw.sourceQuote, 1200),
        needsReview: Boolean(raw.needsReview),
        uncertaintyNote: clip(raw.uncertaintyNote, 600),
        isEditedByUser: Boolean(raw.isEditedByUser),
        isBookmarked: Boolean(raw.isBookmarked),
        isMastered: Boolean(raw.isMastered),
        personalNote: clip(raw.personalNote, 4000),
      };
      batch.set(doc(db, 'users', uid, 'studyItems', id), {
        ...row,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      saved.push({ id, ...row });
    }
    try {
      await batch.commit();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  }
  return saved;
}

export async function updateStudyItemState(
  uid: string,
  itemId: string,
  updates: Partial<{ isBookmarked: boolean; isMastered: boolean; personalNote: string }>,
): Promise<void> {
  const path = `users/${uid}/studyItems/${itemId}`;
  try {
    const safe: Record<string, unknown> = { updatedAt: serverTimestamp() };
    if (updates.isBookmarked !== undefined) safe.isBookmarked = updates.isBookmarked;
    if (updates.isMastered !== undefined) safe.isMastered = updates.isMastered;
    if (updates.personalNote !== undefined) safe.personalNote = clip(updates.personalNote, 4000);
    await updateDoc(doc(db, 'users', uid, 'studyItems', itemId), safe);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function updateStudyItemContent(
  uid: string,
  itemId: string,
  item: Partial<StudyItem>,
): Promise<void> {
  const path = `users/${uid}/studyItems/${itemId}`;
  try {
    const safe: Record<string, unknown> = {
      updatedAt: serverTimestamp(),
      isEditedByUser: true,
    };
    if (item.lawId !== undefined) safe.lawId = clip(item.lawId, 128);
    if (item.lawName !== undefined) safe.lawName = clip(item.lawName, 160);
    if (item.chapterTitle !== undefined) safe.chapterTitle = clip(item.chapterTitle, 200);
    if (item.sectionNumber !== undefined) safe.sectionNumber = clip(item.sectionNumber, 80);
    if (item.title !== undefined) safe.title = clip(item.title.trim() || 'আইনগত বিষয়', 300);
    if (item.originalText !== undefined) safe.originalText = clip(item.originalText, 12000);
    if (item.explanationBn !== undefined) safe.explanationBn = clip(item.explanationBn, 10000);
    if (item.question !== undefined) safe.question = clip(item.question, 2000);
    if (item.options !== undefined) safe.options = item.options.slice(0, 4).map((o) => clip(o, 500));
    if (item.correctIndex !== undefined)
      safe.correctIndex = Math.max(-1, Math.min(3, Math.round(item.correctIndex)));
    if (item.modelAnswer !== undefined) safe.modelAnswer = clip(item.modelAnswer, 12000);
    if (item.sourcePage !== undefined)
      safe.sourcePage = Math.max(0, Math.min(3000, Math.round(item.sourcePage)));
    if (item.sourceEndPage !== undefined)
      safe.sourceEndPage = Math.max(0, Math.min(3000, Math.round(item.sourceEndPage)));
    if (item.sourceQuote !== undefined) safe.sourceQuote = clip(item.sourceQuote, 1200);
    if (item.needsReview !== undefined) safe.needsReview = Boolean(item.needsReview);
    if (item.uncertaintyNote !== undefined) safe.uncertaintyNote = clip(item.uncertaintyNote, 600);
    if (item.isBookmarked !== undefined) safe.isBookmarked = Boolean(item.isBookmarked);
    if (item.isMastered !== undefined) safe.isMastered = Boolean(item.isMastered);
    if (item.personalNote !== undefined) safe.personalNote = clip(item.personalNote, 4000);
    await updateDoc(doc(db, 'users', uid, 'studyItems', itemId), safe);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function deleteStudyItem(uid: string, itemId: string): Promise<void> {
  const path = `users/${uid}/studyItems/${itemId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'studyItems', itemId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

// ===== Exam Attempts =====
export async function listExamAttempts(uid: string): Promise<ExamAttempt[]> {
  const path = `users/${uid}/examAttempts`;
  try {
    const q = query(
      collection(db, 'users', uid, 'examAttempts'),
      where('ownerId', '==', uid),
      limit(100),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ExamAttempt, 'id'>) }));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveExamAttempt(
  uid: string,
  input: Omit<ExamAttempt, 'id' | 'ownerId' | 'createdAt'>,
): Promise<ExamAttempt> {
  const id = makeSafeId('exam');
  const path = `users/${uid}/examAttempts/${id}`;
  const qIds = input.questionIds.slice(0, 100);
  const ans = input.answers.slice(0, qIds.length).map((a) => Math.round(a));
  const docData = {
    ownerId: uid,
    title: clip(input.title.trim() || 'মক পরীক্ষা', 200),
    mode: input.mode,
    lawId: clip(input.lawId, 128),
    durationSeconds: Math.max(0, Math.min(18000, Math.round(input.durationSeconds))),
    elapsedSeconds: Math.max(0, Math.min(18000, Math.round(input.elapsedSeconds))),
    totalQuestions: Math.max(1, Math.min(100, qIds.length)),
    answeredCount: Math.max(0, Math.min(100, Math.round(input.answeredCount))),
    correctCount: Math.max(0, Math.min(100, Math.round(input.correctCount))),
    wrongCount: Math.max(0, Math.min(100, Math.round(input.wrongCount))),
    finalScore: Number(Math.max(-100, Math.min(100, input.finalScore)).toFixed(2)),
    scorePercent: Number(Math.max(0, Math.min(100, input.scorePercent)).toFixed(2)),
    negativeMarking: Boolean(input.negativeMarking),
    questionIds: qIds,
    answers: ans,
  };
  try {
    await setDoc(doc(db, 'users', uid, 'examAttempts', id), {
      ...docData,
      createdAt: serverTimestamp(),
    });
    return { id, ...docData };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function deleteExamAttempt(uid: string, attemptId: string): Promise<void> {
  const path = `users/${uid}/examAttempts/${attemptId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'examAttempts', attemptId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

// ===== Daily Logs =====
export async function listDailyLogs(uid: string): Promise<DailyStudyLog[]> {
  const path = `users/${uid}/dailyLogs`;
  try {
    const q = query(
      collection(db, 'users', uid, 'dailyLogs'),
      where('ownerId', '==', uid),
      limit(120),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<DailyStudyLog, 'id'>) }))
      .sort((a, b) => b.date.localeCompare(a.date));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function bumpDailyLog(
  uid: string,
  existingLog: DailyStudyLog | undefined,
  delta: Partial<{
    studyMinutes: number;
    mcqsPracticed: number;
    mcqsCorrect: number;
    provisionsRead: number;
    examsCompleted: number;
  }>,
): Promise<DailyStudyLog> {
  const dateId = getTodayDateId();
  const path = `users/${uid}/dailyLogs/${dateId}`;
  const next = {
    ownerId: uid,
    date: dateId,
    studyMinutes: Math.min(1440, (existingLog?.studyMinutes || 0) + (delta.studyMinutes || 0)),
    mcqsPracticed: Math.min(2000, (existingLog?.mcqsPracticed || 0) + (delta.mcqsPracticed || 0)),
    mcqsCorrect: Math.min(2000, (existingLog?.mcqsCorrect || 0) + (delta.mcqsCorrect || 0)),
    provisionsRead: Math.min(2000, (existingLog?.provisionsRead || 0) + (delta.provisionsRead || 0)),
    examsCompleted: Math.min(200, (existingLog?.examsCompleted || 0) + (delta.examsCompleted || 0)),
  };
  try {
    if (existingLog) {
      await updateDoc(doc(db, 'users', uid, 'dailyLogs', dateId), {
        studyMinutes: next.studyMinutes,
        mcqsPracticed: next.mcqsPracticed,
        mcqsCorrect: next.mcqsCorrect,
        provisionsRead: next.provisionsRead,
        examsCompleted: next.examsCompleted,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'users', uid, 'dailyLogs', dateId), {
        ...next,
        updatedAt: serverTimestamp(),
      });
    }
    return { id: dateId, ...next };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

// ===== Personal Notes =====
export async function listNotes(uid: string): Promise<PersonalNote[]> {
  const path = `users/${uid}/notes`;
  try {
    const q = query(
      collection(db, 'users', uid, 'notes'),
      where('ownerId', '==', uid),
      limit(200),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PersonalNote, 'id'>) }));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveNote(
  uid: string,
  input: Omit<PersonalNote, 'id' | 'ownerId' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
): Promise<PersonalNote> {
  const id = existingId || makeSafeId('note');
  const path = `users/${uid}/notes/${id}`;
  const docData = {
    ownerId: uid,
    title: clip(input.title.trim() || 'ব্যক্তিগত নোট', 200),
    content: clip(input.content.trim() || ' ', 15000),
    lawId: clip(input.lawId, 128),
    lawName: clip(input.lawName, 160),
    sectionRef: clip(input.sectionRef, 80),
    sourcePdfId: clip(input.sourcePdfId, 128),
    sourcePage: Math.max(0, Math.min(3000, Math.round(input.sourcePage || 0))),
    isPinned: Boolean(input.isPinned),
  };
  try {
    if (existingId) {
      await updateDoc(doc(db, 'users', uid, 'notes', id), {
        title: docData.title,
        content: docData.content,
        lawId: docData.lawId,
        lawName: docData.lawName,
        sectionRef: docData.sectionRef,
        sourcePdfId: docData.sourcePdfId,
        sourcePage: docData.sourcePage,
        isPinned: docData.isPinned,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'users', uid, 'notes', id), {
        ...docData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return { id, ...docData };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function deleteNote(uid: string, noteId: string): Promise<void> {
  const path = `users/${uid}/notes/${noteId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'notes', noteId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

// ===== Backup & Restore =====
export function buildBackupPayload(params: {
  laws: Law[];
  studyItems: StudyItem[];
  notes: PersonalNote[];
  dailyLogs: DailyStudyLog[];
}): StudyBackupPayload {
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    laws: params.laws.map(({ createdAt: _c, updatedAt: _u, ...rest }) => rest),
    studyItems: params.studyItems.map(({ createdAt: _c, updatedAt: _u, ...rest }) => rest),
    notes: params.notes.map(({ createdAt: _c, updatedAt: _u, ...rest }) => rest),
    dailyLogs: params.dailyLogs.map(({ updatedAt: _u, ...rest }) => rest),
  };
}

export async function restoreBackupPayload(
  uid: string,
  payload: StudyBackupPayload,
): Promise<{ restoredLaws: number; restoredItems: number; restoredNotes: number }> {
  let restoredLaws = 0;
  let restoredItems = 0;
  let restoredNotes = 0;

  if (Array.isArray(payload.laws)) {
    for (const l of payload.laws.slice(0, 60)) {
      if (!l.name) continue;
      await createLaw(uid, {
        id: l.id,
        name: l.name,
        shortCode: l.shortCode || '',
        category: l.category || 'other',
        description: l.description || '',
        order: l.order || 0,
      });
      restoredLaws++;
    }
  }

  if (Array.isArray(payload.studyItems)) {
    const clean = payload.studyItems.slice(0, 300).map((it) => ({
      pdfId: it.pdfId || '',
      pdfTitle: it.pdfTitle || 'ব্যাকআপ ইমপোর্ট',
      lawId: it.lawId || '',
      lawName: it.lawName || '',
      chapterTitle: it.chapterTitle || '',
      sectionNumber: it.sectionNumber || '',
      type: it.type || 'provision',
      title: it.title || 'আইনগত বিষয়',
      originalText: it.originalText || '',
      explanationBn: it.explanationBn || '',
      question: it.question || '',
      options: Array.isArray(it.options) ? it.options.slice(0, 4) : [],
      correctIndex: typeof it.correctIndex === 'number' ? it.correctIndex : -1,
      modelAnswer: it.modelAnswer || '',
      sourcePage: it.sourcePage || 0,
      sourceEndPage: it.sourceEndPage || it.sourcePage || 0,
      sourceQuote: it.sourceQuote || '',
      needsReview: Boolean(it.needsReview),
      uncertaintyNote: it.uncertaintyNote || '',
      isEditedByUser: Boolean(it.isEditedByUser),
      isBookmarked: Boolean(it.isBookmarked),
      isMastered: Boolean(it.isMastered),
      personalNote: it.personalNote || '',
    }));
    await saveStudyItemsBatch(uid, clean);
    restoredItems = clean.length;
  }

  if (Array.isArray(payload.notes)) {
    for (const n of payload.notes.slice(0, 100)) {
      if (!n.title && !n.content) continue;
      await saveNote(uid, {
        title: n.title || 'ব্যক্তিগত নোট',
        content: n.content || ' ',
        lawId: n.lawId || '',
        lawName: n.lawName || '',
        sectionRef: n.sectionRef || '',
        sourcePdfId: n.sourcePdfId || '',
        sourcePage: n.sourcePage || 0,
        isPinned: Boolean(n.isPinned),
      });
      restoredNotes++;
    }
  }

  return { restoredLaws, restoredItems, restoredNotes };
}
