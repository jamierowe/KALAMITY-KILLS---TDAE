
import React, { useState } from 'react';
import { Share2, Check, Copy } from 'lucide-react';

export const ShareButton: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Copy failed', err);
    }
  };

  const handleShare = async () => {
    const currentUrl = window.location.href;
    
    // Ensure the URL is absolute and valid for sharing
    let shareUrl = currentUrl;
    try {
      shareUrl = new URL(currentUrl).href;
    } catch (e) {
      console.warn('Could not parse current URL, using as-is');
    }

    const shareData = {
      title: 'Kalamity Kills - These Days Are Evil',
      text: 'Listen to the latest single "These Days Are Evil" by Kalamity Kills.',
      url: shareUrl,
    };

    // Check if the browser supports the Web Share API and if the data is shareable
    const canShareNatively = 
      navigator.share && 
      (typeof navigator.canShare === 'undefined' || navigator.canShare(shareData));

    if (canShareNatively) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // If it fails with 'Invalid URL' or user cancellation, fallback to copy
        if ((err as Error).name !== 'AbortError') {
          console.warn('Native share failed, falling back to clipboard copy', err);
          await copyToClipboard(shareUrl);
        }
      }
    } else {
      // Fallback: Copy to clipboard
      await copyToClipboard(shareUrl);
    }
  };

  return (
    <button
      onClick={handleShare}
      className="flex items-center gap-2 px-6 py-3 mt-6 text-sm font-bold uppercase tracking-widest text-zinc-100 bg-zinc-800 hover:bg-zinc-700 rounded-full transition-colors border border-zinc-700"
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-green-400" />
          <span>Link Copied</span>
        </>
      ) : (
        <>
          <Share2 className="w-4 h-4" />
          <span>Share Page</span>
        </>
      )}
    </button>
  );
};
