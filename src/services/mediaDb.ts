/**
 * IndexedDB client-side media store for Demo CMS uploaded images and local videos.
 * Stores binary Blob objects outside localStorage so large uploads never cause
 * localStorage QuotaExceededError.
 *
 * Designed as an isolated storage service so a future backend (e.g., S3 / Cloud Storage)
 * can replace these methods without touching UI components.
 */

const DB_NAME = 'cbb-cms-media-db';
const DB_VERSION = 1;
const STORE_NAME = 'media';

export const IDB_URI_PREFIX = 'idb://';
export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB per image
export const MAX_VIDEO_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB per demo video
export const MAX_BULK_IMAGE_COUNT = 20;

export const ALLOWED_IMAGE_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]);

export const ALLOWED_VIDEO_TYPES = new Set([
  'video/mp4',
  'video/webm',
  'video/quicktime',
  'video/ogg',
]);

export interface StoredMediaRecord {
  id: string;
  blob: Blob;
  name: string;
  mimeType: string;
  size: number;
  createdAt: string;
}

export function isIdbUri(src?: string | null): src is string {
  return typeof src === 'string' && src.startsWith(IDB_URI_PREFIX);
}

export function extractIdbId(uri: string): string {
  return uri.slice(IDB_URI_PREFIX.length);
}

export function makeIdbUri(id: string): string {
  return `${IDB_URI_PREFIX}${id}`;
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    return `"${file.name}" is not a supported image format. Use JPEG, PNG, WebP, or GIF.`;
  }
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return `"${file.name}" (${formatBytes(file.size)}) exceeds the ${formatBytes(MAX_IMAGE_SIZE_BYTES)} per-image limit.`;
  }
  return null;
}

export function validateVideoFile(file: File): string | null {
  if (!ALLOWED_VIDEO_TYPES.has(file.type)) {
    return `"${file.name}" is not a supported video format. Use MP4, WebM, MOV, or OGG.`;
  }
  if (file.size > MAX_VIDEO_SIZE_BYTES) {
    return `"${file.name}" (${formatBytes(file.size)}) exceeds the ${formatBytes(MAX_VIDEO_SIZE_BYTES)} browser demo limit. For larger videos, upload to YouTube or Instagram and paste the link.`;
  }
  return null;
}

function generateMediaId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `media-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

let dbPromise: Promise<IDBDatabase> | null = null;

function openMediaDb(): Promise<IDBDatabase> {
  if (typeof indexedDB === 'undefined') {
    return Promise.reject(new Error('IndexedDB is unavailable in this browser.'));
  }
  if (dbPromise) return dbPromise;

  dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {
      dbPromise = null;
      reject(request.error ?? new Error('Failed to open local media storage.'));
    };
  });

  return dbPromise;
}

export async function putMediaBlob(
  blob: Blob,
  meta: { id?: string; name: string; mimeType?: string }
): Promise<StoredMediaRecord> {
  const db = await openMediaDb();
  const id = meta.id || generateMediaId();
  const record: StoredMediaRecord = {
    id,
    blob,
    name: meta.name,
    mimeType: meta.mimeType || blob.type || 'application/octet-stream',
    size: blob.size,
    createdAt: new Date().toISOString(),
  };

  return new Promise<StoredMediaRecord>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(record);
    tx.oncomplete = () => resolve(record);
    tx.onerror = () => reject(tx.error ?? new Error('Failed to save media in browser storage.'));
    tx.onabort = () => reject(tx.error ?? new Error('Browser media storage transaction aborted (storage may be full).'));
  });
}

export async function getMediaRecord(id: string): Promise<StoredMediaRecord | null> {
  try {
    const db = await openMediaDb();
    return await new Promise<StoredMediaRecord | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(id);
      req.onsuccess = () => resolve((req.result as StoredMediaRecord | undefined) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

export async function getAllMediaRecords(): Promise<StoredMediaRecord[]> {
  try {
    const db = await openMediaDb();
    return await new Promise<StoredMediaRecord[]>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => resolve((req.result as StoredMediaRecord[]) ?? []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function deleteMediaRecord(id: string): Promise<void> {
  try {
    const db = await openMediaDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Best-effort cleanup
  }
}

export async function clearAllMediaRecords(): Promise<void> {
  try {
    const db = await openMediaDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Best-effort cleanup
  }
}

export async function getMediaStorageSummary(): Promise<{
  itemCount: number;
  totalBytes: number;
}> {
  const records = await getAllMediaRecords();
  return {
    itemCount: records.length,
    totalBytes: records.reduce((sum, r) => sum + (r.size || 0), 0),
  };
}

export function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error ?? new Error('Failed to read file data.'));
    reader.readAsDataURL(blob);
  });
}

export function dataUrlToBlob(dataUrl: string): Blob {
  const [header, base64] = dataUrl.split(',');
  const mimeMatch = header?.match(/data:([^;]+);base64/);
  const mimeType = mimeMatch?.[1] || 'application/octet-stream';
  const binary = atob(base64 || '');
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}
