// Saving a text file to the device. A web page can always offer a download; inside a claude.ai
// artifact only the "downloads" capability can, and some viewers do not have it.

/**
 * @returns {Promise<((filename: string, text: string) => Promise<void>)|null>} null: files cannot
 *   be saved here, so offer Copy only. The function rejects when the person or the app says no.
 */
export async function fileSaver() {
  if (typeof window.claude?.use === 'function') {
    try {
      const downloads = await window.claude.use('downloads');
      return downloads
        ? async (filename, text) => {
            await downloads.save({ filename, data: text });
          }
        : null;
    } catch {
      return null;
    }
  }
  if (window.self !== window.top) return null; // framed by something that may drop downloads
  return async (filename, text) => {
    const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  };
}
