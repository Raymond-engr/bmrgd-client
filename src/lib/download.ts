/**
 * Saves a file from the journal's server. If the server does not let the page
 * read the file, the browser opens it in a new tab instead.
 */
export async function downloadFile(url: string, name: string): Promise<void> {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Request failed with ${response.status}`);
    const blob = await response.blob();
    const extension = url.split(/[?#]/)[0].match(/\.[a-z0-9]{2,5}$/i)?.[0] ?? "";
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${name}${extension}`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  } catch {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}
