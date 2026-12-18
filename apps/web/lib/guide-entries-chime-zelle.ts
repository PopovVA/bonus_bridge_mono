/**
 * Chime, Zelle, and qualifying direct deposits. Facts are taken from the
 * official Chime pages linked in each section, read on December 18, 2026.
 */
import type { Guide } from '@/lib/guides'
import { requirePublicReferralUrl } from '@/lib/referral-programs'
import { FTC_AFFILIATE_DISCLOSURE } from '@/lib/site-disclaimers'

const CHECKED = '2026-12-18T18:00:00.000Z'

const THIRD_PARTY_APPS =
  'https://help.chime.com/can-i-use-my-chime-account-with-third-party-apps-1d922bbb'
const ZELLE_ARTICLE = 'https://www.chime.com/blog/does-chime-work-with-zelle/'
const QUALIFYING_DEPOSIT =
  'https://help.chime.com/chime-essentials-c7cdbc60/referrals-promotions-d406e583/what-counts-as-a-qualifying-direct-deposit-973b0dbf'
const REFERRAL_PROGRAM = 'https://help.chime.com/what-is-chimes-standard-referral-program-eca42e30'
const DIRECT_DEPOSIT_PERKS =
  'https://help.chime.com/hc/en-us/articles/30805763628055-What-counts-as-Qualifying-Direct-Deposits'

