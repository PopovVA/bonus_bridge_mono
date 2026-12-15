/**
 * Tremendous gift card redemption guide. Rules and options copied from
 * Tremendous help pages, checked on December 8, 2026.
 */
import type { Guide } from '@/lib/guides'
import { requirePublicReferralUrl } from '@/lib/referral-programs'
import { FTC_AFFILIATE_DISCLOSURE } from '@/lib/site-disclaimers'

const CHECKED = '2026-12-08T18:00:00.000Z'

const REDEEM_HELP = 'https://help.tremendous.com/hc/en-us/articles/39970711466515-How-do-I-redeem-my-reward'
const VIRTUAL_VISA_HELP =
  'https://help.tremendous.com/hc/en-us/articles/26776380587539-Where-and-how-do-I-use-my-Virtual-Visa-card'
const PREPAID_TIPS = 'https://help.tremendous.com/hc/en-us/articles/39977560431379-Tips-for-spending-virtual-prepaid-cards'
const APPLE_GOOGLE_WALLET =
  'https://help.tremendous.com/hc/en-us/articles/5945464189715-Can-I-add-my-card-to-Apple-Pay-or-Google-Wallet'
const EXPIRATION_HELP = 'https://help.tremendous.com/hc/en-us/articles/5944198034067-Do-rewards-expire'
const CASH_WITHDRAWAL = 'https://help.tremendous.com/hc/en-us/articles/5686612958483-Can-I-withdraw-cash-from-my-card'
const AMAZON_HELP = 'https://help.tremendous.com/hc/en-us/articles/39979328005139-How-to-use-Amazon-gift-cards'
const IS_LEGIT = 'https://help.tremendous.com/hc/en-us/articles/41472340067603-Is-Tremendous-legit'
const CATALOG = 'https://www.tremendous.com/catalog/'

