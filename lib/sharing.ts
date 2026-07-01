
export interface ShareOptions {
  title?: string;
  text?: string;
  url?: string;
}

export async function share(options: ShareOptions) {
  if (navigator.share) {
    try {
      await navigator.share(options);
      return true;
    } catch (err) {
      console.log('User cancelled share', err);
    }
  } else {
    // Fallback: copy link to clipboard
    try {
      const textToCopy = [options.text, options.url].filter(Boolean).join(' ');
      await navigator.clipboard.writeText(textToCopy || options.url || window.location.href);
      alert('Link copied to clipboard!');
      return true;
    } catch (err) {
      console.error('Failed to copy', err);
    }
  }
  return false;
}
