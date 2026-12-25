/**
 * Stacking a cashback portal with credit card rewards. Facts are taken from
 * the official Rakuten, TopCashback, and American Express pages linked in
 * each section, read on December 25, 2026.
 */
import type { Guide } from '@/lib/guides'
import { requirePublicReferralUrl } from '@/lib/referral-programs'
import { FTC_AFFILIATE_DISCLOSURE } from '@/lib/site-disclaimers'

const CHECKED = '2026-12-25T18:00:00.000Z'

const RAKUTEN_PAY = 'https://www.rakuten.com/help/article/choosing-your-rakuten-payment-method-360002100828'
const RAKUTEN_AMEX_MR = 'https://www.rakuten.com/help/earning-american-express-membership-rewards-points'
const RAKUTEN_TRACKING = 'https://www.rakuten.com/help/did-not-earn-cashback'
const TCB_PAYOUT = 'https://www.topcashback.com/help/minimum-payment-requirement/'
const TCB_NOT_TRACKED = 'https://www.topcashback.com/help/purchase-not-tracked/'
const TCB_DECLINED = 'https://www.topcashback.com/help/cash-back-declined/'
const AMEX_OFFERS = 'https://www.americanexpress.com/us/customer-service/faq.amex-offers.html'

export const stackingCashbackPortalGuide: Guide = {
  slug: 'stacking-cashback-portal-credit-card-rewards',
  metaTitle: 'Stack Cashback Portals and Card Rewards | BonusBridge',
  h1: 'Stacking a cashback portal with credit card rewards',
  description:
    'How one cashback portal stacks with credit card rewards and Amex Offers, and what breaks tracking. Checked December 25, 2026.',
  publishedAt: CHECKED,
  updatedAt: CHECKED,
  sections: [
    {
      id: 'why-stacking-works',
      heading: 'Why a portal and a credit card can stack',
      paragraphs: [
        'Checked December 25, 2026, an independent cashback portal such as Rakuten or TopCashback tracks an online order through an affiliate click cookie. The merchant pays that portal a commission, and the portal shares part of it with you. Credit card rewards follow a different path. The base earning rate, any category bonus, and an enrolled card-linked offer such as Amex Offers settle at the payment network and the card issuer.',
        'Because those two layers track separately, an eligible online purchase can generally stack one cashback portal, your credit card regular rewards, and an enrolled card-linked offer, subject to the exclusions on each program. Mix two click tools and the merchant often pays only one affiliate, using last-click attribution.'
      ],
      bullets: [
        'Portal Cash Back comes from a merchant commission after an affiliate click.',
        'Card rewards settle with the network and the issuer, not with the portal.',
        'One portal plus card rewards plus an enrolled offer is the usual stack.'
      ],
      links: [
        { href: '/categories/shopping', label: 'Shopping and cash back programs' },
        { href: '/categories/finance', label: 'Finance programs' },
        { href: '/guides/best-cashback-portals-2026', label: 'Best US cashback portals for 2026' },
        { href: '/guides/how-cashback-signup-bonuses-work', label: 'How cashback sign-up bonuses work' }
      ]
    },
    {
      id: 'checkout-order',
      heading: 'A checkout order that keeps every layer',
      paragraphs: [
        'Enroll any card-linked offer, such as an Amex Offer, on the card you will pay with. Compare Rakuten and TopCashback the same day, click through only one portal, and activate Cash Back before you add items to the cart.',
        'Rakuten help, checked December 25, 2026, says to complete checkout in the same browser tab opened from Rakuten, use only coupon codes listed on Rakuten, and avoid ad blockers, VPNs, and cookie blockers. TopCashback help lists a coupon code not listed on TopCashback, an ad blocker, checkout in a different tab, or another Cash Back or coupon website so TopCashback was not the last site clicked.',
        'Pay with the enrolled credit card. If PayPal Honey activates after you clicked through Rakuten or TopCashback, the later click can overwrite the tracking cookie. Keep the confirmation email until both layers post.'
      ],
      bullets: [
        'Enroll the card-linked offer before you shop.',
        'Click one portal, then check out in that same tab.',
        'Use only coupon codes listed on the portal you clicked.',
        'Pay with the enrolled credit card.'
      ],
      links: [
        { href: RAKUTEN_TRACKING, label: 'Rakuten: why Cash Back did not earn' },
        { href: TCB_NOT_TRACKED, label: 'TopCashback: purchase not tracked' },
        { href: '/stores/rakuten', label: 'Rakuten on BonusBridge' },
        { href: '/stores/topcashback', label: 'TopCashback on BonusBridge' },
        { href: '/stores/honey', label: 'PayPal Honey on BonusBridge' }
      ]
    },
    {
      id: 'rakuten-payouts',
      heading: 'Rakuten payouts, Membership Rewards, and tracking rules',
      paragraphs: [
        'Checked December 25, 2026, Rakuten sends rewards every 3 months via PayPal, Bilt Points, Samsung Cash, check, or American Express Membership Rewards points. Instant gift card redemption from 40+ brands requires $5 or more in confirmed Cash Back.',
        'Eligible US American Express cards enrolled in Membership Rewards, including Amex Gold, Amex Green, and The Platinum Card, can earn Membership Rewards points instead of Cash Back at 10% Cash Back = 10X points (1% = 1X point). Corporate cards and the Rakuten American Express Card are not eligible. You need a minimum of 500 confirmed points before the quarterly transfer date (February 15, May 15, August 15, November 15). Balances below 500 points carry over. Typical confirmation windows are 3 to 14 weeks for online and in-store earnings, 3 to 5 days for dining, and 6 to 17 weeks after travel completes.',
        'Co-branded Amex cards such as the Hilton Honors American Express card earn Hilton points on the purchase itself, not Membership Rewards. They still earn their regular card points when you pay. Rakuten then pays out via Cash Back or another eligible payout option. BonusBridge does not list a Hilton Honors Amex referral page.',
        'Rakuten tracking help says taxes and shipping fees do not qualify. Most gift cards are excluded, and some stores exclude purchases paid for with gift cards. Returned or canceled orders do not earn Cash Back.'
      ],
      bullets: [
        'Quarterly Rakuten payouts: PayPal, Bilt Points, Samsung Cash, check, or Membership Rewards points.',
        'Membership Rewards conversion: 10% Cash Back = 10X points. Minimum 500 confirmed points.',
        'Hilton Honors American Express: Hilton points on the purchase, not Membership Rewards.',
        'Taxes, shipping, most gift cards, and returned orders do not earn Rakuten Cash Back.'
      ],
      links: [
        { href: RAKUTEN_PAY, label: 'Choosing a Rakuten payment method' },
        { href: RAKUTEN_AMEX_MR, label: 'Rakuten and American Express Membership Rewards' },
        { href: RAKUTEN_TRACKING, label: 'Rakuten tracking and exclusions' },
        { href: '/guides/rakuten-in-store-cash-back', label: 'How Rakuten in-store cash back works' },
        { href: '/guides/rakuten-vs-topcashback', label: 'Rakuten vs TopCashback' },
        { href: '/disclosures', label: 'Why some card referrals are unlisted' }
      ]
    },
    {
      id: 'topcashback-and-amex-offers',
      heading: 'TopCashback payouts and Amex Offers',
      paragraphs: [
        'Checked December 25, 2026, TopCashback has no minimum Cash Back requirement to cash out via PayPal, Venmo, or ACH Bank Transfer. Minimums apply to select gift cards.',
        'TopCashback help says a purchase may not track, or may be declined, when you use a coupon code not listed on TopCashback, use an ad blocker, complete checkout in a different tab than the one TopCashback opened, use another Cash Back or coupon website so TopCashback was not the last site clicked before checkout, or return or cancel part or all of the order. Transactions can take a week or longer to report before you submit a Missing Cash Back Claim.',
        'Amex Offers can pay as Statement Credits (fixed dollar or percentage back) or as Membership Rewards points, Delta SkyMiles, Hilton Honors Points, or Marriott Bonvoy points on qualifying purchases made with the enrolled card. Add the offer first. The offer does not replace the portal click.'
      ],
      bullets: [
        'TopCashback: no minimum to cash out via PayPal, Venmo, or ACH Bank Transfer.',
        'Wait a week or longer for TopCashback to report before a Missing Cash Back Claim.',
        'Amex Offers: Statement Credits or Membership Rewards, Delta, Hilton, or Marriott points.'
      ],
      links: [
        { href: TCB_PAYOUT, label: 'TopCashback minimum payment requirement' },
        { href: TCB_NOT_TRACKED, label: 'TopCashback purchase not tracked' },
        { href: TCB_DECLINED, label: 'TopCashback Cash Back declined' },
        { href: AMEX_OFFERS, label: 'American Express Offers FAQ' },
        { href: '/guides/topcashback-missing-cashback-claim', label: 'How to file a TopCashback missing cashback claim' }
      ]
    },
    {
      id: 'what-breaks-a-stack',
      heading: 'What breaks a stack',
      paragraphs: [
        'Two click-through shopping portals on one order is the most common break. Examples: Rakuten plus TopCashback, a card issuer shopping portal plus Rakuten, or letting PayPal Honey activate after you clicked through Rakuten or TopCashback. Retailers pay one affiliate commission using last-click attribution, so a second portal click or coupon extension can overwrite the tracking cookie and void portal Cash Back.',
        'A third-party promo code that is not listed on the portal you clicked through is the next break. Paying with store gift cards is a third break. Some stores exclude gift-card-paid orders from portal Cash Back, and your credit card does not earn rewards on the gift-card portion at checkout.',
        'Switching tabs, letting a session time out, or leaving ad or cookie blockers enabled during checkout also drops tracking.',
        'Personal purchase cash back and credit card rebates are generally purchase price adjustments, unlike referral bonuses. See the taxable referral bonus guide. This page is general information, not tax advice. Checked December 25, 2026.'
      ],
      bullets: [
        'One portal click per order. A second portal or Honey can take the last click.',
        'Use only coupon codes listed on the portal you clicked.',
        'Store gift cards can void portal Cash Back and skip card rewards on that portion.',
        'Same tab, live session, and blockers off until the order confirms.'
      ],
      links: [
        { href: '/guides/paypal-honey-referral-points', label: 'PayPal Honey referrals: points, not cash' },
        { href: '/guides/are-referral-bonuses-taxable', label: 'Are referral bonuses taxable?' },
        { href: '/guides/how-cashback-signup-bonuses-work', label: 'Why tracking fails' },
        { href: '/categories/shopping', label: 'Shopping category' },
        { href: '/categories/finance', label: 'Finance category' }
      ]
    }
  ],
  table: {
    caption: 'Portal, card, and offer layers on December 25, 2026',
    columns: ['Layer', 'What tracks it', 'What can void it'],
    rows: [
      [
        'One cashback portal',
        'Affiliate click cookie from Rakuten or TopCashback',
        'A second portal, Honey, an unlisted code, a tab switch, or blockers'
      ],
      [
        'Credit card regular rewards',
        'Payment network and issuer, including base rate and category bonus',
        'Paying the merchant with a store gift card'
      ],
      [
        'Enrolled card-linked offer',
        'Issuer offer such as Amex Offers on the enrolled card',
        'Offer not added, wrong card, or a merchant the offer excludes'
      ],
      [
        'Rakuten Membership Rewards payout',
        'Eligible US Amex cards enrolled in Membership Rewards',
        'Corporate cards, the Rakuten American Express Card, or under 500 confirmed points'
      ],
      [
        'Hilton Honors American Express',
        'Hilton points on the purchase, not Membership Rewards',
        'Expecting Rakuten to pay Membership Rewards on that co-branded card'
      ],
      [
        'TopCashback cash out',
        'PayPal, Venmo, or ACH with no minimum Cash Back',
        'A missing claim filed before the order has had a week or longer to report'
      ]
    ]
  },
  faqs: [
    {
      question: 'Can I stack Rakuten or TopCashback with credit card rewards?',
      answer:
        'Yes, on an eligible online purchase, because the portal click and the card rewards track separately. Use one portal and pay with the card. Checked December 25, 2026.'
    },
    {
      question: 'Can I use Rakuten and TopCashback on the same order?',
      answer:
        'No. Last-click attribution means a second portal click can overwrite the tracking cookie.'
    },
    {
      question: 'Does PayPal Honey stack with a cashback portal?',
      answer:
        'Do not let Honey activate after you clicked through Rakuten or TopCashback. A later click can overwrite the portal cookie.'
    },
    {
      question: 'Can Rakuten pay Membership Rewards instead of Cash Back?',
      answer:
        'Eligible US American Express cards enrolled in Membership Rewards can earn points at 10% Cash Back = 10X points, with 500 confirmed points required before the quarterly transfer date.'
    },
    {
      question: 'Does a Hilton Honors American Express card earn Membership Rewards through Rakuten?',
      answer:
        'No. That card earns Hilton points on the purchase itself, and still earns regular card points when you pay.'
    },
    {
      question: 'Is stacked cash back taxable?',
      answer:
        'Personal purchase cash back and credit card rebates are generally purchase price adjustments, unlike referral bonuses. This is general information, not tax advice.'
    },
    {
      question: 'How does BonusBridge get paid?',
      answer: FTC_AFFILIATE_DISCLOSURE
    }
  ],
  related: [
    { href: '/categories/shopping', label: 'Shopping and cash back' },
    { href: '/categories/finance', label: 'Finance programs' },
    { href: '/stores/rakuten', label: 'Rakuten store page' },
    { href: '/stores/topcashback', label: 'TopCashback store page' },
    { href: '/stores/honey', label: 'PayPal Honey store page' },
    { href: '/guides/rakuten-vs-topcashback', label: 'Rakuten vs TopCashback' },
    { href: '/guides/best-cashback-portals-2026', label: 'Best US cashback portals for 2026' },
    { href: '/guides/how-cashback-signup-bonuses-work', label: 'How cashback sign-up bonuses work' },
    { href: '/guides/rakuten-in-store-cash-back', label: 'How Rakuten in-store cash back works' },
    { href: '/guides/topcashback-missing-cashback-claim', label: 'TopCashback missing cashback claim' },
    { href: '/guides/paypal-honey-referral-points', label: 'PayPal Honey referral points' },
    { href: '/guides/are-referral-bonuses-taxable', label: 'Are referral bonuses taxable?' },
    { href: '/disclosures', label: 'Disclosures' }
  ],
  outbound: [
    { href: requirePublicReferralUrl('rakuten'), label: 'Join Rakuten' },
    { href: requirePublicReferralUrl('topcashback'), label: 'Join TopCashback' },
    { href: requirePublicReferralUrl('honey'), label: 'Join PayPal Honey' }
  ]
}
