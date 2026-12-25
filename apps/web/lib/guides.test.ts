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
    expect(guideList).toHaveLength(18)
    const titles = guideList.map((guide) => guide.metaTitle)
    expect(new Set(titles).size).toBe(18)
    for (const guide of guideList) {
      expect(guide.metaTitle.length).toBeLessThanOrEqual(60)
      expect(guide.h1.length).toBeGreaterThan(0)
    }
    expect(getGuideBySlug('missing-guide')).toBeUndefined()
    expect(assertGuideCatalog(guideList)).toBeUndefined()
  })

  it('publishes the side income and bank bonus guides with internal links', () => {
    expect(guidesForCategory('side-income').map((guide) => guide.slug)).toEqual([
      'user-interviews-referral-bonus',
      'respondent-referral-program',
      'how-to-get-paid-for-research-studies',
      'user-interviews-vs-respondent',
      'how-to-redeem-tremendous-gift-card',
      'are-referral-bonuses-taxable'
    ])
    expect(guidesForStore('respondent').map((guide) => guide.slug)).toContain('respondent-referral-program')
    expect(guidesForStore('respondent').map((guide) => guide.slug)).toContain('user-interviews-vs-respondent')
    expect(guidesForStore('user-interviews').map((guide) => guide.slug)).toContain('user-interviews-referral-bonus')
    expect(guidesForStore('user-interviews').map((guide) => guide.slug)).toContain('how-to-get-paid-for-research-studies')
    expect(guidesForStore('chime').map((guide) => guide.slug)).toContain('bank-account-sign-up-bonus')
    expect(guidesForStore('chime').map((guide) => guide.slug)).toContain('does-zelle-count-as-direct-deposit-for-chime')
    expect(guidesForCategory('finance').map((guide) => guide.slug)).toContain(
      'does-zelle-count-as-direct-deposit-for-chime'
    )
    expect(guidesForCategory('finance').map((guide) => guide.slug)).toContain('are-referral-bonuses-taxable')
    expect(guidesForCategory('shopping').map((guide) => guide.slug)).toContain('are-referral-bonuses-taxable')
    expect(guidesForCategory('shopping').map((guide) => guide.slug)).toContain(
      'stacking-cashback-portal-credit-card-rewards'
    )
    expect(guidesForCategory('finance').map((guide) => guide.slug)).toContain(
      'stacking-cashback-portal-credit-card-rewards'
    )
    expect(guidesForStore('rakuten').map((guide) => guide.slug)).toContain(
      'stacking-cashback-portal-credit-card-rewards'
    )
    expect(guidesForStore('topcashback').map((guide) => guide.slug)).toContain(
      'stacking-cashback-portal-credit-card-rewards'
    )
    expect(guidesForStore('honey').map((guide) => guide.slug)).toContain(
      'stacking-cashback-portal-credit-card-rewards'
    )
    expect(guidesForStore('chime').map((guide) => guide.slug)).toContain('are-referral-bonuses-taxable')
    expect(guidesForStore('rakuten').map((guide) => guide.slug)).toContain('are-referral-bonuses-taxable')
    expect(guidesForStore('user-interviews').map((guide) => guide.slug)).toContain('are-referral-bonuses-taxable')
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
    expect(guidesForStore('rakuten').map((guide) => guide.slug)).toContain('rakuten-in-store-cash-back')
    expect(guidesForCategory('shopping').map((guide) => guide.slug)).toContain('rakuten-in-store-cash-back')
    expect(guidesForCategory('electronics').map((guide) => guide.slug)).toContain('rakuten-in-store-cash-back')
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

  it('publishes the Rakuten in-store guide in range, dated, and linked both ways', () => {
    const guide = getGuideBySlug('rakuten-in-store-cash-back')
    if (!guide) throw new Error('missing in-store guide')
    const parts = [
      guide.h1,
      guide.description,
      ...guide.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...section.bullets]),
      guide.table.caption,
      ...guide.table.columns,
      ...guide.table.rows.flat(),
      ...guide.faqs.flatMap((faq) => [faq.question, faq.answer])
    ]
    const words = parts.join(' ').split(/\s+/).filter(Boolean)
    expect(words.length).toBeGreaterThanOrEqual(1200)
    expect(words.length).toBeLessThanOrEqual(1500)
    const text = JSON.stringify(guide)
    expect(text).toContain('Checked Dec 1, 2026')
    expect(text).not.toMatch(/[\u2013\u2014]/)
    expect(text).not.toContain('--')
    expect(guide.faqs.at(-1)?.question).toBe('How does BonusBridge get paid?')
    expect(guide.related.map((link) => link.href)).toEqual(
      expect.arrayContaining(['/stores/rakuten', '/categories/shopping', '/categories/electronics'])
    )
    for (const slug of [
      'rakuten-vs-topcashback',
      'rakuten-referral-bonus-how-it-works',
      'how-cashback-signup-bonuses-work',
      'best-cashback-portals-2026'
    ]) {
      expect(getGuideBySlug(slug)?.related.some((link) => link.href === '/guides/rakuten-in-store-cash-back')).toBe(
        true
      )
    }
  })

  it('publishes the User Interviews referral guide in range, dated, and linked both ways', () => {
    const guide = getGuideBySlug('user-interviews-referral-bonus')
    if (!guide) throw new Error('missing user interviews referral guide')
    const parts = [
      guide.h1,
      guide.description,
      ...guide.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...section.bullets]),
      guide.table.caption,
      ...guide.table.columns,
      ...guide.table.rows.flat(),
      ...guide.faqs.flatMap((faq) => [faq.question, faq.answer])
    ]
    const words = parts.join(' ').split(/\s+/).filter(Boolean)
    expect(words.length).toBeGreaterThanOrEqual(1200)
    expect(words.length).toBeLessThanOrEqual(1500)
    const text = JSON.stringify(guide)
    expect(text).toContain('Checked December 11, 2026')
    expect(text).toContain('$10')
    expect(text).toContain('$30')
    expect(text).not.toMatch(/[\u2013\u2014]/)
    expect(text).not.toContain('--')
    expect(text.toLowerCase()).not.toContain('public.com')
    expect(text).not.toContain('sofi')
    expect(text.toLowerCase()).not.toContain('coinbase')
    expect(guide.faqs.at(-1)?.question).toBe('How does BonusBridge get paid?')
    expect(guide.related.map((link) => link.href)).toEqual(
      expect.arrayContaining(['/stores/user-interviews', '/categories/side-income'])
    )
    expect(guide.description.length).toBeGreaterThanOrEqual(40)
    expect(guide.description.length).toBeLessThanOrEqual(170)
    expect(guide.metaTitle.length).toBeLessThanOrEqual(60)
    for (const slug of [
      'how-to-get-paid-for-research-studies',
      'user-interviews-vs-respondent',
      'how-to-redeem-tremendous-gift-card'
    ]) {
      const related = getGuideBySlug(slug)
      const linked = JSON.stringify(related).includes('/guides/user-interviews-referral-bonus')
      expect(linked).toBe(true)
    }
  })

  it('publishes the Respondent referral guide in range, dated, and linked both ways', () => {
    const guide = getGuideBySlug('respondent-referral-program')
    if (!guide) throw new Error('missing respondent referral guide')
    const parts = [
      guide.h1,
      guide.description,
      ...guide.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...section.bullets]),
      guide.table.caption,
      ...guide.table.columns,
      ...guide.table.rows.flat(),
      ...guide.faqs.flatMap((faq) => [faq.question, faq.answer])
    ]
    const words = parts.join(' ').split(/\s+/).filter(Boolean)
    expect(words.length).toBeGreaterThanOrEqual(1200)
    expect(words.length).toBeLessThanOrEqual(1500)
    const text = JSON.stringify(guide)
    expect(text).toContain('Checked December 15, 2026')
    expect(text).toContain('$20')
    expect(text).toContain('$50')
    expect(text).toContain('$75')
    expect(text).not.toMatch(/[\u2013\u2014]/)
    expect(text).not.toContain('--')
    expect(text.toLowerCase()).not.toContain('public.com')
    expect(text.toLowerCase()).not.toContain('sofi')
    expect(text.toLowerCase()).not.toContain('coinbase')
    expect(text.toLowerCase()).not.toContain('lyft')
    expect(guide.faqs.at(-1)?.question).toBe('How does BonusBridge get paid?')
    expect(guide.faqs.at(-1)?.answer.toLowerCase()).toContain('referral')
    expect(guide.related.map((link) => link.href)).toEqual(
      expect.arrayContaining(['/stores/respondent', '/categories/side-income'])
    )
    expect(guide.description.length).toBeGreaterThanOrEqual(40)
    expect(guide.description.length).toBeLessThanOrEqual(170)
    expect(guide.metaTitle.length).toBeLessThanOrEqual(60)
    const outboundHosts = guide.outbound.map((link) => new URL(link.href).hostname)
    expect(outboundHosts).toEqual(['app.respondent.io'])
    for (const section of guide.sections) {
      for (const link of section.links) {
        if (link.href.startsWith('/')) continue
        const host = new URL(link.href).hostname
        expect(host === 'help.respondent.io' || host === 'www.respondent.io').toBe(true)
      }
    }
    for (const slug of [
      'how-to-get-paid-for-research-studies',
      'user-interviews-vs-respondent',
      'user-interviews-referral-bonus',
      'how-to-redeem-tremendous-gift-card'
    ]) {
      const related = getGuideBySlug(slug)
      expect(JSON.stringify(related)).toContain('/guides/respondent-referral-program')
    }
  })

  it('publishes the Chime Zelle direct deposit guide in range, dated, and linked both ways', () => {
    const guide = getGuideBySlug('does-zelle-count-as-direct-deposit-for-chime')
    if (!guide) throw new Error('missing chime zelle guide')
    const parts = [
      guide.h1,
      guide.description,
      ...guide.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...section.bullets]),
      guide.table.caption,
      ...guide.table.columns,
      ...guide.table.rows.flat(),
      ...guide.faqs.flatMap((faq) => [faq.question, faq.answer])
    ]
    const words = parts.join(' ').split(/\s+/).filter(Boolean)
    expect(words.length).toBeGreaterThanOrEqual(1200)
    expect(words.length).toBeLessThanOrEqual(1500)
    expect(guide.publishedAt).toBe('2026-12-18T18:00:00.000Z')
    expect(guide.updatedAt).toBe('2026-12-18T18:00:00.000Z')
    const text = JSON.stringify(guide)
    expect(text).toContain('Checked December 18, 2026')
    expect(text).toContain('$200')
    expect(text).toContain('$100')
    expect(text).toContain('10 successful referrals')
    expect(text).not.toMatch(/[\u2013\u2014]/)
    expect(text).not.toContain('--')
    expect(text.toLowerCase()).not.toContain('public.com')
    expect(text.toLowerCase()).not.toContain('sofi')
    expect(text.toLowerCase()).not.toContain('coinbase')
    expect(text.toLowerCase()).not.toContain('gemini')
    expect(text.toLowerCase()).not.toContain('uphold')
    expect(text.toLowerCase()).not.toMatch(/\briver\b/)
    expect(guide.faqs.at(-1)?.question).toBe('How does BonusBridge get paid?')
    expect(guide.faqs.at(-1)?.answer.toLowerCase()).toContain('referral')
    expect(guide.related.map((link) => link.href)).toEqual(
      expect.arrayContaining([
        '/stores/chime',
        '/categories/finance',
        '/guides/chime-referral-requirements',
        '/guides/bank-account-sign-up-bonus'
      ])
    )
    expect(guide.description.length).toBeGreaterThanOrEqual(40)
    expect(guide.description.length).toBeLessThanOrEqual(170)
    expect(guide.metaTitle.length).toBeLessThanOrEqual(60)
    const outboundHosts = guide.outbound.map((link) => new URL(link.href).hostname)
    expect(outboundHosts).toEqual(['www.chime.com'])
    for (const section of guide.sections) {
      for (const link of section.links) {
        if (link.href.startsWith('/')) continue
        const host = new URL(link.href).hostname
        expect(host === 'help.chime.com' || host === 'www.chime.com').toBe(true)
      }
    }
    for (const slug of ['chime-referral-requirements', 'bank-account-sign-up-bonus']) {
      expect(JSON.stringify(getGuideBySlug(slug))).toContain('/guides/does-zelle-count-as-direct-deposit-for-chime')
    }
  })

  it('publishes the taxable referral bonus guide in range, dated, and linked both ways', () => {
    const guide = getGuideBySlug('are-referral-bonuses-taxable')
    if (!guide) throw new Error('missing taxable referral guide')
    const parts = [
      guide.h1,
      guide.description,
      ...guide.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...section.bullets]),
      guide.table.caption,
      ...guide.table.columns,
      ...guide.table.rows.flat(),
      ...guide.faqs.flatMap((faq) => [faq.question, faq.answer])
    ]
    const words = parts.join(' ').split(/\s+/).filter(Boolean)
    expect(words.length).toBeGreaterThanOrEqual(1200)
    expect(words.length).toBeLessThanOrEqual(1500)
    expect(guide.publishedAt).toBe('2026-12-22T18:00:00.000Z')
    expect(guide.updatedAt).toBe('2026-12-22T18:00:00.000Z')
    const text = JSON.stringify(guide)
    expect(text).toContain('Checked December 22, 2026')
    expect(text).toContain('$2,000')
    expect(text).toContain('$600')
    expect(text).toContain('$10')
    expect(text).toContain('$20,000')
    expect(text).toContain('Publication 525')
    expect(text).toContain('not tax or legal advice')
    expect(text).not.toMatch(/[\u2013\u2014]/)
    expect(text).not.toContain('--')
    expect(text.toLowerCase()).not.toContain('public.com')
    expect(text.toLowerCase()).not.toContain('sofi')
    expect(text.toLowerCase()).not.toContain('lyft')
    expect(text.toLowerCase()).not.toContain('coinbase')
    expect(text.toLowerCase()).not.toContain('gemini')
    expect(text.toLowerCase()).not.toContain('uphold')
    expect(text.toLowerCase()).not.toMatch(/\briver\b/)
    expect(guide.faqs.at(-1)?.question).toBe('How does BonusBridge get paid?')
    expect(guide.faqs.at(-1)?.answer.toLowerCase()).toContain('referral')
    expect(guide.related.map((link) => link.href)).toEqual(
      expect.arrayContaining([
        '/stores/chime',
        '/stores/rakuten',
        '/stores/user-interviews',
        '/categories/finance',
        '/categories/shopping',
        '/categories/side-income',
        '/guides/bank-account-sign-up-bonus',
        '/guides/chime-referral-requirements',
        '/guides/how-cashback-signup-bonuses-work',
        '/guides/user-interviews-referral-bonus'
      ])
    )
    expect(guide.description.length).toBeGreaterThanOrEqual(40)
    expect(guide.description.length).toBeLessThanOrEqual(170)
    expect(guide.description).toContain('Checked December 22, 2026.')
    expect(guide.metaTitle.length).toBeLessThanOrEqual(60)
    expect(guide.metaTitle.endsWith(' | BonusBridge')).toBe(true)
    const outboundHosts = guide.outbound.map((link) => new URL(link.href).hostname)
    expect(outboundHosts).toEqual(['www.chime.com', 'www.rakuten.com', 'www.userinterviews.com'])
    for (const section of guide.sections) {
      for (const link of section.links) {
        if (link.href.startsWith('/')) continue
        const host = new URL(link.href).hostname
        expect(
          host === 'www.irs.gov' || host === 'help.chime.com' || host === 'support.userinterviews.com'
        ).toBe(true)
      }
    }
    for (const slug of [
      'bank-account-sign-up-bonus',
      'chime-referral-requirements',
      'how-cashback-signup-bonuses-work',
      'user-interviews-referral-bonus'
    ]) {
      expect(JSON.stringify(getGuideBySlug(slug))).toContain('/guides/are-referral-bonuses-taxable')
    }
  })

  it('publishes the stacking cashback portal guide in range, dated, and linked both ways', () => {
    const guide = getGuideBySlug('stacking-cashback-portal-credit-card-rewards')
    if (!guide) throw new Error('missing stacking cashback guide')
    const parts = [
      guide.h1,
      guide.description,
      ...guide.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...section.bullets]),
      guide.table.caption,
      ...guide.table.columns,
      ...guide.table.rows.flat(),
      ...guide.faqs.flatMap((faq) => [faq.question, faq.answer])
    ]
    const words = parts.join(' ').split(/\s+/).filter(Boolean)
    expect(words.length).toBeGreaterThanOrEqual(1200)
    expect(words.length).toBeLessThanOrEqual(1500)
    expect(guide.publishedAt).toBe('2026-12-25T18:00:00.000Z')
    expect(guide.updatedAt).toBe('2026-12-25T18:00:00.000Z')
    const text = JSON.stringify(guide)
    expect(text).toContain('Checked December 25, 2026')
    expect(text).toContain('10X points')
    expect(text).toContain('500 confirmed')
    expect(text).toContain('Hilton Honors')
    expect(text).toContain('last-click')
    expect(text).not.toMatch(/[\u2013\u2014]/)
    expect(text).not.toContain('--')
    expect(text.toLowerCase()).not.toContain('public.com')
    expect(text.toLowerCase()).not.toContain('sofi')
    expect(text.toLowerCase()).not.toContain('lyft')
    expect(text.toLowerCase()).not.toContain('coinbase')
    expect(text.toLowerCase()).not.toContain('gemini')
    expect(text.toLowerCase()).not.toContain('uphold')
    expect(text.toLowerCase()).not.toMatch(/\briver\b/)
    expect(guide.faqs.at(-1)?.question).toBe('How does BonusBridge get paid?')
    expect(guide.faqs.at(-1)?.answer.toLowerCase()).toContain('referral')
    expect(guide.related.map((link) => link.href)).toEqual(
      expect.arrayContaining([
        '/stores/rakuten',
        '/stores/topcashback',
        '/stores/honey',
        '/categories/finance',
        '/categories/shopping',
        '/guides/rakuten-vs-topcashback',
        '/guides/best-cashback-portals-2026',
        '/guides/how-cashback-signup-bonuses-work',
        '/guides/rakuten-in-store-cash-back',
        '/guides/topcashback-missing-cashback-claim',
        '/guides/paypal-honey-referral-points',
        '/guides/are-referral-bonuses-taxable'
      ])
    )
    expect(guide.description.length).toBeGreaterThanOrEqual(40)
    expect(guide.description.length).toBeLessThanOrEqual(170)
    expect(guide.description).toContain('Checked December 25, 2026.')
    expect(guide.metaTitle.length).toBeLessThanOrEqual(60)
    expect(guide.metaTitle.endsWith(' | BonusBridge')).toBe(true)
    const outboundHosts = guide.outbound.map((link) => new URL(link.href).hostname)
    expect(outboundHosts).toEqual(['www.rakuten.com', 'www.topcashback.com', 'www.joinhoney.com'])
    for (const section of guide.sections) {
      for (const link of section.links) {
        if (link.href.startsWith('/')) continue
        const host = new URL(link.href).hostname
        expect(
          host === 'www.rakuten.com' || host === 'www.topcashback.com' || host === 'www.americanexpress.com'
        ).toBe(true)
      }
    }
    for (const slug of [
      'rakuten-vs-topcashback',
      'best-cashback-portals-2026',
      'how-cashback-signup-bonuses-work',
      'rakuten-in-store-cash-back',
      'topcashback-missing-cashback-claim',
      'paypal-honey-referral-points',
      'are-referral-bonuses-taxable'
    ]) {
      expect(JSON.stringify(getGuideBySlug(slug))).toContain('/guides/stacking-cashback-portal-credit-card-rewards')
    }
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
