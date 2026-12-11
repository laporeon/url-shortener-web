export default {
  languageSwitcher: {
    label: 'Language'
  },
  header: {
    tagline: 'Shorten your URLs simply and quickly.'
  },
  form: {
    originalUrlLabel: 'Original URL',
    expirationDateLabel: 'Expiration Date (optional)',
    submitButton: 'Generate Short URL',
    submitting: 'Generating...',
    originalUrlPlaceholder: 'https://example.com/page'
  },
  modal: {
    shortUrlLabel: 'Short URL',
    copy: 'Copy',
    copied: 'Copied!',
    expiresAt: 'Expires at: {date}'
  },
  footer: {
    rights: 'Encurtei. All rights reserved.'
  },
  errors: {
    invalidUrl: 'Invalid URL format. Please provide a valid URL (e.g., https://example.com).',
    futureDateRequired: 'Expiration date must be a future date (tomorrow or later).',
    urlRequired: 'URL is required.',
    network: 'Could not reach the server. Check your connection and try again.',
    serverError: 'An unexpected server error occurred. Please try again shortly.',
    unexpected: 'Could not shorten the URL. Please try again.'
  }
}
