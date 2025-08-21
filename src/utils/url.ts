// src/utils/url.ts
export function createPageUrl(path: string, params?: Record<string, string | number>): string {
  // Handle base URL (for both client and server side)
  const baseUrl = typeof window !== 'undefined' 
    ? window.location.origin 
    : process.env.NEXT_PUBLIC_APP_URL || '';

  // Create URL object
  const url = new URL(path, baseUrl);
  
  // Add query parameters if provided
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.set(key, String(value));
      }
    });
  }
  
  return url.toString();
}

// Optional: Additional URL utilities you might find useful
export function getQueryParam(url: string, param: string): string | null {
  const urlObj = new URL(url);
  return urlObj.searchParams.get(param);
}

export function updateQueryParam(url: string, param: string, value: string): string {
  const urlObj = new URL(url);
  urlObj.searchParams.set(param, value);
  return urlObj.toString();
}