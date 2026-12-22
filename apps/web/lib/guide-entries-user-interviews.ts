/**
 * User Interviews referral bonus. Amounts and rules are copied from the
 * User Interviews help pages linked in each section, read on December 11, 2026.
 */
import type { Guide } from '@/lib/guides'
import { requirePublicReferralUrl } from '@/lib/referral-programs'
import { FTC_AFFILIATE_DISCLOSURE } from '@/lib/site-disclaimers'

const CHECKED = '2026-12-11T18:00:00.000Z'

const UI_REFERRAL_HELP =
  'https://support.userinterviews.com/hc/en-us/articles/51535883439379-Earn-money-with-our-participant-referral-program'
const UI_COUNTRIES =
  'https://support.userinterviews.com/hc/en-us/articles/51535822654099-Countries-where-you-can-participate-in-studies'
const UI_PAYMENT_HELP =
  'https://support.userinterviews.com/hc/en-us/articles/51535828055699-Learn-how-and-when-you-ll-receive-your-incentive-payment'
const UI_TAX_HELP =
  'https://support.userinterviews.com/hc/en-us/articles/51531725981843-Are-study-incentives-taxable-income'

export const userInterviewsReferralGuide: Guide = {
  slug: 'user-interviews-referral-bonus',
  metaTitle: 'User Interviews Referral Bonus | BonusBridge',
  h1: 'User Interviews referral bonus: how it works',
  description:
    'How the User Interviews referral bonus works: $10 after a first study, $30 for a featured study, who qualifies, and how Tremendous pays it. Checked December 11, 2026.',
  publishedAt: CHECKED,
  updatedAt: CHECKED,
  sections: [
    {
      id: 'two-bonuses',
      heading: 'Two bonuses, both paid to you and your friend',
      paragraphs: [
        'User Interviews pays a referral bonus when someone new joins with your link and finishes a study. The official referral article, updated October 22, 2026, describes two two-way bonuses. Checked December 11, 2026.',
        'The community referral pays $10 to you and $10 to your friend after the friend signs up with your link, is selected, and completes a first study. The featured study referral pays $30 to each of you only when the friend uses a link for one specific study that is accepting referrals and completes that study. User Interviews may update the amounts, and it can suspend the program.',
        'This bonus is not the study incentive. The researcher sets that amount, shows it before anyone applies, and chooses who is selected. If you join through a BonusBridge link, BonusBridge may earn a referral reward. The link on this site is the general community referral, not a featured study link, so it follows the $10 rule, not the $30 rule.'
      ],
      bullets: [
        'Community referral: $10 each after a first completed study.',
        'Featured study referral: $30 each for that specific study.'
      ],
      links: [
        { href: UI_REFERRAL_HELP, label: 'User Interviews referral program' },
        { href: '/stores/user-interviews', label: 'User Interviews on BonusBridge' },
        { href: '/categories/side-income', label: 'Side income programs' },
        { href: '/guides/user-interviews-vs-respondent', label: 'User Interviews vs Respondent' }
      ]
    },
    {
      id: 'community-referral',
      heading: 'How to send the $10 community link',
      paragraphs: [
        'You can refer as many friends as you like. Each new person who signs up with your link and completes a first study earns $10 for both of you.',
        'Sign in and open your referral page, or select your name and then Referrals. Copy the personalized link into a social post, a text, or an email.',
        'The friend still has to apply, be selected, and complete a study. User Interviews emails you only after that. It does not email you about a signup, an application, or a rejection.'
      ],
      bullets: [
        'The friend must be a new signup.',
        'The $10 follows a completed study, not the screener.'
      ],
      links: [
        { href: UI_REFERRAL_HELP, label: 'Community referral steps' },
        { href: '/guides/how-to-get-paid-for-research-studies', label: 'How paid research studies work' }
      ]
    },
    {
      id: 'featured-study',
      heading: 'When the bonus is $30 instead',
      paragraphs: [
        'Some studies accept referrals. A first-time signup who completes that specific study earns $30 for each of you. An existing participant can still apply and earn the study incentive, but the referral bonus is not paid.',
        'Open the list from your referral page, choose Copy share link, and send it. A prompt can also show on the apply page, in the invite email, on the confirmation page, in the confirmation email, or when you say you are not interested. No link usually means that study is not taking referrals.',
        'For occupation-based studies, refer colleagues in similar work. Completing a different study does not pay the $30.'
      ],
      bullets: [
        'The $30 is only for the study on the share link.',
        'First-time signups only.'
      ],
      links: [
        { href: UI_REFERRAL_HELP, label: 'Featured study referral steps' },
        { href: '/stores/user-interviews', label: 'User Interviews store page' }
      ]
    },
    {
      id: 'who-qualifies',
      heading: 'Who can refer, and who can be referred',
      paragraphs: [
        'The program is for participants in good standing. User Interviews can suspend it. If you have no referral page, the help article says the program may be turned off.',
        'The friend should live in a supported country. The referral article does not print the list. The country article, updated October 5, 2026 and checked December 11, 2026, accepts Argentina, Brazil, Canada, Chile, Mexico, Puerto Rico, and the United States; Australia, India, Japan, Malaysia, New Zealand, and Singapore; and Austria, Belgium, Bulgaria, Czechia, Denmark, Finland, France, Germany, Greece, Ireland, Italy, the Netherlands, Norway, Poland, Portugal, Romania, South Africa, Spain, Sweden, Switzerland, and the United Kingdom. Anyone outside that list cannot join yet.',
        'An existing account is not a referral, even if that person finishes a study. There is no published cap on how many people you refer. Multiple fraudulent or suspicious referrals can void the bonus and future eligibility.'
      ],
      bullets: [
        'New signups in a supported country only.',
        'No cap on referrals. Fraud can remove eligibility.'
      ],
      links: [
        { href: UI_COUNTRIES, label: 'Countries where you can participate' },
        { href: UI_REFERRAL_HELP, label: 'Who can join the referral program' },
        { href: '/categories/side-income', label: 'Side income category' }
      ]
    },
    {
      id: 'payout',
      heading: 'How the bonus is paid',
      paragraphs: [
        'After the rules are met, compensation@userinterviews.com sends a redeem link. Check spam before you assume it was skipped. Payouts are released when the referral is marked complete. The article gives no number of days. If nothing arrives, sign in and chat with Edison, who can reach Support.',
        'Payment is through Tremendous: 1,000 or more incentive types in over 200 countries, including Amazon and other gift cards, prepaid rewards, and charitable donations. No other method is offered for this bonus.',
        'Incentives that User Interviews distributes are separate. The payment article, updated December 8, 2026 and checked December 11, 2026, calls them a choice of dozens of digital gift cards through Tremendous. Digital prepaid cards, gift cards, and donations are included. PayPal, Venmo, a bank transfer, and a physical prepaid Visa are not. Recruit projects on that page name the United States, the United Kingdom, Canada, Australia, France, Germany, South Africa, and India. That is an incentive list for those projects, not the list of who can be referred.'
      ],
      bullets: [
        'No published wait in days for the referral bonus.',
        'The bonus is a Tremendous reward, not a bank deposit.'
      ],
      links: [
        { href: UI_REFERRAL_HELP, label: 'Referral payout method' },
        { href: UI_PAYMENT_HELP, label: 'Study incentive payment rules' },
        { href: '/guides/how-to-redeem-tremendous-gift-card', label: 'How to redeem a Tremendous gift card' },
        { href: '/stores/user-interviews', label: 'User Interviews store guide' }
      ]
    },
    {
      id: 'missing-bonus',
      heading: 'Why the bonus did not arrive',
      paragraphs: [
        'On a featured referral, the friend may have finished a different study. They must complete the study on your share link. A community referral pays on a first study of any kind. The screener alone never counts. They must be selected, schedule a session, and finish. You are not emailed about a rejection.',
        'The friend must use your link at signup. An existing account, or a signup through a different link, does not count. Researchers can also withhold the study incentive for untruthful answers, suspected fraud, incomplete tasks, a late arrival, or behavior that interfered with the session. A session that is not accepted as complete will not meet the referral rule.'
      ],
      bullets: ['Wrong study, screener only, or the wrong signup link.'],
      links: [
        { href: UI_REFERRAL_HELP, label: 'Why a referral was not paid' },
        { href: UI_PAYMENT_HELP, label: 'When a study incentive can be withheld' },
        { href: '/guides/how-to-get-paid-for-research-studies', label: 'How study payments work' }
      ]
    },
    {
      id: 'taxes',
      heading: 'The study payment, and what the tax page says',
      paragraphs: [
        'When the researcher pays the study incentive, the payment article allows up to 10 business days after the session. Business days are Monday through Friday, excluding weekends and US holidays. A Tuesday session can be followed up on the Wednesday two weeks later. Referral bonuses do not use that window. They are released when the referral is marked complete.',
        'The tax article, updated September 8, 2026 and checked December 11, 2026, says a US resident with $600 or more in study payments in a year reports them and receives a 1099 by January 31. Researcher-issued incentives are excluded. At $600 you complete a W-9 in Tremendous before further redemptions. The reward counts as income when it is issued, not when you redeem it. Outside the United States, or for a redemption in a currency other than US dollars, there is no 1099, and User Interviews requests a W-8BEN. The article does not say whether the referral bonus is part of the $600.'
      ],
      bullets: [
        'The 10 business day window is for the study incentive, not the referral bonus.',
        'The tax page does not put the referral bonus inside the $600.'
      ],
      links: [
        { href: UI_TAX_HELP, label: 'Are study incentives taxable income?' },
        { href: UI_PAYMENT_HELP, label: 'When a study incentive is paid' },
        { href: '/guides/are-referral-bonuses-taxable', label: 'Are referral bonuses taxable?' },
        { href: '/guides/user-interviews-vs-respondent', label: 'How Respondent referrals differ' }
      ]
    }
  ],
  table: {
    caption: 'User Interviews referral bonus at a glance',
    columns: ['Topic', 'Community referral', 'Featured study referral'],
    rows: [
      ['Bonus for you', '$10', '$30'],
      ['Bonus for your friend', '$10', '$30'],
      ['What they must finish', 'A first study of any kind', 'The specific study on the share link'],
      ['Who can qualify', 'A new signup', 'A first-time signup'],
      ['Existing accounts', 'Do not count', 'Do not count'],
      ['How many you can send', 'No maximum is stated', 'No maximum is stated'],
      ['How you are paid', 'Tremendous, when the referral is marked complete', 'Tremendous, when that study is complete'],
      ['Where to get the link', 'Your referral page', 'Studies accepting referrals, and apply or confirmation prompts']
    ]
  },
  faqs: [
    {
      question: 'How much is the User Interviews referral bonus?',
      answer:
        'Both people get $10 after a new signup is selected and completes a first study. Both get $30 when a new signup completes one featured study that accepts referrals. Amounts can change. Checked December 11, 2026.'
    },
    {
      question: 'Does my friend need a new account?',
      answer:
        'Yes. An existing User Interviews account does not count, even if that person finishes a study. They can still earn the study incentive.'
    },
    {
      question: 'Does the screener count?',
      answer:
        'No. The friend must be selected, schedule a session, and complete the study. The email comes from compensation@userinterviews.com only after that.'
    },
    {
      question: 'Is there a referral limit?',
      answer:
        'No maximum is stated. The program can still be suspended, and fraudulent referrals can be withheld.'
    },
    {
      question: 'How will I be paid?',
      answer:
        'Through Tremendous. The referral article publishes no other payment method and no number of days.'
    },
    {
      question: 'Will I get a 1099 for the referral bonus?',
      answer:
        'The tax article covers study payments of $600 or more, with a 1099 by January 31 for US residents. It does not say the referral bonus is included. Ask a tax advisor about your return.'
    },
    {
      question: 'How does BonusBridge get paid?',
      answer: FTC_AFFILIATE_DISCLOSURE
    }
  ],
  related: [
    { href: '/stores/user-interviews', label: 'User Interviews store page' },
    { href: '/categories/side-income', label: 'Side income programs' },
    { href: '/guides/user-interviews-vs-respondent', label: 'User Interviews vs Respondent' },
    { href: '/guides/respondent-referral-program', label: 'Respondent referral program' },
    { href: '/guides/how-to-get-paid-for-research-studies', label: 'How to get paid for research studies' },
    { href: '/guides/how-to-redeem-tremendous-gift-card', label: 'How to redeem a Tremendous gift card' },
    { href: '/guides/are-referral-bonuses-taxable', label: 'Are referral bonuses taxable?' }
  ],
  outbound: [{ href: requirePublicReferralUrl('user-interviews'), label: 'Join User Interviews' }]
}
