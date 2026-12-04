import { MOCK_SCANS } from '../data/mockScans';

/**
 * Validates and normalizes user-entered website URLs before starting a scan.
 * Returns { valid: true, normalizedUrl } or { valid: false, error }.
 */
export function validateAndNormalizeUrl(rawInput) {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter a website URL to audit.' };
  }

  // Reject explicit non-web protocols such as ftp://, file://, or javascript:
  const schemeMatch = trimmed.match(/^([a-zA-Z][a-zA-Z\d+\-.]*):/);
  if (schemeMatch && !['http', 'https'].includes(schemeMatch[1].toLowerCase())) {
    return {
      valid: false,
      error: 'Only http:// and https:// website URLs are supported.',
    };
  }

  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return {
        valid: false,
        error: 'Only http:// and https:// website URLs are supported.',
      };
    }

    // Require a dot in the hostname (e.g., example.com) so plain words fail validation
    if (!parsed.hostname || !parsed.hostname.includes('.') || parsed.hostname.endsWith('.')) {
      return {
        valid: false,
        error: 'Enter a valid domain name (for example, https://example.com).',
      };
    }

    return { valid: true, normalizedUrl: parsed.href };
  } catch {
    return {
      valid: false,
      error: 'That does not look like a valid URL. Try https://example.com.',
    };
  }
}

const ACTIVE_SCAN_STORAGE_KEY = 'seo_audit_active_scan';

/**
 * Resolves a normalized URL to a mock scan entry from MOCK_SCANS.
 * Falls back to the live benchmark scan for custom URLs during Phase 03 UI testing.
 */
export function startMockScan(normalizedUrl) {
  const cleanTarget = normalizedUrl.replace(/\/+$/, '').toLowerCase();

  const matchedEntry = Object.values(MOCK_SCANS).find(
    (scan) => scan.url.replace(/\/+$/, '').toLowerCase() === cleanTarget
  );

  let resolvedScan;
  if (matchedEntry) {
    resolvedScan = matchedEntry;
  } else {
    // For any other valid URL typed by the user, reuse the benchmark template with their URL/domain
    const fallback = MOCK_SCANS['https://www.thedetailingmafia.com/'];
    const parsed = new URL(normalizedUrl);
    resolvedScan = {
      ...fallback,
      scan_id: 'scan_custom_demo',
      url: normalizedUrl,
      domain: parsed.hostname.replace(/^www\./, ''),
    };
  }

  try {
    sessionStorage.setItem(ACTIVE_SCAN_STORAGE_KEY, JSON.stringify(resolvedScan));
  } catch {
    // Ignore storage errors in restricted browser contexts
  }

  return resolvedScan;
}

/**
 * Looks up a mock scan by its scan_id for /scanning/:scanId and /results/:scanId routes.
 */
export function getMockScanById(scanId) {
  try {
    const stored = sessionStorage.getItem(ACTIVE_SCAN_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed?.scan_id === scanId) {
        return parsed;
      }
    }
  } catch {
    // Ignore malformed sessionStorage data
  }

  return Object.values(MOCK_SCANS).find((scan) => scan.scan_id === scanId) || null;
}
