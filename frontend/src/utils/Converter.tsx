export function fileToBase64(file: File) {
  if (!(file instanceof Blob)) {
    throw new Error("fileToBase64 expected a File/Blob");
  }

  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result.split(",")[1]); // base64 only
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
