import { ChangeEvent, DragEvent, useCallback, useRef, useState } from 'react';
import { UploadCloud, FileText, Image as ImageIcon } from 'lucide-react';
import type { StoredFile } from '../types';

interface FileUploadFieldProps {
  id: string;
  label: string;
  description: string;
  accept: string;
  multiple?: boolean;
  onFilesSelected: (files: File[]) => void;
  error?: string | null;
  files: StoredFile[];
}

export function FileUploadField({
  id,
  label,
  description,
  accept,
  multiple = false,
  onFilesSelected,
  error,
  files,
}: FileUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleSelect = useCallback(
    (targetFiles: FileList | null) => {
      if (!targetFiles) return;
      onFilesSelected(Array.from(targetFiles));
    },
    [onFilesSelected],
  );

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    handleSelect(event.target.files);
  };

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragging(false);
    handleSelect(event.dataTransfer.files);
  };

  return (
    <div className="space-y-3">
      <label htmlFor={id} className="block text-sm font-semibold text-[#1F398F]">
        {label}
      </label>
      <label
        htmlFor={id}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[#B5C8FF] bg-white/60 p-6 text-center transition hover:border-[#2056AE] hover:bg-white ${
          isDragging ? 'border-[#2056AE] bg-white' : ''
        }`}
      >
        <UploadCloud className="mb-3 h-10 w-10 text-[#2056AE]" />
        <p className="text-base font-semibold text-[#1F398F]">{description}</p>
        <p className="text-sm text-[#60759F]">Click to browse or drag & drop</p>
        <input
          id={id}
          ref={inputRef}
          type="file"
          className="hidden"
          accept={accept}
          multiple={multiple}
          onChange={handleChange}
        />
      </label>

      {error && <p className="text-sm font-medium text-red-500">{error}</p>}

      {files.length > 0 && (
        <ul className="space-y-2">
          {files.map((file) => (
            <li
              key={file.id}
              className="flex items-center justify-between rounded-xl border border-[#E4ECFF] bg-white px-4 py-3 text-sm text-[#1F398F]"
            >
              <div className="flex items-center gap-3">
                {file.type.startsWith('image/') ? (
                  <ImageIcon className="h-4 w-4 text-[#2056AE]" />
                ) : (
                  <FileText className="h-4 w-4 text-[#2056AE]" />
                )}
                <div>
                  <p className="font-semibold">{file.name}</p>
                  <p className="text-xs text-[#60759F]">{formatSize(file.size)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function formatSize(size: number) {
  if (size > 1024 * 1024) {
    return `${(size / (1024 * 1024)).toFixed(1)} MB`;
  }
  if (size > 1024) {
    return `${(size / 1024).toFixed(1)} KB`;
  }
  return `${size} B`;
}

