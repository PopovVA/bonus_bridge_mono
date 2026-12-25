import { describe, expect, it } from 'vitest'
import { unlistedStoreSlugs } from '@/lib/referral-programs'
import { lastModifiedForPath, listPublicSitemapPaths } from './public-sitemap'

describe('public sitemap paths', () => {
  it('includes guides and listed stores and omits unlisted programs', async () => {
    const paths = await listPublicSitemapPaths()
    expect(paths).toContain('/')
    expect(paths).toContain('/cookies')
    expect(paths).toContain('/disclosures')
    expect(paths).toContain('/guides/chime-referral-requirements')
    expect(paths).toContain('/promos')
    expect(paths).toContain('/guides/rakuten-referral-bonus-how-it-works')
    expect(paths).toContain('/guides/rakuten-in-store-cash-back')
    expect(paths).toContain('/guides/user-interviews-referral-bonus')
    expect(paths).toContain('/guides/respondent-referral-program')
    expect(paths).toContain('/guides/does-zelle-count-as-direct-deposit-for-chime')
    expect(paths).toContain('/guides/are-referral-bonuses-taxable')
    expect(paths).toContain('/guides/stacking-cashback-portal-credit-card-rewards')
    expect(paths).not.toContain('/guides/topcashback-referral-requirements')
    expect(paths).toContain('/stores/user-interviews')
    expect(paths).toContain('/stores/respondent')
    expect(paths).toContain('/categories/side-income')
    expect(paths).toContain('/stores/lyft')
    for (const slug of unlistedStoreSlugs()) {
      expect(paths).not.toContain(`/stores/${slug}`)
    }
  })

  it('sets lastmod only when a guide, article, or store has a real date', () => {
    expect(lastModifiedForPath('/guides/rakuten-referral-bonus-how-it-works')).toBe('2026-11-13T18:00:00.000Z')
    expect(lastModifiedForPath('/guides/rakuten-in-store-cash-back')).toBe('2026-12-01T18:00:00.000Z')
    expect(lastModifiedForPath('/guides')).toBe('2026-12-25T18:00:00.000Z')
    expect(lastModifiedForPath('/guides/does-zelle-count-as-direct-deposit-for-chime')).toBe('2026-12-18T18:00:00.000Z')
    expect(lastModifiedForPath('/guides/are-referral-bonuses-taxable')).toBe('2026-12-22T18:00:00.000Z')
    expect(lastModifiedForPath('/guides/stacking-cashback-portal-credit-card-rewards')).toBe(
      '2026-12-25T18:00:00.000Z'
    )
    expect(lastModifiedForPath('/guides/user-interviews-referral-bonus')).toBe('2026-12-11T18:00:00.000Z')
    expect(lastModifiedForPath('/guides/respondent-referral-program')).toBe('2026-12-15T18:00:00.000Z')
    expect(lastModifiedForPath('/guides/missing')).toBeUndefined()
    expect(lastModifiedForPath('/articles/chime-1000-two-friends')).toBe('2026-11-05T18:00:00.000Z')
    expect(lastModifiedForPath('/articles')).toBe('2026-11-05T18:00:00.000Z')
    expect(lastModifiedForPath('/articles/missing')).toBeUndefined()
    expect(lastModifiedForPath('/stores/user-interviews')).toBe('2026-11-16T12:00:00.000Z')
    expect(lastModifiedForPath('/stores/respondent')).toBe('2026-11-24T12:00:00.000Z')
    expect(lastModifiedForPath('/stores/chime')).toBe('2026-11-09T12:00:00.000Z')
    expect(lastModifiedForPath('/stores/uber')).toBeUndefined()
    expect(lastModifiedForPath('/privacy-policy')).toBeUndefined()
    expect(lastModifiedForPath('/promos')).toBe('2026-12-24T12:00:00.000Z')
  })
})
