/**
 * Are referral bonuses taxable? Facts are taken from the official IRS,
 * Chime, and User Interviews pages linked in each section, read on
 * December 22, 2026. This page is general information, not tax advice.
 */
import type { Guide } from '@/lib/guides'
import { requirePublicReferralUrl } from '@/lib/referral-programs'
import { FTC_AFFILIATE_DISCLOSURE } from '@/lib/site-disclaimers'

const CHECKED = '2026-12-22T18:00:00.000Z'

const IRS_1099_MEC = 'https://www.irs.gov/instructions/i1099mec'
const IRS_1099_INT = 'https://www.irs.gov/instructions/i1099int'
const IRS_1099_K = 'https://www.irs.gov/newsroom/form-1099-k-faqs-general-information'
const CHIME_1099 = 'https://help.chime.com/whats-a-1099-form-68e74bc0'
const UI_TAX_HELP =
  'https://support.userinterviews.com/hc/en-us/articles/51531725981843-Are-study-incentives-taxable-income'

export const taxableReferralBonusesGuide: Guide = {
  slug: 'are-referral-bonuses-taxable',
  metaTitle: 'Are Referral Bonuses Taxable? | BonusBridge',
  h1: 'Are referral bonuses taxable?',
  description:
    'Most US referral bonuses are taxable income. Shopping cash back is generally a rebate. Forms, gift cards, and the no 1099 rule. Checked December 22, 2026.',
  publishedAt: CHECKED,
  updatedAt: CHECKED,
  sections: [
    {
      id: 'short-answer',
      heading: 'The short answer',
      paragraphs: [
        'Checked December 22, 2026, most referral bonuses in the United States are generally taxable income. That includes cash, a direct deposit, or a gift card earned for referring a friend, and a bonus for opening an account without a merchandise purchase.',
        'Standard shopping cash back is different. A percentage rebate on your own personal purchase, through a shopping portal or a credit card, is generally a purchase price adjustment. IRS Publication 525 is the source. That rebate is generally not taxable income, unless it is tied to a deducted business expense.',
        'A missing form does not change either rule. This page is general information, not tax or legal advice.'
      ],
      bullets: [
        'Referral or account opening bonuses are generally taxable income.',
        'Personal purchase cash back is generally a purchase price adjustment.',
        'No 1099 does not make taxable income tax free.'
      ],
      links: [
        { href: IRS_1099_MEC, label: 'IRS instructions for Forms 1099-MISC and 1099-NEC' },
        { href: '/categories/finance', label: 'Finance and bank bonuses' },
        { href: '/categories/shopping', label: 'Shopping and cash back programs' },
        { href: '/guides/how-cashback-signup-bonuses-work', label: 'How cashback sign-up bonuses work' }
      ]
    },
    {
      id: 'referral-versus-cash-back',
      heading: 'A referral bonus is not shopping cash back',
      paragraphs: [
        'Ask why the money arrived. A referral bonus pays because someone used your invite, or because you opened an account, without buying merchandise. Cash, direct deposit, and gift cards in that setting are generally taxable income.',
        'Shopping cash back pays a share of a purchase you made for yourself. Publication 525 treats that rebate as a purchase price adjustment, not taxable income, unless it is tied to a deducted business expense. A signup bonus with no merchandise purchase follows the referral rule, not the rebate rule.',
        'Keep a record of the payer, the date, and why you were paid. Checked December 22, 2026.'
      ],
      bullets: [
        'Invite or account opening, with no merchandise purchase: generally taxable income.',
        'Rebate on your own personal purchase: generally not taxable income.',
        'Deducted business expense: the Publication 525 exception.'
      ],
      links: [
        { href: '/guides/how-cashback-signup-bonuses-work', label: 'Signup bonuses versus portal cash back' },
        { href: '/stores/rakuten', label: 'Rakuten on BonusBridge' },
        { href: '/categories/shopping', label: 'Shopping category' },
        { href: '/guides/bank-account-sign-up-bonus', label: 'Bank account sign-up bonus checklist' }
      ]
    },
    {
      id: 'no-form-still-report',
      heading: 'No 1099 does not mean tax free',
      paragraphs: [
        'Payers send a form when the yearly total from that payer crosses a reporting line. You must still report taxable referral bonuses on the federal return even when earnings from a single payer fall under that line. Checked December 22, 2026.',
        'IRS instructions for Forms 1099-MISC and 1099-NEC, revised December 2026, cover tax years beginning after 2025. For 2026, with forms issued in early 2027, P.L. 119-21 raised Form 1099-MISC Box 3 and Form 1099-NEC from $600 to $2,000. That figure may be adjusted for inflation starting in calendar year 2027.',
        'Forms are furnished by January 31. If no form arrives, add the taxable bonuses yourself.'
      ],
      bullets: [
        '2026 federal 1099-MISC Box 3 and 1099-NEC line: $2,000, up from $600.',
        'The $2,000 line may change with inflation starting in calendar year 2027.',
        'Report taxable bonuses even under one payer threshold.'
      ],
      links: [
        { href: IRS_1099_MEC, label: 'IRS Instructions for Forms 1099-MISC and 1099-NEC' },
        { href: '/guides/chime-referral-requirements', label: 'Chime referral requirements' },
        { href: '/categories/side-income', label: 'Side income programs' }
      ]
    },
    {
      id: 'misc-nec-and-platforms',
      heading: '1099-MISC, 1099-NEC, and pages that still say $600',
      paragraphs: [
        'Box 3 of Form 1099-MISC covers other income, including prizes and awards. Form 1099-NEC covers nonemployee compensation. After 2025, the December 2026 IRS instructions use $2,000 for both. Some platform pages still use $600, or still collect a W-9 at $600.',
        'Checked December 22, 2026, Chime lists referrer bonuses, sweepstakes, and prizes under Form 1099-MISC at $600 or more. That help page still uses the prior figure. The IRS 12/2026 instructions raised the federal 1099-MISC line to $2,000 for tax years after 2025.',
        'User Interviews, updated September 8, 2026 and checked December 22, 2026, prompts a W-9 in Tremendous at $600 in cumulative annual payments, required before further redemptions. A 1099 follows by January 31. Income counts when the reward is issued, not when redeemed.'
      ],
      bullets: [
        'IRS line after 2025: $2,000 for 1099-MISC Box 3 and 1099-NEC.',
        'Chime help page: referrer bonuses on 1099-MISC at $600 or more.',
        'User Interviews: W-9 at $600, 1099 by January 31, income when issued.'
      ],
      links: [
        { href: IRS_1099_MEC, label: 'Federal 1099-MISC and 1099-NEC thresholds' },
        { href: CHIME_1099, label: 'Chime 1099 forms help' },
        { href: UI_TAX_HELP, label: 'User Interviews tax article' },
        { href: '/stores/user-interviews', label: 'User Interviews on BonusBridge' },
        { href: '/guides/user-interviews-referral-bonus', label: 'User Interviews referral bonus' }
      ]
    },
    {
      id: 'int-and-chime',
      heading: 'Form 1099-INT and the Chime referral split',
      paragraphs: [
        'Banks, credit unions, and savings institutions still report $10 or more in interest, and qualifying bank account bonuses or credits treated as interest, in Box 1 of Form 1099-INT. The IRS instructions for Forms 1099-INT and 1099-OID, revised December 2026, keep that $10 line. Checked December 22, 2026.',
        'Chime splits a referral. Referee bonuses, savings interest, account opening credits, and deposit incentives go on Form 1099-INT at $10 or more. Referrer bonuses, sweepstakes, and prizes are listed under Form 1099-MISC at $600 or more on the same help page.',
        'Chime issues forms by January 31, under Profile, then Documents, then Tax documents. A referee credit is not shopping cash back.'
      ],
      bullets: [
        '1099-INT Box 1: $10 or more in interest and qualifying bank bonuses treated as interest.',
        'Chime referee side: 1099-INT at $10 or more.',
        'Chime referrer side: help page lists 1099-MISC at $600 or more.',
        'Forms: January 31, under Profile, Documents, Tax documents.'
      ],
      links: [
        { href: IRS_1099_INT, label: 'IRS Instructions for Forms 1099-INT and 1099-OID' },
        { href: CHIME_1099, label: 'Which 1099 form Chime issues' },
        { href: '/stores/chime', label: 'Chime on BonusBridge' },
        { href: '/guides/chime-referral-requirements', label: 'Chime referral requirements' },
        { href: '/guides/bank-account-sign-up-bonus', label: 'Bank account sign-up bonus' },
        { href: '/categories/finance', label: 'Finance category' }
      ]
    },
    {
      id: 'form-1099-k-and-gift-cards',
      heading: 'Form 1099-K, gift cards, and fair market value',
      paragraphs: [
        'Form 1099-K covers certain payments for goods or services. Third party settlement organizations such as PayPal or Venmo have a federal threshold of $20,000 and more than 200 transactions. States may set lower thresholds. Checked December 22, 2026.',
        'A gift card instead of cash does not make a taxable referral bonus tax free. Form 1099-MISC instructions specify reporting at fair market value. User Interviews counts incentive income when the reward is issued, not when it is redeemed.',
        'Redeeming later does not move User Interviews income into a later year.'
      ],
      bullets: [
        'TPSO federal 1099-K line: $20,000 and more than 200 transactions.',
        'Gift cards and other noncash bonuses: fair market value.',
        'User Interviews: income when issued, not when redeemed.'
      ],
      links: [
        { href: IRS_1099_K, label: 'IRS Form 1099-K FAQs' },
        { href: IRS_1099_MEC, label: 'Fair market value on Form 1099-MISC' },
        { href: UI_TAX_HELP, label: 'When User Interviews counts a reward as income' },
        { href: '/guides/user-interviews-referral-bonus', label: 'User Interviews referral bonus' },
        { href: '/categories/side-income', label: 'Side income category' }
      ]
    },
    {
      id: 'not-tax-advice',
      heading: 'Records to keep, and what this page is not',
      paragraphs: [
        'Keep the date, the payer, cash or gift card, and the amount or fair market value. Save any 1099 that arrives by January 31. If a help page still says $600, note the IRS $2,000 line for tax years after 2025.',
        'BonusBridge provides general informational guidance only, not tax or legal advice. Consult IRS publications or a qualified tax professional.',
        'Use the related program guides for offer rules. Use this page for the tax forms and the rebate distinction. Checked December 22, 2026.'
      ],
      bullets: [
        'This guide is general information, not tax or legal advice.',
        'Consult IRS publications or a qualified tax professional.',
        'Program rules and tax forms are separate questions.'
      ],
      links: [
        { href: IRS_1099_MEC, label: 'IRS 1099-MISC and 1099-NEC instructions' },
        { href: IRS_1099_INT, label: 'IRS 1099-INT instructions' },
        { href: '/guides/bank-account-sign-up-bonus', label: 'Bank account sign-up bonus checklist' },
        { href: '/guides/chime-referral-requirements', label: 'Chime referral requirements' },
        { href: '/guides/how-cashback-signup-bonuses-work', label: 'How cashback sign-up bonuses work' },
        { href: '/guides/user-interviews-referral-bonus', label: 'User Interviews referral bonus' },
        { href: '/disclosures', label: 'How BonusBridge vets programs' }
      ]
    }
  ],
  table: {
    caption: 'Referral bonuses, cash back, and tax forms on December 22, 2026',
    columns: ['Item', 'General treatment', 'Checked December 22, 2026'],
    rows: [
      ['Referral bonus: cash, deposit, or gift card', 'Generally taxable income', 'Friend referral or account opening, no merchandise purchase'],
      ['Shopping cash back on your own purchase', 'Generally a purchase price adjustment', 'Publication 525, unless tied to a deducted business expense'],
      ['1099-MISC Box 3 and 1099-NEC', '$2,000 federal line after 2025', 'Was $600. Inflation adjustment may start in 2027. Furnished by January 31'],
      ['No 1099 from a payer', 'Still report taxable referral bonuses', 'The form line is not a tax free amount'],
      ['1099-INT Box 1', '$10 or more', 'Interest and qualifying bank bonuses treated as interest'],
      ['Chime referee bonuses', '1099-INT at $10 or more', 'Also interest, account opening credits, deposit incentives'],
      ['Chime referrer bonuses', 'Help page: 1099-MISC at $600 or more', 'IRS 12/2026 instructions use $2,000 after 2025'],
      ['1099-K from PayPal, Venmo, or another TPSO', '$20,000 and more than 200 transactions', 'States may use a lower threshold'],
      ['Gift card instead of cash', 'Fair market value', 'User Interviews: income when issued, not when redeemed']
    ]
  },
  faqs: [
    {
      question: 'Are referral bonuses taxable?',
      answer:
        'Most US referral bonuses are generally taxable income, including cash, direct deposit, or a gift card for a friend referral or an account opening with no merchandise purchase. Checked December 22, 2026.'
    },
    {
      question: 'Is shopping cash back taxable?',
      answer:
        'A percentage rebate on your own personal purchase is generally a purchase price adjustment, not taxable income, per IRS Publication 525, unless tied to a deducted business expense.'
    },
    {
      question: 'Do I report a bonus if I never received a 1099?',
      answer:
        'Yes, if it is taxable income. Not receiving a 1099 does not make taxable income tax free. Report taxable referral bonuses even under one payer threshold. Forms are furnished by January 31.'
    },
    {
      question: 'Did the 1099-MISC threshold change for 2026?',
      answer:
        'Yes. After 2025, P.L. 119-21 raised Form 1099-MISC Box 3 and Form 1099-NEC from $600 to $2,000. Inflation adjustments may start in calendar year 2027. Some help pages still mention $600.'
    },
    {
      question: 'How does Chime report referral bonuses?',
      answer:
        'Checked December 22, 2026, referee bonuses go on Form 1099-INT at $10 or more. Referrer bonuses are listed under Form 1099-MISC at $600 or more. Forms arrive by January 31 under Profile, Documents, Tax documents.'
    },
    {
      question: 'Is a gift card referral bonus tax free?',
      answer:
        'No. Form 1099-MISC instructions use fair market value. A gift card does not make a taxable referral bonus tax free. User Interviews counts income when the reward is issued, not when it is redeemed.'
    },
    {
      question: 'How does BonusBridge get paid?',
      answer: FTC_AFFILIATE_DISCLOSURE
    }
  ],
  related: [
    { href: '/categories/finance', label: 'Finance and bank bonuses' },
    { href: '/categories/shopping', label: 'Shopping and cash back' },
    { href: '/categories/side-income', label: 'Side income programs' },
    { href: '/stores/chime', label: 'Chime store page' },
    { href: '/stores/rakuten', label: 'Rakuten store page' },
    { href: '/stores/user-interviews', label: 'User Interviews store page' },
    { href: '/guides/bank-account-sign-up-bonus', label: 'Bank account sign-up bonus' },
    { href: '/guides/chime-referral-requirements', label: 'Chime referral requirements' },
    { href: '/guides/how-cashback-signup-bonuses-work', label: 'How cashback sign-up bonuses work' },
    { href: '/guides/stacking-cashback-portal-credit-card-rewards', label: 'Stacking a cashback portal with card rewards' },
    { href: '/guides/user-interviews-referral-bonus', label: 'User Interviews referral bonus' },
    { href: '/disclosures', label: 'Disclosures' }
  ],
  outbound: [
    { href: requirePublicReferralUrl('chime'), label: 'Continue to Chime' },
    { href: requirePublicReferralUrl('rakuten'), label: 'Join Rakuten' },
    { href: requirePublicReferralUrl('user-interviews'), label: 'Join User Interviews' }
  ]
}
