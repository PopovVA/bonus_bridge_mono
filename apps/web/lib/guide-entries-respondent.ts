/**
 * Respondent referral program. Amounts and rules are copied from the official
 * pages linked in each section, read on December 15, 2026.
 */
import type { Guide } from '@/lib/guides'
import { requirePublicReferralUrl } from '@/lib/referral-programs'
import { FTC_AFFILIATE_DISCLOSURE } from '@/lib/site-disclaimers'

const CHECKED = '2026-12-15T18:00:00.000Z'

const REFERRAL_POLICY =
  'https://help.respondent.io/en/articles/5464425-respondent-referral-policy-for-participants'
const REFER_FRIENDS = 'https://www.respondent.io/refer-friends'
const PAYMENT_HELP =
  'https://help.respondent.io/en/articles/12552519-getting-paid-on-respondent-timeline-currencies-how-to-redeem'
const PROJECT_STATUS =
  'https://help.respondent.io/en/articles/5456442-what-is-the-status-of-my-project-for-participants'
const FEE_HELP =
  'https://help.respondent.io/en/articles/5465041-why-is-my-participation-incentive-lower-than-expected'
const PARTICIPANT_TERMS = 'https://www.respondent.io/participant-terms-conditions'

export const respondentReferralGuide: Guide = {
  slug: 'respondent-referral-program',
  metaTitle: 'Respondent Referral Bonus Explained | BonusBridge',
  h1: 'Respondent referral program: how the bonus works',
  description:
    'What Respondent pays for a referral: the help center $20 offer, the public $50 page, the $75 rule, and who qualifies. Checked December 15, 2026.',
  publishedAt: CHECKED,
  updatedAt: CHECKED,
  sections: [
    {
      id: 'two-official-pages',
      heading: 'Two official pages, two different amounts',
      paragraphs: [
        'Respondent pays you for referring someone new. On December 15, 2026, two official pages described that bonus, and they did not match. Use the figure inside your account, and on the link you share.',
        'The help center article is dated April 1, 2026. It lists a $20 signup referral and a separate $50 project referral. The public refer-friends page, read the same day, says invite a friend and earn $50 once that friend earns $75, with no cap. It does not mention the $20 signup bonus or a project bonus.',
        'If you join through a BonusBridge link, BonusBridge may earn a referral reward. Our link is a general signup link, not a link to one project. Checked December 15, 2026.'
      ],
      bullets: [
        'Help center, dated April 1, 2026: $20 signup referral and $50 project referral.',
        'Public refer-friends page on December 15, 2026: $50 after $75, and no cap.'
      ],
      links: [
        { href: REFERRAL_POLICY, label: 'Respondent referral policy' },
        { href: REFER_FRIENDS, label: 'Respondent refer-friends page' },
        { href: '/stores/respondent', label: 'Respondent on BonusBridge' },
        { href: '/categories/side-income', label: 'Side income programs' }
      ]
    },
    {
      id: 'help-center-offer',
      heading: 'What the help center still lists',
      paragraphs: [
        'A signup or network referral pays you $20 when the person earns $75 or more from completed studies and the payment status shows PAID. A project referral pays you $50 when that person completes one specific project with an incentive of $100 or more, and that status also shows PAID.',
        'Both bonuses are a Tremendous virtual gift card to your primary email, within 7 to 10 business days after the bonus processes. The $75 can come from more than one study. There is no time limit, and each signup bonus is earned once per new user. The article does not say whether $75 is before or after the study fulfillment fee.',
        'You can earn up to 5 project bonuses on one project, a $250 maximum in the article. Further referrals to that same project do not pay. Other projects still can.'
      ],
      bullets: [
        'Signup referral: $20 after $75 or more and a PAID status.',
        'Project referral: $50, only for a project listed at $100 or more.',
        'Project cap: 5 per project, stated as a $250 maximum.'
      ],
      links: [
        { href: REFERRAL_POLICY, label: 'Referral bonus types' },
        { href: '/guides/user-interviews-vs-respondent', label: 'User Interviews vs Respondent' },
        { href: '/guides/user-interviews-referral-bonus', label: 'User Interviews referral bonus' }
      ]
    },
    {
      id: 'public-page-offer',
      heading: 'What the public refer-friends page says',
      paragraphs: [
        'The public page leads with one offer: invite a friend, earn $50. The FAQ says you earn $50 for every friend who joins, verifies, and earns $75 in research studies, with no cap.',
        'Verification takes about three minutes, and only verified accounts count. The bonus usually arrives 7 to 10 days after their research wraps, through Tremendous, and Respondent emails you when you are paid. That timing is in days, not business days, and it starts when the research wraps, not when a status shows PAID.',
        'The page does not describe a project bonus, a $100 minimum, or a five-referral cap. Follow the offer your account shows. You can track sign-ups, verifications, and the next payout in the referral dashboard.'
      ],
      bullets: [
        'Public page: $50 per friend who joins, verifies, and earns $75.',
        'Timing on that page: usually 7 to 10 days after the research wraps.'
      ],
      links: [
        { href: REFER_FRIENDS, label: 'Refer-friends offer and FAQ' },
        { href: '/stores/respondent', label: 'Respondent store page' },
        { href: '/categories/side-income', label: 'Side income category' }
      ]
    },
    {
      id: 'threshold-and-timing',
      heading: 'The $75 line, screeners, and the two clocks',
      paragraphs: [
        'Both pages use $75 in studies as the line for the signup-style bonus. Only the help center says the total can span more than one study and that status must show PAID first. Only the public page requires identity verification.',
        'A screener does not count. The project status article showed "Updated this week" when checked on December 15, 2026. Participants are not paid for the qualifying survey. Submitted means the screener was sent, not that the person was selected.',
        'The clocks start at different moments. The payment article, also showing "Updated this week" on December 15, 2026, says a study incentive typically arrives 7 to 10 business days after the researcher confirms attendance, skipping weekends and public holidays. The referral policy times your card from when the bonus processes. The public page times it from when the research wraps.'
      ],
      bullets: [
        'Screeners are unpaid, so they do not add to the $75.',
        'Help center timing and public-page timing are not the same phrase. Wait for the email.'
      ],
      links: [
        { href: PAYMENT_HELP, label: 'How Respondent pays study incentives' },
        { href: PROJECT_STATUS, label: 'Respondent project statuses' },
        { href: '/guides/how-to-redeem-tremendous-gift-card', label: 'How to redeem a Tremendous gift card' }
      ]
    },
    {
      id: 'who-and-sharing',
      heading: 'Who qualifies, and where you can share the link',
      paragraphs: [
        'The person must be a brand-new user. Existing accounts do not qualify, and neither does a deleted account. Referring yourself, including with a second email, is prohibited. The help center says fraud systems detect that. Finishing a different study does not pay the $50 project bonus.',
        'Neither page states a fixed referral bonus for the new participant. The public FAQ describes the $50 as what you earn. Do not promise a friend an amount that FAQ does not list. Study payments must stay on the platform. The fee article, dated July 15, 2026, prohibits payment from a researcher outside Respondent. Fraud can forfeit a pending bonus or close the account.',
        'Open Settings, then Referrals. Share Respondent is the signup link. Project Referrals is a link for one study. The public page says to copy the dashboard link and share it by text, email, LinkedIn, Facebook, or a community. Share only with people who want to take part. Spam or misleading promotion is prohibited.',
        'The BonusBridge link is the general signup link, not a project link. Describe the live official page, and note that the two pages did not match on December 15, 2026.'
      ],
      bullets: [
        'New accounts only. Deleted accounts and self-referrals do not qualify.',
        'Social posts are allowed when they are genuine. Spam is not.'
      ],
      links: [
        { href: REFERRAL_POLICY, label: 'Who can be referred' },
        { href: REFER_FRIENDS, label: 'How the public page says to share' },
        { href: FEE_HELP, label: 'Off-platform payments are prohibited' },
        { href: '/disclosures', label: 'How BonusBridge vets programs' },
        { href: '/stores/respondent', label: 'Respondent store page' }
      ]
    },
    {
      id: 'friend-pay-and-missing',
      heading: 'What your friend is paid, and if your bonus is missing',
      paragraphs: [
        'Researchers set the study incentive and show it before anyone applies. Pay requires an invite plus attendance or completion.',
        'The fee article example is a $20.00 incentive paying $19.00 after a 5% fee with a $1.00 minimum. The payment article examples are $60 paying $57 and $10 paying $9. Participant terms say the fee will not exceed 5% or $1.00, whichever is higher. The referral policy does not say this fee comes out of the referral bonus.',
        'Status moves from Submitted, to Invited, to Scheduled, then Paid or Payment Sent. Payment Sent means Tremendous issued the study incentive. The referral policy uses PAID as your bonus trigger. If the labels disagree on screen, use the referral page in the account.',
        'A signup referral stays pending until the friend reaches $75 and PAID is posted. There is no deadline. If PAID has been up for more than 10 business days, contact Support. Chat runs Monday through Friday, 11:30 AM to 7:30 PM Eastern time, excluding US federal holidays. If chat is down, email support@respondent.io.',
        'The fee article tells participants to ask a tax professional about study incentives. This guide is not tax advice.'
      ],
      bullets: [
        'Study pay is the advertised incentive minus the fulfillment fee.',
        'After PAID, contact Support once 10 business days have passed.',
        'This guide is not tax advice.'
      ],
      links: [
        { href: FEE_HELP, label: 'Fulfillment fee examples' },
        { href: PAYMENT_HELP, label: 'Study payment timing' },
        { href: PARTICIPANT_TERMS, label: 'Respondent participant terms' },
        { href: PROJECT_STATUS, label: 'What each project status means' },
        { href: '/guides/how-to-get-paid-for-research-studies', label: 'How to get paid for research studies' }
      ]
    }
  ],
  table: {
    caption: 'Respondent referral rules on December 15, 2026',
    columns: ['Topic', 'Help center policy', 'Public refer-friends page'],
    rows: [
      ['Signup-style bonus', '$20 after $75 or more and status PAID', '$50 after the friend joins, verifies, and earns $75'],
      ['Time limit to reach $75', 'None. The bonus stays pending', 'Not stated as a deadline'],
      ['Cap', 'Once per new user. Project referrals: 5 per project, stated as $250 max', 'No cap'],
      ['Separate project bonus', '$50 for a specific project of $100 or more', 'Not described'],
      ['Who qualifies', 'A brand-new user. Deleted accounts and self-referrals do not', 'Someone who signs up, passes verification, and earns $75'],
      ['Bonus for the new participant', 'Not stated', 'Not stated as a dollar amount'],
      ['How you are paid', 'Tremendous virtual gift card to your primary email', 'Tremendous, the same way as study payments'],
      ['Timing', 'Within 7 to 10 business days after the bonus processes', 'Usually 7 to 10 days after the research wraps']
    ]
  },
  faqs: [
    {
      question: 'Is the Respondent referral bonus $20 or $50?',
      answer:
        'On December 15, 2026 the help center listed $20 for a signup referral and the public page listed $50 after the friend joins, verifies, and earns $75. Use the amount on your referral page that day.'
    },
    {
      question: 'Do screeners count toward the $75?',
      answer:
        'No. Participants are not paid for the qualifying survey. Only paid completed studies move the total the referral pages describe.'
    },
    {
      question: 'Is there a limit on Respondent referrals?',
      answer:
        'The public page says there is no cap. The help center allows one signup bonus per new user and at most 5 project bonuses per project. Read the rule on the link you share.'
    },
    {
      question: 'What if the referral bonus did not arrive?',
      answer:
        'Confirm a new user, $75 earned, and a PAID status. After more than 10 business days at PAID, the help center says to contact Support. There is no deadline to reach $75.'
    },
    {
      question: 'How does BonusBridge get paid?',
      answer: FTC_AFFILIATE_DISCLOSURE
    }
  ],
  related: [
    { href: '/stores/respondent', label: 'Respondent store page' },
    { href: '/categories/side-income', label: 'Side income programs' },
    { href: '/guides/user-interviews-vs-respondent', label: 'User Interviews vs Respondent' },
    { href: '/guides/user-interviews-referral-bonus', label: 'User Interviews referral bonus' },
    { href: '/guides/how-to-get-paid-for-research-studies', label: 'How to get paid for research studies' },
    { href: '/guides/how-to-redeem-tremendous-gift-card', label: 'How to redeem a Tremendous gift card' },
    { href: '/disclosures', label: 'Disclosures' }
  ],
  outbound: [{ href: requirePublicReferralUrl('respondent'), label: 'Join Respondent' }]
}
