import type { StoredFile } from '../types';

const generateId = () => crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;

export async function fileToStoredFile(file: File): Promise<StoredFile> {
  const dataUrl = await convertToDataUrl(file);
  return {
    id: generateId(),
    name: file.name,
    size: file.size,
    type: file.type,
    dataUrl,
  };
}

export async function filesToStoredFiles(files: File[]): Promise<StoredFile[]> {
  return Promise.all(files.map((file) => fileToStoredFile(file)));
}

function convertToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

