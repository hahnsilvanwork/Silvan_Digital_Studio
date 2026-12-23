
import { describe, expect, it } from 'vitest';
import { getReviewSet } from '../../src/lib/contact-inquiry';
import { buildContactMessage } from '../../src/lib/contact-message';

describe('review set handoff', () => {
  it('only accepts one known set for the reviews service', () => {
    expect(getReviewSet(new URLSearchParams('service=reviews&set=set-plus'))).toBe('set-plus');
    for (const query of ['set=set-plus', 'service=websites&set=set-plus', 'service=reviews&set=unknown', 'service=reviews&set=set-logo&set=set-plus']) {
      expect(getReviewSet(new URLSearchParams(query))).toBeNull();
    }
  });

  it('localizes the selection, keeps the brief, and ignores sets for other services', () => {
    expect(buildContactMessage('de', 'reviews', undefined, '', 'set-logo')).toContain('Set mit Logo (CHF 149');
    expect(buildContactMessage('en', 'reviews', undefined, 'My brief', 'set-plus')).toMatch(/Selected set: Set Plus \([^\n]+\)\.[\s\S]+My brief/);
    expect(buildContactMessage('en', 'websites', 'standard', '', 'set-plus')).not.toContain('Set Plus');
  });
});

