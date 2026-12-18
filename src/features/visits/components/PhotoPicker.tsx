import { useRef, type ChangeEvent } from 'react';
import { Camera, ImagePlus, Trash2 } from 'lucide-react';
import { Button } from '@/shared/ui/Button/Button';
import { cx } from '@/shared/lib/cx';
import styles from './PhotoPicker.module.css';

export interface PhotoPickerProps {
  photoDataUrl: string | null;
  isProcessing: boolean;
  error: string | null;
  onSelectFile: (file: File) => void;
  onRemove: () => void;
}

export function PhotoPicker({
  photoDataUrl,
  isProcessing,
  error,
  onSelectFile,
  onRemove,
}: PhotoPickerProps) {
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) {
      onSelectFile(file);
    }
    event.target.value = '';
  }

  return (
    <div className={styles.wrapper}>
      <input
        ref={cameraInputRef}
        className={styles.fileInput}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
        tabIndex={-1}
        aria-hidden="true"
      />
      <input
        ref={galleryInputRef}
        className={styles.fileInput}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        tabIndex={-1}
        aria-hidden="true"
      />

      {photoDataUrl ? (
        <div className={styles.preview}>
          <img
            src={photoDataUrl}
            alt="Vista previa de la evidencia seleccionada"
            className={styles.image}
          />

          <div className={styles.previewActions}>
            <Button
              variant="secondary"
              onClick={() => cameraInputRef.current?.click()}
              disabled={isProcessing}
              icon={<Camera size={17} />}
            >
              Tomar otra
            </Button>
            <Button
              variant="secondary"
              onClick={() => galleryInputRef.current?.click()}
              disabled={isProcessing}
              icon={<ImagePlus size={17} />}
            >
              Galería
            </Button>
            <Button
              variant="ghost"
              onClick={onRemove}
              disabled={isProcessing}
              icon={<Trash2 size={17} />}
            >
              Quitar
            </Button>
          </div>

          {isProcessing ? (
            <p className={styles.processing} role="status">
              Procesando imagen…
            </p>
          ) : null}
        </div>
      ) : (
        <div className={cx(styles.empty, error && styles.hasError)}>
          <span className={styles.icon} aria-hidden="true">
            <Camera size={24} />
          </span>
          <div className={styles.copy}>
            <p className={styles.title}>Agregá una foto de la exhibición</p>
            <p className={styles.help}>Podés tomarla en el momento o elegir una de tu galería.</p>
          </div>

          <div className={styles.emptyActions}>
            <Button
              onClick={() => cameraInputRef.current?.click()}
              loading={isProcessing}
              icon={<Camera size={18} />}
            >
              Tomar foto
            </Button>
            <Button
              variant="secondary"
              onClick={() => galleryInputRef.current?.click()}
              disabled={isProcessing}
              icon={<ImagePlus size={18} />}
            >
              Elegir de galería
            </Button>
          </div>

          {isProcessing ? (
            <p className={styles.processing} role="status">
              Procesando imagen…
            </p>
          ) : null}
        </div>
      )}

      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
