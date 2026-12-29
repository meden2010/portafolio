export function isMacPlatform(): boolean {
  if (typeof navigator === 'undefined') return true;
  const uaDataPlatform = (
    navigator as Navigator & { userAgentData?: { platform?: string } }
  ).userAgentData?.platform;
  const platform = uaDataPlatform ?? navigator.platform ?? navigator.userAgent ?? '';
  return /mac|iphone|ipad|ipod/i.test(platform);
}

export function getQuickOpenShortcut(): string {
  return isMacPlatform() ? '⌘K' : 'Ctrl+K';
}
