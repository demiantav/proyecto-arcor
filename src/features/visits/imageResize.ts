function loadImage(source: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('No se pudo leer la imagen.'));
    image.src = source;
  });
}

export async function compressImageFile(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('El archivo tiene que ser una imagen JPG, PNG o WebP.');
  }

  if (file.size > 20 * 1024 * 1024) {
    throw new Error('La imagen es demasiado grande. Probá con una foto de menos de 20 MB.');
  }

  const objectUrl = URL.createObjectURL(file);

  try {
    const image = await loadImage(objectUrl);
    const maxSide = 720;
    const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
    const width = Math.max(1, Math.round(image.naturalWidth * scale));
    const height = Math.max(1, Math.round(image.naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('El navegador no pudo procesar la imagen.');
    }

    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);
    return canvas.toDataURL('image/jpeg', 0.7);
  } catch (error) {
    if (error instanceof Error && error.message.startsWith('El navegador')) {
      throw error;
    }
    throw new Error('No pudimos leer la imagen. Probá con un archivo JPG, PNG o WebP.', {
      cause: error,
    });
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
