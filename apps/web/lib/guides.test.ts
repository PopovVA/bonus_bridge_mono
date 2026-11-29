import { describe, expect, it } from 'vitest'
import {
  assertGuideCatalog,
  definedGuides,
  formatGuideDate,
  getGuideBySlug,
  guideJsonLd,
  guideList,
  guidesForCategory,
  guidesForStore,
  type Guide
} from './guides'

function sample(overrides: Partial<Guide> = {}): Guide {
  const base = getGuideBySlug('rakuten-vs-topcashback')
  if (!base) throw new Error('missing base guide')
  return { ...base, ...overrides }
}

describe('guides', () => {
  it('publishes unique titles within the search-result limit', () => {
    expect(guideList).toHaveLength(10)
    const titles = guideList.map((guide) => guide.metaTitle)
    expect(new Set(titles).size).toBe(10)
    for (const guide of guideList) {
      expect(guide.metaTitle.length).toBeLessThanOrEqual(60)
      expect(guide.h1.length).toBeGreaterThan(0)
    }
    expect(getGuideBySlug('missing-guide')).toBeUndefined()
    expect(assertGuideCatalog(guideList)).toBeUndefined()
  })

  it('publishes the side income and bank bonus guides with internal links', () => {
    expect(guidesForCategory('side-income').map((guide) => guide.slug)).toEqual([
      'how-to-get-paid-for-research-studies',
      'user-interviews-vs-respondent'
    ])
    expect(guidesForStore('respondent').map((guide) => guide.slug)).toContain('user-interviews-vs-respondent')
    expect(guidesForStore('user-interviews').map((guide) => guide.slug)).toContain('how-to-get-paid-for-research-studies')
    expect(guidesForStore('chime').map((guide) => guide.slug)).toContain('bank-account-sign-up-bonus')
    for (const slug of ['how-to-get-paid-for-research-studies', 'user-interviews-vs-respondent', 'bank-account-sign-up-bonus']) {
      const guide = getGuideBySlug(slug)
      expect(guide).toBeDefined()
      const text = JSON.stringify(guide)
      expect(text).not.toMatch(/[\u2013\u2014]/)
      expect(text.toLowerCase()).not.toContain('public.com')
      expect(guide?.faqs.at(-1)?.question).toBe('How does BonusBridge get paid?')
    }
  })

  it('links categories and stores to the guides that match them', () => {
    expect(guidesForCategory('shopping').map((guide) => guide.slug)).toContain('rakuten-vs-topcashback')
    expect(guidesForCategory('finance').map((guide) => guide.slug)).toContain('chime-referral-requirements')
    expect(guidesForCategory('travel')).toEqual([])
    expect(guidesForStore('rakuten').map((guide) => guide.slug)).toContain('rakuten-referral-bonus-how-it-works')
    expect(guidesForStore('topcashback').map((guide) => guide.slug)).toContain('topcashback-referral-program')
    expect(guidesForStore('uber')).toEqual([])
    expect(definedGuides(['missing-guide', 'rakuten-vs-topcashback']).map((guide) => guide.slug)).toEqual([
      'rakuten-vs-topcashback'
    ])
  })

  it('formats dates and builds Article, FAQ, and breadcrumb JSON-LD', () => {
    expect(formatGuideDate('2026-11-05T18:00:00.000Z')).toBe('November 5, 2026')
    expect(formatGuideDate('not-a-date')).toBe('')
    const guide = getGuideBySlug('chime-referral-requirements')
    if (!guide) throw new Error('missing chime guide')
    const graph = guideJsonLd(guide)['@graph']
    expect(graph.map((node) => node['@type'])).toEqual(['BreadcrumbList', 'Article', 'FAQPage'])
    const article = graph[1] as { datePublished: string; dateModified: string }
    expect(article.datePublished).toBe(guide.publishedAt)
    expect(article.dateModified).toBe(guide.updatedAt)
    const withoutFaq = guideJsonLd({ ...guide, faqs: [] })
    expect(withoutFaq['@graph'].map((node) => node['@type'])).toEqual(['BreadcrumbList', 'Article'])
    expect(getGuideBySlug('rakuten-referral-bonus-how-it-works')?.description).toContain('$50')
    expect(getGuideBySlug('topcashback-referral-program')?.description).toContain('$10')
  })

  it('rejects an invalid guide catalog', () => {
    const guide = sample()
    expect(() => assertGuideCatalog([guide, { ...guide }])).toThrow(/Duplicate/)
    expect(() => assertGuideCatalog([sample({ metaTitle: 'x'.repeat(61) })])).toThrow(/Title too long/)
    expect(() => assertGuideCatalog([sample({ description: 'too short' })])).toThrow(/Description/)
    expect(() => assertGuideCatalog([sample({ description: 'd'.repeat(171) })])).toThrow(/Description/)
    expect(() => assertGuideCatalog([sample({ faqs: [guide.faqs[0]!] })])).toThrow(/Need FAQs/)
    expect(() => assertGuideCatalog([sample({ sections: [guide.sections[0]!] })])).toThrow(/Need sections/)
    expect(() =>
      assertGuideCatalog([
        sample({ table: { caption: 'c', columns: ['Only'], rows: [['cell']] } })
      ])
    ).toThrow(/Need columns/)
    expect(() =>
      assertGuideCatalog([
        sample({ table: { caption: 'c', columns: ['A', 'B'], rows: [['only-one']] } })
      ])
    ).toThrow(/Row shape/)
    expect(() => assertGuideCatalog([sample({ outbound: [] })])).toThrow(/Need outbound/)
  })
})
