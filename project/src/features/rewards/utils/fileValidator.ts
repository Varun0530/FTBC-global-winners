const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export function validatePdf(file: File): string | null {
  if (file.type !== 'application/pdf') {
    return 'File must be a PDF';
  }
  if (file.size > MAX_FILE_SIZE) {
    return 'File size must be less than 10MB';
  }
  return null;
}

const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/jpg'];

export function validateImages(files: File[]): string | null {
  if (files.length < 3 || files.length > 10) {
    return 'Please select between 3 and 10 images';
  }

  for (const file of files) {
    if (!IMAGE_TYPES.includes(file.type)) {
      return 'All files must be images (JPG or PNG)';
    }

    if (file.size > MAX_FILE_SIZE) {
      return 'File size must be less than 10MB';
    }
  }

  return null;
}