export const tremendousRedemptionGuide: Guide = {
  slug: 'how-to-redeem-tremendous-gift-card',
  metaTitle: 'How to Redeem a Tremendous Gift Card | BonusBridge',
  h1: 'How to redeem a Tremendous gift card',
  description:
    'How to redeem Tremendous gift cards and prepaid Visa: email, options, using the card, expiration, troubleshooting. Checked December 8, 2026.',
  publishedAt: CHECKED,
  updatedAt: CHECKED,
  sections: [
    {
      id: 'what-is-tremendous',
      heading: 'What Tremendous is and why you got an email',
      paragraphs: [
        'Tremendous is a rewards platform used by companies to send incentives, payouts, and gifts. You may have received a Tremendous reward because you completed a research study, finished a survey, earned a referral bonus, participated in a marketing promotion, or received an employee gift. The email or text message comes from rewards@reward.tremendous.com and includes a link to redeem your reward.',
        'User Interviews and Respondent both pay through Tremendous, so if you took part in a research study on either platform, your incentive arrives this way. Many other companies also use Tremendous to send payouts. This guide explains the official redemption steps, checked on Tremendous help pages December 8, 2026.',
        'Tremendous is legitimate. The reward link will point to reward.tremendous.com. The company says millions of recipients have securely redeemed rewards through its platform. If you are unsure whether an email is real, check the sender address and the link domain before you click.'
      ],
      bullets: [
        'Sender: rewards@reward.tremendous.com.',
        'Link domain: reward.tremendous.com/rewards/.',
        'You pick how to redeem: gift card, prepaid Visa, or other options the sender enabled.',
        'The company that sent the reward chose which options you can select.'
      ],
      links: [
        { href: IS_LEGIT, label: 'Is Tremendous legit?' },
        { href: '/guides/how-to-get-paid-for-research-studies', label: 'How to get paid for research studies' },
        { href: '/stores/user-interviews', label: 'User Interviews on BonusBridge' },
        { href: '/stores/respondent', label: 'Respondent on BonusBridge' }
      ]
    },
    {
      id: 'redeem-steps',
      heading: 'The redemption steps',
      paragraphs: [
        'Open the email from rewards@reward.tremendous.com and click the Redeem button. If you received a text message, tap the link. That opens the redemption page on reward.tremendous.com.',
        'Click Redeem again to see all of the reward options the sender made available to you. The options depend on your country and what the company chose. Common options include prepaid Visa cards, gift cards for Amazon, Starbucks, Target, Walmart, Apple, Google Play, and many others, plus monetary payouts such as PayPal, Venmo, or bank transfer.',
        'Some options require you to enter your name and email address. Others do not. Tremendous shows you the information it needs before you finalize. After you enter any required details and click Redeem a final time, Tremendous makes your payout available to you.',
        'Gift card codes appear on the screen right away. For a prepaid Visa card, you get a card number, expiration date, and CVV, plus a link to view your card page and check the balance. Monetary payouts go to the account you specified. Keep the confirmation email and the link in case you need to check the code or balance later.'
      ],
      bullets: [
        'Step 1: Open the email and click Redeem, or tap the link in the text message.',
        'Step 2: Click Redeem again to see the available options.',
        'Step 3: Select your payout option and enter any required information.',
        'Step 4: Click Redeem once more to finalize. Your code or card details appear on the screen.'
      ],
      links: [
        { href: REDEEM_HELP, label: 'How do I redeem my reward?' },
        { href: CATALOG, label: 'Tremendous catalog of reward options' }
      ]
    },
    {
      id: 'prepaid-visa',
      heading: 'Using a Tremendous prepaid Visa card',
      paragraphs: [
        'The Virtual Visa card is the most popular Tremendous option. It works online and in person. To use it online, select credit as the payment method at checkout, then enter the 16-digit card number, expiration date, and CVV, just like a regular credit card. You can use any billing address.',
        'To use the card in a physical store, add it to Apple Pay or Google Wallet first. Physical stores usually do not accept printed copies of virtual cards. Once the card is in your digital wallet, tap your phone at the payment terminal and select credit, not debit. Debit transactions may be declined.',
        'Any transaction must be equal to or less than the remaining balance on the card. If you want to make a purchase that is greater than the balance, ask the cashier if you can make a split transaction. Use the Tremendous card for the remaining balance and pay the rest with another method.',
        'You cannot withdraw cash from the card at an ATM or by selecting cash back at a point of sale. It also cannot be transferred to your bank account, PayPal, Venmo, Cash App, Zelle, or used for cryptocurrency. Some merchants do not accept prepaid cards, and certain purchases such as pay-at-the-pump gas, recurring subscriptions, and bill payments may be declined.'
      ],
      bullets: [
        'Online: use it like a credit card. Any billing address works.',
        'In person: add to Apple Pay or Google Wallet, then tap to pay.',
        'Select credit, not debit, when paying.',
        'Cannot be used for cash withdrawals or transfers to other accounts.'
      ],
      links: [
        { href: VIRTUAL_VISA_HELP, label: 'Where and how do I use my Virtual Visa card?' },
        { href: PREPAID_TIPS, label: 'Tips for spending virtual prepaid cards' },
        { href: APPLE_GOOGLE_WALLET, label: 'Can I add my card to Apple Pay or Google Wallet?' },
        { href: CASH_WITHDRAWAL, label: 'Can I withdraw cash from my card?' }
      ]
    },
    {
      id: 'gift-cards',
      heading: 'Redeeming merchant gift cards',
      paragraphs: [
        'Tremendous offers more than 2,000 merchant gift cards in over 200 countries. If you choose a gift card instead of the prepaid Visa, you get a code that works only at that merchant. Amazon, Apple, Google Play, Starbucks, Target, and Walmart are among the most popular.',
        'Gift cards are region-locked. An Amazon.com gift card can only be used on Amazon.com, not on Amazon.ca, Amazon.co.uk, or any other regional Amazon site. If you select the wrong country when redeeming, you may not be able to use the card. Amazon gift cards cannot be cancelled once redeemed.',
        'To use the gift card, follow the instructions on your card page. Click the link in your reward email to see the code and the usage instructions. Amazon gift card codes are 14 or 15 digits long and appear in the format XXXX-XXXXXX-XXXX. If you see an error when applying your code, make sure you are following the redemption instructions and entering the code correctly.',
        'If you continue to see an error and you are certain you never used the gift card code, your reward may have been compromised. Update your email account security and passwords immediately, and contact Tremendous at help@tremendous.com.'
      ],
      bullets: [
        'Gift cards work only at the merchant that issued them.',
        'Region-locked. Use the matching country site.',
        'Click the reward link in your email to see the code and instructions.',
        'If an error persists, check your account security.'
      ],
      links: [
        { href: AMAZON_HELP, label: 'How to use Amazon gift cards' },
        { href: CATALOG, label: 'Tremendous gift card catalog' }
      ]
    },
    {
      id: 'expiration',
      heading: 'Do Tremendous rewards expire?',
      paragraphs: [
        'Rewards must be redeemed before the expiration date shown below the Redeem button in your reward email. If no expiration date appears, the reward does not expire. Many digital rewards do not have a redemption deadline, but it depends on what the sender set up.',
        'After you redeem your reward, the expiration date depends on the payout you selected. Prepaid Visa cards show an expiration date in month and year format, and they expire on the last day of that month. Gift card expiration policies vary by brand and jurisdiction. Amazon.com gift cards issued after October 1, 2005 do not expire and have no maintenance fees. Apple gift cards also do not expire. UK Amazon gift cards expire after 10 years. Check the specific terms for the gift card you chose.',
        'The expiration date and policies for your payout option are shown before redemption and are clearly displayed on your card page after you redeem. It is your responsibility to be aware of the expiration date and use the reward before it expires. If a reward expires without being redeemed or used, the value is voided and will not be replaced.'
      ],
      bullets: [
        'Check the reward email for an expiration date below the Redeem button.',
        'After redemption, the expiration depends on the payout type.',
        'Prepaid cards show expiration in month and year format.',
        'Gift card policies vary. Amazon.com and Apple cards do not expire.'
      ],
      links: [
        { href: EXPIRATION_HELP, label: 'Do rewards expire?' },
        { href: CATALOG, label: 'Gift card terms by brand' }
      ]
    },
    {
      id: 'troubleshooting',
      heading: 'What to do if something goes wrong',
      paragraphs: [
        'If you cannot find the reward email, check your spam folder. The sender address is rewards@reward.tremendous.com. If you still cannot find it, ask the company that sent the reward to resend the link.',
        'If a gift card code does not work, make sure you are following the redemption instructions on your card page and entering the code correctly. Amazon codes are 14 or 15 digits, not 12. If you see a 12-digit code, you may be entering your Tremendous reward ID instead of the gift card code. Check that the code was not already added to your account.',
        'If a prepaid Visa card is declined, check that the purchase amount is not greater than the remaining balance. Debit transactions may also be declined, so select credit at the payment terminal. Some merchants do not accept prepaid cards, and certain transaction types such as recurring payments and pay-at-the-pump gas are restricted.',
        'If you need help, email Tremendous recipient support at help@tremendous.com. Include your reward link and a description of the problem. For research study payouts, you can also contact the platform that sent the reward, such as User Interviews or Respondent.'
      ],
      bullets: [
        'Cannot find the email: check spam, then ask the sender to resend the link.',
        'Gift card error: follow instructions, enter the full code, check if already redeemed.',
        'Prepaid card declined: check balance, select credit not debit, verify merchant accepts prepaid cards.',
        'Contact help@tremendous.com with your reward link.'
      ],
      links: [
        { href: IS_LEGIT, label: 'Is Tremendous legit?' },
        { href: '/guides/user-interviews-vs-respondent', label: 'User Interviews vs Respondent' }
      ]
    }
  ],
  table: {
    caption: 'Tremendous redemption at a glance',
    columns: ['Step', 'What to do', 'What you get'],
    rows: [
      ['Receive', 'Email or text from rewards@reward.tremendous.com', 'A reward link to reward.tremendous.com'],
      ['Redeem', 'Click the link and choose your payout option', 'Gift card code, prepaid Visa card, or monetary payout'],
      [
        'Use',
        'Follow the usage instructions for your selected option',
        'Shop online, in person, or receive money in your account'
      ],
      ['Expiration', 'Check the reward email and your card page', 'Varies by payout type. Amazon.com and Apple cards do not expire']
    ]
  },
  faqs: [
    {
      question: 'Is Tremendous safe and legitimate?',
      answer:
        'Yes. Tremendous is a legitimate rewards platform used by companies including User Interviews and Respondent. The reward email comes from rewards@reward.tremendous.com, and the link points to reward.tremendous.com. Millions of recipients have redeemed rewards through Tremendous. Checked December 8, 2026.'
    },
    {
      question: 'How do I use a Tremendous prepaid Visa card?',
      answer:
        'Online, select credit at checkout and enter the card number, expiration date, and CVV like a regular credit card. In person, add the card to Apple Pay or Google Wallet, then tap your phone at the payment terminal and select credit. You cannot withdraw cash or transfer the card balance to other accounts. Checked December 8, 2026.'
    },
    {
      question: 'Can I use an Amazon.com Tremendous gift card on Amazon.ca or Amazon.co.uk?',
      answer:
        'No. Gift cards are region-locked. An Amazon.com card only works on Amazon.com, not on other regional Amazon sites. If you select the wrong country when redeeming, you may not be able to use the card. Checked December 8, 2026.'
    },
    {
      question: 'Do Tremendous gift cards expire?',
      answer:
        'Expiration policies vary by brand and jurisdiction. Amazon.com gift cards issued after October 1, 2005 do not expire. Apple gift cards also do not expire. UK Amazon gift cards expire after 10 years. Check the terms on your card page for the gift card you selected. Checked December 8, 2026.'
    },
    {
      question: 'What if my Tremendous reward email is in my spam folder?',
      answer:
        'The sender address is rewards@reward.tremendous.com. If you cannot find it, ask the company that sent the reward to resend the link. Keep the link in case you need to check your code or balance later.'
    },
    {
      question: 'How does BonusBridge get paid?',
      answer: FTC_AFFILIATE_DISCLOSURE
    }
  ],
  related: [
    { href: '/guides/how-to-get-paid-for-research-studies', label: 'How to get paid for research studies' },
    { href: '/guides/user-interviews-referral-bonus', label: 'User Interviews referral bonus' },
    { href: '/guides/user-interviews-vs-respondent', label: 'User Interviews vs Respondent' },
    { href: '/stores/user-interviews', label: 'User Interviews on BonusBridge' },
    { href: '/stores/respondent', label: 'Respondent on BonusBridge' },
    { href: '/guides/respondent-referral-program', label: 'Respondent referral program' },
    { href: '/categories/side-income', label: 'Side income programs' }
  ],
  outbound: [
    { href: requirePublicReferralUrl('user-interviews'), label: 'Join User Interviews' },
    { href: requirePublicReferralUrl('respondent'), label: 'Join Respondent' }
  ]
}
