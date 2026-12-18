import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { Alert } from '@/shared/ui/Alert/Alert';
import { Button, ButtonLink } from '@/shared/ui/Button/Button';
import { TextAreaField } from '@/shared/ui/TextField/TextAreaField';
import { TextField } from '@/shared/ui/TextField/TextField';
import { compressImageFile } from '../imageResize';
import type {
  EvidenceDraft,
  SaveEvidenceResult,
  ValidatedEvidence,
} from '../evidence.types';
import { PhotoPicker } from './PhotoPicker';
import styles from './EvidenceForm.module.css';

export interface EvidenceFormProps {
  initialValues?: EvidenceDraft;
  submitLabel?: string;
  cancelTo: string;
  onSubmit: (values: ValidatedEvidence) => SaveEvidenceResult;
}

export function EvidenceForm({
  initialValues,
  submitLabel = 'Enviar evidencia',
  cancelTo,
  onSubmit,
}: EvidenceFormProps) {
  const [detail, setDetail] = useState(initialValues?.detail ?? '');
  const [note, setNote] = useState(initialValues?.note ?? '');
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(
    initialValues?.photoDataUrl ?? null,
  );
  const [detailError, setDetailError] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isProcessingPhoto, setIsProcessingPhoto] = useState(false);

  async function handleSelectFile(file: File) {
    setPhotoError(null);
    setFormError(null);
    setIsProcessingPhoto(true);

    try {
      const compressed = await compressImageFile(file);
      setPhotoDataUrl(compressed);
    } catch (error) {
      setPhotoError(
        error instanceof Error ? error.message : 'No pudimos procesar la imagen seleccionada.',
      );
    } finally {
      setIsProcessingPhoto(false);
    }
  }

  function handleRemovePhoto() {
    setPhotoDataUrl(null);
    setPhotoError(null);
    setFormError(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextDetailError =
      detail.trim().length < 3
        ? 'Contá en pocas palabras qué se ve en la exhibición.'
        : null;
    const nextPhotoError = photoDataUrl ? null : 'Agregá una foto para enviar la evidencia.';

    setDetailError(nextDetailError);
    setPhotoError(nextPhotoError);
    setFormError(null);

    if (nextDetailError || nextPhotoError || !photoDataUrl) {
      return;
    }

    const result = onSubmit({
      detail: detail.trim(),
      note: note.trim(),
      photoDataUrl,
    });

    if (!result.ok) {
      setFormError(result.message ?? 'No pudimos guardar la evidencia. Intentá nuevamente.');
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {formError ? <Alert tone="error">{formError}</Alert> : null}

      <TextField
        id="evidencia-detalle"
        label="Detalle"
        value={detail}
        onChange={(value) => {
          setDetail(value);
          setDetailError(null);
          setFormError(null);
        }}
        placeholder="Ej.: Exhibición completa en el mostrador"
        helpText="Describí brevemente qué se ve en la exhibición."
        error={detailError}
        required
        disabled={isProcessingPhoto}
      />

      <TextAreaField
        id="evidencia-observacion"
        label="Observación (opcional)"
        value={note}
        onChange={(value) => {
          setNote(value);
          setFormError(null);
        }}
        placeholder="Ej.: Productos visibles y precios actualizados."
        rows={3}
        disabled={isProcessingPhoto}
      />

      <PhotoPicker
        photoDataUrl={photoDataUrl}
        isProcessing={isProcessingPhoto}
        error={photoError}
        onSelectFile={handleSelectFile}
        onRemove={handleRemovePhoto}
      />

      <Button
        type="submit"
        fullWidth
        disabled={isProcessingPhoto}
        icon={<Send size={18} />}
      >
        {submitLabel}
      </Button>

      <ButtonLink to={cancelTo} variant="secondary" fullWidth>
        Omitir por ahora
      </ButtonLink>
    </form>
  );
}
