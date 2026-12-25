/**
 * Rakuten in-store cash back. Amounts and rules are copied from the Rakuten
 * help pages linked in each section, read on Dec 1, 2026.
 */
import type { Guide } from '@/lib/guides'
import { FTC_AFFILIATE_DISCLOSURE } from '@/lib/site-disclaimers'

const CHECKED = '2026-12-01T18:00:00.000Z'

const IN_STORE_FAQ = 'https://www.rakuten.com/help/article/in-store-cash-back-faq-15935028227987'
const LINKING_HELP =
  'https://www.rakuten.com/help/article/linking-a-card-for-instore-and-dining-cash-back-360002100528'
const CARD_TERMS = 'https://www.rakuten.com/help/article/in-store-cash-back-terms-conditions-115013738007'
const WHEN_PAID = 'https://www.rakuten.com/help/article/when-will-i-get-paid'
const HOW_PAID = 'https://www.rakuten.com/help/article/choosing-your-rakuten-payment-method-360002100828'
const GIFT_CARD_FAQ = 'https://www.rakuten.com/help/article/redeeming-cash-back-for-gift-cards-faq-35415901080851'
const REWARDS_TERMS = 'https://www.rakuten.com/help/article/how-does-cash-back-work-360002101608'

export const rakutenInStoreCashBackGuide: Guide = {
  slug: 'rakuten-in-store-cash-back',
  metaTitle: 'Rakuten In-Store Cash Back Guide | BonusBridge',
  h1: 'How Rakuten in-store cash back works',
  description:
    'How Rakuten in-store cash back works: link an eligible card, add the offer before you pay, and what official help says about timing and payouts. Checked Dec 1, 2026.',
  publishedAt: CHECKED,
  updatedAt: CHECKED,
  sections: [
    {
      id: 'before-you-pay',
      heading: 'Link a card, add the offer, then pay in person',
      paragraphs: [
        'Online Rakuten Cash Back starts with a click from Rakuten to the store. A physical store has no click. The In-Store Cash Back FAQ, checked Dec 1, 2026, says you earn by linking an eligible card, adding that store’s offer, and paying as usual. Do not upload a receipt to earn it. Keep the receipt, because Rakuten may ask for it.',
        'This offer is only for a purchase in person at a physical store. Phone and online orders do not qualify. If you join through a BonusBridge link, BonusBridge may earn a referral reward. Rakuten can change these rules. Checked Dec 1, 2026.',
        'In Linked Cards, choose Link a Card and enter it. Rakuten says the details are stored encrypted, are not sold, will not be charged, and that it will not ask for the CVV. The network confirms the purchase without sharing your full card number. A match uses merchant name, location or store identifier, date, and amount.',
        'Add the in-store offer before you pay. Dining is the exception: those offers are added for you and never expire. At the register, nothing is shown or scanned. Use the Rakuten app’s In-Store tab, or the website. Remove a card in account settings or at rakuten.com/my-wallet.htm. Later charges then stop being shared.'
      ],
      bullets: [
        'Add the retail offer before you pay. Dining offers are added for you.'
      ],
      links: [
        { href: IN_STORE_FAQ, label: 'Rakuten In-Store Cash Back FAQ' },
        { href: LINKING_HELP, label: 'How to link a card' },
        { href: CARD_TERMS, label: 'Card-linked offer terms' },
        { href: '/stores/rakuten', label: 'Rakuten on BonusBridge' },
        { href: '/categories/shopping', label: 'Shopping category' }
      ]
    },
    {
      id: 'which-cards',
      heading: 'Cards that work, and the one published extra rate',
      paragraphs: [
        'Checked Dec 1, 2026, the in-store FAQ and the linking page let you link most Visa credit and debit cards, most Mastercard credit and debit cards, and American Express cards. More than one card is allowed. Both pages exclude Wells Fargo Mastercards, American Express debit cards, virtual cards with a new number each time (Apple Card is the FAQ’s example), Discover, Macy’s American Express, corporate and purchasing cards, HSA cards, FSA cards, government prepaid cards including EBT, insurance prepaid cards, Visa Buxx, and Diners Club. The terms say the list is without limitation and use Apple Mastercard as the virtual-number example.',
        'The charge has to run on a network or processor Rakuten is integrated with, or it cannot be matched. The terms cap only the restaurant program: up to 12 cards, and one card in only one dining program. Enroll that card later in another company’s dining program and Rakuten removes it from Rakuten restaurant offers and emails you. The in-store FAQ states no number cap for retail cards.',
        'The only extra rate those pages publish is for the Rakuten American Express Card. The FAQ says an extra 4% Cash Back on all in-store purchases, plus 10% Cash Back on Rakuten Dining. The linking page says 10% on dining and an extra 4% in store. Neither page says what the 4% is added to. Other cards have no single public rate. Amounts are shown after you sign in and can change. The pages do not say whether your card issuer still pays its own rewards.'
      ],
      bullets: [
        'The published extra rate is only for the Rakuten American Express Card.'
      ],
      links: [
        { href: IN_STORE_FAQ, label: 'Eligible cards and the Rakuten American Express rate' },
        { href: LINKING_HELP, label: 'Linking page card list' },
        { href: '/categories/electronics', label: 'Electronics category' },
        { href: '/guides/best-cashback-portals-2026', label: 'How a card reward sits under one portal' }
      ]
    },
    {
      id: 'wallets-and-offers',
      heading: 'Wallets, PIN debit, and offers that expire',
      paragraphs: [
        'Prefer the physical card. The FAQ says Apple Pay, Google Wallet, and Samsung Pay may not track, and that debit must run as credit, not as a PIN purchase. The terms are stricter in one place and looser in another: wallets other than Apple Pay and Samsung Wallet may not qualify, and PIN purchases do not. The physical card with no PIN fits both pages.',
        'After you enroll a credit card, some processors need about 24 hours before they report it. The terms then give a dining-only path: if a dining reward is missing 10 days after the meal, use rakuten.com/help/missing-cash-back. The in-store FAQ gives no claim deadline for a retail store.',
        'Most in-store offers expire in 75 days, or after one use. Add the offer again and confirm it is active. The on-screen details are the terms for that trip. Most purchases qualify, but exclusions may apply, and there is no single public exclusion list. Dining offers never expire.'
      ],
      bullets: [
        'Physical card, no PIN, is the safer way to get a match.',
        'Add the offer again after 75 days or after you use it.'
      ],
      links: [
        { href: IN_STORE_FAQ, label: 'Wallets, debit, and the 75 day window' },
        { href: CARD_TERMS, label: 'Terms on wallets and the enrollment lag' },
        { href: '/guides/how-cashback-signup-bonuses-work', label: 'Why a tracked reward fails' }
      ]
    },
    {
      id: 'when-and-how-paid',
      heading: 'When it confirms, and how you are paid',
      paragraphs: [
        'Cash Back shows as pending within a few days and is typically confirmed within 3 to 14 weeks, so returns and exclusions can still change it. The payment page, checked Dec 1, 2026, uses that same window for online and in-store Cash Back. Dining confirms within 3 to 5 days after the meal. Travel is typically confirmed within 45 to 120 days after the booking is completed. Pending Cash Back is not payable. The in-store FAQ does not say a store trip meets the referral bonus.',
        'Choose PayPal, Bilt Points, Samsung Cash, or check. Eligible American Express card members can take Membership Rewards points instead. The check (the payment page also says Big Fat Check) and PayPal need a mailing address. Points do not. Payments go out every 3 months, by February 15, May 15, August 15, and November 15, and only confirmed Cash Back is included.',
        'The help page requires $5 or more in confirmed Cash Back. A smaller balance waits. Terms section 10.2 sets the minimum at $5.01. The figures differ by one cent. Read both pages if you are close. This guide does not pick one.',
        'Gift cards skip the quarterly date, and only some members see them. They need at least $5 confirmed. Access depends on shopping history and balance. The payment page cites 40+ brands, including Amazon, Starbucks, Target, and Sephora. The FAQ says the email usually arrives within minutes, and to contact Rakuten after 48 hours if it does not. Membership Rewards points cannot be redeemed this way. Paying in store with a Rakuten gift card earns no in-store Cash Back. The FAQ names Best Buy and CVS among stores that block the gift-card portion. Its example is a $20 card on a $100 item, with the other $80 still able to earn.'
      ],
      bullets: [
        'A Rakuten gift card used as in-store payment does not earn in-store Cash Back.'
      ],
      links: [
        { href: WHEN_PAID, label: 'When Will I Get Paid?' },
        { href: REWARDS_TERMS, label: 'Rewards terms, $5.01 minimum' },
        { href: HOW_PAID, label: 'Choosing how you get paid' },
        { href: GIFT_CARD_FAQ, label: 'Gift card FAQ' },
        { href: '/guides/rakuten-referral-bonus-how-it-works', label: 'Rakuten referral bonus: how it works' },
        { href: '/guides/rakuten-vs-topcashback', label: 'Rakuten vs TopCashback' },
        { href: '/disclosures', label: 'How BonusBridge vets programs' }
      ]
    }
  ],
  table: {
    caption: 'Rakuten in-store cash back, from official pages on Dec 1, 2026',
    columns: ['Topic', 'What Rakuten’s pages said'],
    rows: [
      ['How to earn', 'Link an eligible card, add the offer, pay in person'],
      ['Timing', 'Pending within a few days. Typically confirmed in 3 to 14 weeks'],
      ['Offer life', 'Most offers expire in 75 days, or after one use'],
      ['Rakuten American Express', 'Extra 4% in store, plus 10% on Rakuten Dining'],
      ['Other rates', 'No single public percentage. Shown after you sign in'],
      ['Wallets', 'FAQ: may not track. Terms carve out Apple Pay and Samsung Wallet'],
      ['Payout', 'Help pages: $5 or more. Terms: $5.01. Paid on the quarterly dates']
    ]
  },
  faqs: [
    {
      question: 'Do I have to upload a receipt for Rakuten in-store cash back?',
      answer:
        'No. The FAQ, checked Dec 1, 2026, says you do not upload a receipt to earn Cash Back. Keep it anyway. The terms let Rakuten ask for it.'
    },
    {
      question: 'Does Apple Pay count for Rakuten in-store cash back?',
      answer:
        'The FAQ says Apple Pay, Google Wallet, and Samsung Pay may not track. The terms say wallets other than Apple Pay and Samsung Wallet may not qualify. Use the physical card.'
    },
    {
      question: 'How long does in-store Rakuten cash back take to confirm?',
      answer:
        'Pending can show within a few days. Confirmation typically takes 3 to 14 weeks. Dining is 3 to 5 days after the meal. A return can still remove a pending amount.'
    },
    {
      question: 'What is the minimum Rakuten payout?',
      answer:
        'Checked Dec 1, 2026, the help page says $5 or more. Terms section 10.2 says $5.01. Gift cards, where offered, need at least $5. Those are not the same figure.'
    },
    {
      question: 'How does BonusBridge get paid?',
      answer: FTC_AFFILIATE_DISCLOSURE
    }
  ],
  related: [
    { href: '/stores/rakuten', label: 'Rakuten store page' },
    { href: '/categories/shopping', label: 'Shopping category' },
    { href: '/categories/electronics', label: 'Electronics category' },
    { href: '/guides/rakuten-referral-bonus-how-it-works', label: 'Rakuten referral bonus: how it works' },
    { href: '/guides/rakuten-vs-topcashback', label: 'Rakuten vs TopCashback' },
    { href: '/guides/how-cashback-signup-bonuses-work', label: 'How cashback sign-up bonuses work' },
    { href: '/guides/best-cashback-portals-2026', label: 'Best US cashback portals for 2026' },
    { href: '/guides/stacking-cashback-portal-credit-card-rewards', label: 'Stacking a cashback portal with card rewards' }
  ],
  outbound: [{ href: 'https://www.rakuten.com/r/MVADIM7', label: 'Join Rakuten' }]
}