export const chimeZelleDirectDepositGuide: Guide = {
  slug: 'does-zelle-count-as-direct-deposit-for-chime',
  metaTitle: 'Does Zelle Count as Direct Deposit at Chime? | BonusBridge',
  h1: 'Does Zelle count as direct deposit for Chime?',
  description:
    'No. Chime does not support Zelle, and peer-to-peer transfers do not count as a qualifying direct deposit. Checked December 18, 2026.',
  publishedAt: CHECKED,
  updatedAt: CHECKED,
  sections: [
    {
      id: 'short-answer',
      heading: 'The short answer',
      paragraphs: [
        'Checked December 18, 2026, the answer is no, for two separate reasons.',
        'Chime does not support Zelle. Chime is a financial technology company. Banking services are provided by The Bancorp Bank, N.A. and Stride Bank, N.A., which are not in Zelle\'s network of participating banks and credit unions. Zelle discontinued its standalone consumer app in April 2025. You cannot enroll a Chime account or a Chime Visa Debit Card, and a Zelle transfer cannot arrive in Chime.',
        'Peer-to-peer transfers and bank-to-bank ACH transfers do not count either, including Apple Cash, Cash App, PayPal, Venmo, and Pay Anyone. A BonusBridge link may earn BonusBridge a referral reward. It does not change the rules.'
      ],
      bullets: [
        'Zelle cannot be deposited to Chime at all.',
        'Supported payment apps are still not qualifying direct deposits.',
        'One qualifying deposit must be $200 or more.'
      ],
      links: [
        { href: ZELLE_ARTICLE, label: 'Chime: does Chime work with Zelle?' },
        { href: QUALIFYING_DEPOSIT, label: 'What counts as a qualifying direct deposit' },
        { href: '/stores/chime', label: 'Chime on BonusBridge' },
        { href: '/categories/finance', label: 'Finance and bank bonuses' }
      ]
    },
    {
      id: 'why-zelle-cannot-arrive',
      heading: 'Why a Zelle transfer never arrives',
      paragraphs: [
        'The Chime article dated April 14, 2026, rechecked December 18, 2026, says Zelle is not in the Chime app. Adding a Chime debit card does not finish Zelle enrollment. Chime is not listed as a bank in Zelle.',
        'The standalone Zelle app, which once accepted some non-partner debit cards, ended in April 2025. You now enroll only through a participating bank or credit union. Those partner banks are not in that group.',
        'If the money arrives by Zelle at another bank, a later transfer into Chime is still a bank ACH transfer, and it does not qualify.'
      ],
      bullets: [
        'The consumer Zelle app has been gone since April 2025.',
        'A Chime Visa Debit Card will not enroll.',
        'Moving Zelle money in from another bank does not qualify.'
      ],
      links: [
        { href: ZELLE_ARTICLE, label: 'Why Chime is outside the Zelle network' },
        { href: THIRD_PARTY_APPS, label: 'Chime and third-party payment apps' },
        { href: '/guides/chime-referral-requirements', label: 'Chime referral requirements' }
      ]
    },
    {
      id: 'supported-apps-do-not-count',
      heading: 'Supported apps do not count',
      paragraphs: [
        'Checked December 18, 2026, Chime works with Apple Cash, Cash App, PayPal, and Venmo. The same help page says Chime does not support Zelle. Allowing a link is not the same as a qualifying deposit.',
        'These do not qualify: bank ACH transfers, Pay Anyone transfers, verification or trial deposits, peer-to-peer transfers from PayPal, Cash App, and Venmo, mobile check deposits, cash deposits, one-time deposits such as tax refunds, and instant card payouts. Apple Cash is peer-to-peer, so it does not qualify. Employer payroll counts. A PayPal balance does not, even if the money was from work.',
        'Two small test deposits from PayPal or Venmo, sent to confirm a manual link, do not qualify. Standard withdrawals to Chime take 1 to 3 business days. Chime charges no fee. Instant cashout fees come from the other app. SpotMe does not cover third-party app transfers.'
      ],
      bullets: ['Trial deposits, checks, cash, tax refunds, and instant card payouts do not count.'],
      links: [
        { href: THIRD_PARTY_APPS, label: 'How to link Apple Cash, Cash App, PayPal, and Venmo' },
        { href: QUALIFYING_DEPOSIT, label: 'Qualifying and non-qualifying sources' },
        { href: '/guides/bank-account-sign-up-bonus', label: 'Bank account sign-up bonus checklist' }
      ]
    },
    {
      id: 'what-qualifies',
      heading: 'Deposits that do qualify',
      paragraphs: [
        'The payer has to be an employer, a payroll provider, a gig economy payer, or a government benefits payer. Smaller deposits do not combine. One qualifying direct deposit must be $200 or more. Checked December 18, 2026.',
        'A $150 paycheck and an $80 gig payment do not become a $230 deposit. Ask for a single payment of at least $200. In the Chime app, open Profile, then Account details, and give the payer those routing and account numbers. A gig platform qualifies only if it pays Chime directly. Government benefits can qualify. A tax refund cannot. A transfer from your own bank cannot.'
      ],
      bullets: [
        'Eligible payers: employer, payroll provider, gig economy payer, or government benefits.',
        'One deposit of $200 or more. A running total does not replace it.',
        'Send the account numbers from Profile, then Account details.'
      ],
      links: [
        { href: QUALIFYING_DEPOSIT, label: 'Chime qualifying direct deposit rules' },
        { href: '/stores/chime', label: 'Chime store page' },
        { href: '/categories/finance', label: 'Finance category' }
      ]
    },
    {
      id: 'referral-bonus',
      heading: 'What the referral bonus requires instead',
      paragraphs: [
        'Checked December 18, 2026, three steps have to happen. The friend opens a new Chime Checking Account with your referral link. They get one qualifying direct deposit of $200 or more within 45 days of opening. They activate the physical card within 14 calendar days of that deposit.',
        'The friend then receives $100. Your bonus is the offer active when the friend enrolls, not when you sent the link. It can differ by how long you have been a member, how you use Chime, and the time of year. Do not quote a fixed referrer amount. You can earn up to 10 successful referrals per calendar year.',
        'Zelle, Venmo, Pay Anyone, and an ACH transfer from another bank cannot finish the deposit step. The 45 days run from account opening. The 14 calendar days start when the qualifying deposit posts.'
      ],
      bullets: [
        'New account via the referral link, one $200 qualifying deposit within 45 days.',
        'Activate the physical card within 14 calendar days. The friend receives $100.',
        'Referrer pay varies at enrollment. Cap: 10 successful referrals per calendar year.'
      ],
      links: [
        { href: REFERRAL_PROGRAM, label: 'Chime standard referral program' },
        { href: '/guides/chime-referral-requirements', label: 'Chime referral requirements explained' },
        { href: '/guides/bank-account-sign-up-bonus', label: 'How bank sign-up bonuses work' },
        { href: '/categories/finance', label: 'Bank and finance programs' },
        { href: '/disclosures', label: 'How BonusBridge vets programs' }
      ]
    },
    {
      id: 'early-pay-and-tiers',
      heading: 'Get Paid Early, Chime Plus, and Chime Prime',
      paragraphs: [
        'The same deposit rules drive other perks. Checked December 18, 2026. Zelle cannot trigger them.',
        'Get Paid Early generally makes qualifying funds available the day the payment file arrives, which can be up to 2 days before payday, depending on when the payer sends the file. Early access is not guaranteed every pay period.',
        'Chime Plus arrives automatically after one qualifying deposit of $200 or more, or $400 or more combined over the last 34 days. The savings APY is 3.00% as of October 6, 2026, and it is variable. Chime Prime arrives after $3,000 or more in qualifying deposits over those 34 days, at 4.00% APY as of October 6, 2026, also variable. Standard savings APY is 1.00%. Rates can change. No minimum balance is required, but savings needs $0.01 to earn interest.'
      ],
      bullets: [
        'Up to 2 days early, and not guaranteed.',
        'Plus: $200 once, or $400 across 34 days.',
        'Prime: $3,000 across 34 days. Standard APY is 1.00%.'
      ],
      links: [
        { href: DIRECT_DEPOSIT_PERKS, label: 'Get Paid Early and membership tiers' },
        { href: QUALIFYING_DEPOSIT, label: 'Which deposits can reach Plus or Prime' }
      ]
    },
    {
      id: 'instead-of-zelle',
      heading: 'What to use instead of Zelle',
      paragraphs: [
        'Pay Anyone is built into Chime for paying a person. The recipient has 14 calendar days to claim the money with any valid U.S.-issued debit card, with or without a Chime account. Chime says payments to other members post instantly, and Chime charges no Pay Anyone fee.',
        'Apple Cash, Cash App, PayPal, and Venmo connect with the Chime Visa Debit Card or with routing and account numbers. Withdrawals to Chime take 1 to 3 business days. Chime charges no fee. The other app may charge for instant cashout. SpotMe does not cover these transfers. Test deposits used to link PayPal or Venmo do not qualify.',
        'None of these count as a qualifying direct deposit. For the referral, use an eligible payer, one deposit of $200 or more inside 45 days, and the physical card inside 14 calendar days.'
      ],
      bullets: [
        'Pay Anyone covers people who are not Chime members.',
        'Use a supported app only for spending money, not for the bonus test.',
        'Use payroll or benefits when the deposit must qualify.'
      ],
      links: [
        { href: THIRD_PARTY_APPS, label: 'Pay Anyone and supported payment apps' },
        { href: ZELLE_ARTICLE, label: 'Chime alternatives to Zelle' },
        { href: '/stores/chime', label: 'Chime store page' },
        { href: '/guides/bank-account-sign-up-bonus', label: 'Bank bonus checklist' },
        { href: '/categories/finance', label: 'Finance programs' }
      ]
    }
  ],
  table: {
    caption: 'What counts as a qualifying direct deposit at Chime',
    columns: ['Deposit', 'Qualifies?', 'Checked December 18, 2026'],
    rows: [
      ['Employer, payroll, gig, or benefits of $200 or more, once', 'Yes', 'Eligible payer, single deposit'],
      ['Smaller deposits that total $200', 'No', 'They do not combine'],
      ['Zelle to Chime', 'No', 'Chime is outside Zelle\'s network'],
      ['Apple Cash, Cash App, PayPal, Venmo, Pay Anyone', 'No', 'Peer-to-peer and Pay Anyone are excluded'],
      ['Bank ACH, check, cash, tax refund, card payout', 'No', 'Listed as not qualifying'],
      ['PayPal or Venmo test deposits', 'No', 'Trial deposits do not qualify']
    ]
  },
  faqs: [
    {
      question: 'Does Zelle count as direct deposit for Chime?',
      answer:
        'No. Checked December 18, 2026. Chime does not support Zelle, the partner banks are outside the network, and the standalone app ended in April 2025. A later bank transfer is not a qualifying direct deposit.'
    },
    {
      question: 'Do supported apps or Pay Anyone count?',
      answer:
        'No. Apple Cash, Cash App, PayPal, Venmo, and Pay Anyone can move money and still fail the qualifying test. Withdrawals take 1 to 3 business days. Chime charges no fee. SpotMe does not cover third-party transfers.'
    },
    {
      question: 'Can a few small deposits reach $200?',
      answer:
        'No. One deposit from an employer, payroll provider, gig economy payer, or government benefits payer must be $200 or more. Tax refunds do not qualify. Plus is a separate test: $400 in qualifying deposits over 34 days.'
    },
    {
      question: 'What should the referred friend do?',
      answer:
        'Open a new Chime Checking Account with the referral link, receive one qualifying direct deposit of $200 or more within 45 days, and activate the physical card within 14 calendar days. The friend receives $100. The referrer amount follows the offer at enrollment. The cap is 10 successful referrals per calendar year.'
    },
    {
      question: 'How does BonusBridge get paid?',
      answer: FTC_AFFILIATE_DISCLOSURE
    }
  ],
  related: [
    { href: '/stores/chime', label: 'Chime store page' },
    { href: '/categories/finance', label: 'Finance and bank bonuses' },
    { href: '/guides/chime-referral-requirements', label: 'Chime referral requirements' },
    { href: '/guides/bank-account-sign-up-bonus', label: 'Bank account sign-up bonus' },
    { href: '/articles/chime-1000-two-friends', label: 'Chime referral rules article' },
    { href: '/disclosures', label: 'Disclosures' }
  ],
  outbound: [{ href: requirePublicReferralUrl('chime'), label: 'Continue to Chime' }]
}
