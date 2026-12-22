/**
 * Guides added Nov 29, 2026. Dollar figures and rules come from the official
 * help pages linked in each section, read on Nov 29, 2026.
 */
import type { Guide } from '@/lib/guides'
import { requirePublicReferralUrl } from '@/lib/referral-programs'
import { FTC_AFFILIATE_DISCLOSURE } from '@/lib/site-disclaimers'

const CHECKED = '2026-11-29T17:00:00.000Z'

const UI_REFERRAL_HELP =
  'https://support.userinterviews.com/hc/en-us/articles/51535883439379-Earn-money-with-our-participant-referral-program'
const UI_PAYMENT_HELP =
  'https://support.userinterviews.com/hc/en-us/articles/51535828055699-Learn-how-and-when-you-ll-receive-your-incentive-payment'
const UI_TAX_HELP =
  'https://support.userinterviews.com/hc/en-us/articles/51531725981843-Are-study-incentives-taxable-income'
const RESPONDENT_REFERRAL_HELP =
  'https://help.respondent.io/en/articles/5464425-respondent-referral-policy-for-participants'
const RESPONDENT_PAYMENT_HELP =
  'https://help.respondent.io/en/articles/12552519-getting-paid-on-respondent-timeline-currencies-how-to-redeem'
const RESPONDENT_STATUS_HELP =
  'https://help.respondent.io/en/articles/5456442-what-is-the-status-of-my-project-for-participants'
const IRS_GIG_ECONOMY = 'https://www.irs.gov/businesses/gig-economy-tax-center'
const IRS_1099_INT = 'https://www.irs.gov/forms-pubs/about-form-1099-int'
const FDIC_BANKFIND = 'https://banks.data.fdic.gov/bankfind-suite/bankfind'
const FDIC_DEPOSIT_INSURANCE = 'https://www.fdic.gov/resources/deposit-insurance'
const CFPB_REPORTING_COMPANIES =
  'https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/consumer-reporting-companies/companies-list/'
const CHIME_REFERRAL_HELP = 'https://help.chime.com/what-is-chimes-standard-referral-program-eca42e30'

export const paidResearchStudiesGuide: Guide = {
  slug: 'how-to-get-paid-for-research-studies',
  metaTitle: 'How to Get Paid for Research Studies | BonusBridge',
  h1: 'How to get paid for research studies',
  description:
    'How paid user research studies work in the US: screeners, selection, incentives, fees, payout timing, taxes, and how to spot fake study offers.',
  publishedAt: CHECKED,
  updatedAt: CHECKED,
  sections: [
    {
      id: 'how-it-works',
      heading: 'How paid research studies work',
      paragraphs: [
        'Companies pay people to test apps, talk through how they shop or work, and react to new product ideas. They usually find those people through a research panel. You join the panel for free, fill in a profile, and apply to studies that match you. A researcher then picks who takes part.',
        'The money is called an incentive. It is set by the researcher, and it is shown before you apply. A short online task may pay a few dollars. A one hour video interview with a specialist, such as a nurse, an IT buyer, or a small business owner, can pay much more. No panel promises a steady income, because every study is a separate selection.',
        'This guide uses two panels as examples because their help centers publish clear rules: User Interviews and Respondent. Everything below was checked against their official help pages on Nov 29, 2026.'
      ],
      bullets: [
        'Joining a legitimate panel is free. You should never pay to take part.',
        'The incentive is shown before you apply, so you can skip studies that are not worth your time.',
        'Being selected is never guaranteed. Researchers pick people who match their screener.'
      ],
      links: [
        { href: '/categories/side-income', label: 'Side income programs on BonusBridge' },
        { href: '/guides/user-interviews-referral-bonus', label: 'User Interviews referral bonus' },
        { href: '/guides/user-interviews-vs-respondent', label: 'User Interviews vs Respondent' }
      ]
    },
    {
      id: 'screeners',
      heading: 'Screeners: the unpaid step before every study',
      paragraphs: [
        'Almost every study starts with a screener. It is a short survey that checks whether you fit the people the researcher needs. Screeners are unpaid. Respondent’s help center says plainly that participants are not paid to take the qualifying survey, and a submitted screener only means the researcher can see your answers. User Interviews says the same thing in its referral rules: completing the screener alone does not count.',
        'Answer screeners honestly. Researchers ask follow up questions in the session, and panels remove accounts that lie about their job, age, or the tools they use. Honest answers also save you time, because you are only invited to studies you can actually finish.',
        'A complete profile helps. Panels match studies on job title, industry, devices, and household details. People with specific work experience tend to see higher paying studies, because those participants are harder for researchers to find.'
      ],
      bullets: [
        'Screener: unpaid, usually a few minutes.',
        'Invite or selection: the researcher chooses you and you book a time.',
        'Session: you attend or complete the task. This is the step that earns the incentive.',
        'Payout: released after the researcher confirms you took part.'
      ],
      links: [
        { href: RESPONDENT_STATUS_HELP, label: 'Respondent project statuses' },
        { href: UI_REFERRAL_HELP, label: 'User Interviews screener rules' }
      ]
    },
    {
      id: 'getting-paid',
      heading: 'How and when you get paid',
      paragraphs: [
        'On Respondent, incentives are listed and paid in USD. A fulfillment fee of 5% is taken from each incentive, with a $1 minimum, so a $60 study pays $57 and a $10 study pays $9. Payment arrives as a Tremendous virtual gift card, typically 7 to 10 business days after the researcher confirms attendance. You then pick a gift card or prepaid option in the Tremendous email.',
        'On User Interviews, who pays depends on the study. When User Interviews distributes the incentive, you redeem a choice of dozens of digital gift cards through Tremendous. When the researcher pays directly, the payment type is listed on the study page and can be cash, PayPal, a gift card, or something else. Researchers have up to 10 business days after a session to release payment.',
        'Neither panel holds a cash balance for you to withdraw. If you need a cash like option, the User Interviews help center points to a prepaid Visa in Tremendous as the closest choice.'
      ],
      bullets: [
        'Respondent fee: 5% of the incentive, $1 minimum. Checked Nov 29, 2026.',
        'Respondent timing: about 7 to 10 business days after attendance is confirmed.',
        'User Interviews timing: up to 10 business days for the researcher to release payment.',
        'Always redeem in the right currency. User Interviews says incentives redeemed in the wrong currency cannot be reissued.'
      ],
      links: [
        { href: RESPONDENT_PAYMENT_HELP, label: 'Getting paid on Respondent' },
        { href: UI_PAYMENT_HELP, label: 'User Interviews incentive payments' }
      ]
    },
    {
      id: 'taxes',
      heading: 'Taxes on study incentives',
      paragraphs: [
        'Study incentives are income. The IRS gig economy tax center says income from this kind of work is taxable even if you do not receive a tax form for it. Keep a simple list of each study, the date, and the amount.',
        'User Interviews says that once its payments to a US participant reach $600 in a calendar year, you will be asked for a W-9 in Tremendous and will get a 1099 by January 31. It also says an incentive counts as income when it is issued, not when you redeem the gift card. Respondent’s help center suggests tracking the full advertised incentive for tax records and asking a tax professional about your situation.'
      ],
      bullets: [
        'Track every payout, even small gift cards.',
        'A 1099 from a panel is a record, not the rule for whether income is taxable.',
        'Ask a tax professional if your study income grows into a real side business.'
      ],
      links: [
        { href: IRS_GIG_ECONOMY, label: 'IRS gig economy tax center' },
        { href: UI_TAX_HELP, label: 'User Interviews tax FAQ' }
      ]
    },
    {
      id: 'scams',
      heading: 'How to spot a fake study offer',
      paragraphs: [
        'Real panels pay through the platform. Respondent forbids accepting payment from researchers outside its platform and terminates accounts that do. A message that asks you to move to a private chat, pay a fee, buy equipment, or share bank logins is not a research study.',
        'Be careful with any offer that pays a large amount for a tiny task, that arrives from a stranger on social media, or that asks for your Social Security number before you have been selected. A legitimate panel asks for tax details only through its tax process, after you reach its reporting threshold.'
      ],
      bullets: [
        'Never pay to join or to receive an incentive.',
        'Keep all messages and payments inside the panel.',
        'Do not share passwords, card numbers, or bank logins with a researcher.'
      ],
      links: [{ href: '/disclosures', label: 'How BonusBridge vets programs' }]
    },
    {
      id: 'referrals',
      heading: 'Referral bonuses on research panels',
      paragraphs: [
        'Both panels also pay for referrals. The User Interviews community referral pays $10 to you and $10 to your friend after the friend is selected for and completes a first study. Respondent pays the referrer $20 once a brand new user earns $75 or more from completed studies and the payment shows as PAID. The full rules are in our comparison guide.',
        'Those Respondent help-center figures were checked Nov 29, 2026. On December 15, 2026 the public refer-friends page and the help center did not show the same signup amount. The later check is in the Respondent referral guide.',
        'BonusBridge links to both programs with our own referral links. See the disclosure at the top of this page.'
      ],
      bullets: [
        'User Interviews: $10 each after the friend completes a first study. Checked Nov 29, 2026.',
        'Respondent: $20 to the referrer after the new user earns $75 or more. Checked Nov 29, 2026.'
      ],
      links: [
        { href: '/stores/user-interviews', label: 'User Interviews on BonusBridge' },
        { href: '/stores/respondent', label: 'Respondent on BonusBridge' },
        { href: '/guides/respondent-referral-program', label: 'Respondent referral program' }
      ]
    }
  ],
  table: {
    caption: 'From signup to payout',
    columns: ['Step', 'What happens', 'Paid?'],
    rows: [
      ['Join a panel', 'Free signup and profile', 'No'],
      ['Screener', 'Short survey to check fit', 'No'],
      ['Selection', 'Researcher invites you and you book a time', 'No'],
      ['Session', 'Interview, test, or task', 'Yes, the listed incentive'],
      ['Payout', 'Released after attendance is confirmed, often as a digital gift card', 'Yes, minus any platform fee']
    ]
  },
  faqs: [
    {
      question: 'Are paid research studies legit?',
      answer:
        'Many are. Established panels such as User Interviews and Respondent publish their payment rules, pay through the platform, and never charge participants. Treat any study that asks you to pay, or to move payment off the platform, as a scam.'
    },
    {
      question: 'Do I get paid for screeners?',
      answer:
        'No. Screeners are unpaid on both panels. You earn the incentive only after you are selected and complete the study.'
    },
    {
      question: 'How long does it take to get paid?',
      answer:
        'Respondent says about 7 to 10 business days after the researcher confirms attendance. User Interviews says researchers have up to 10 business days after a session to release payment. Checked Nov 29, 2026.'
    },
    {
      question: 'Do I pay tax on research study incentives?',
      answer:
        'Incentives are income. The IRS says gig income is taxable even without a form. User Interviews sends a 1099 once its payments to you reach $600 in a year. Ask a tax professional about your own situation.'
    },
    {
      question: 'How does BonusBridge get paid?',
      answer: FTC_AFFILIATE_DISCLOSURE
    }
  ],
  related: [
    { href: '/guides/user-interviews-referral-bonus', label: 'User Interviews referral bonus' },
    { href: '/guides/respondent-referral-program', label: 'Respondent referral program' },
    { href: '/guides/user-interviews-vs-respondent', label: 'User Interviews vs Respondent' },
    { href: '/categories/side-income', label: 'Side income programs' },
    { href: '/guides/how-cashback-signup-bonuses-work', label: 'How sign-up bonuses work' }
  ],
  outbound: [
    { href: requirePublicReferralUrl('user-interviews'), label: 'Join User Interviews' },
    { href: requirePublicReferralUrl('respondent'), label: 'Join Respondent' }
  ]
}

export const userInterviewsVsRespondentGuide: Guide = {
  slug: 'user-interviews-vs-respondent',
  metaTitle: 'User Interviews vs Respondent | BonusBridge',
  h1: 'User Interviews vs Respondent',
  description:
    'User Interviews vs Respondent compared: referral bonuses, platform fees, payout methods, timing, and which paid research panel suits you. Checked Nov 29, 2026.',
  publishedAt: CHECKED,
  updatedAt: CHECKED,
  sections: [
    {
      id: 'short-answer',
      heading: 'The short answer',
      paragraphs: [
        'Both are real research panels that pay people to take part in studies. You can join both for free, and many participants do, because each study is a separate selection and more panels mean more chances to be picked.',
        'Respondent states its participant fee up front: 5% of each incentive, with a $1 minimum. User Interviews shows the incentive type on each study and, when it pays you itself, does not describe a participant fee in its payment help. Its community referral is easier to earn: one completed study by your friend.',
        'All rules below come from each company’s official help center, checked Nov 29, 2026. They can change, so read the linked page before you rely on a number.'
      ],
      bullets: [
        'Join both if you qualify. Selection is never guaranteed on either.',
        'Respondent: clear 5% fee, $1 minimum, payout by Tremendous gift card.',
        'User Interviews: payout type depends on who distributes the incentive.'
      ],
      links: [
        { href: '/guides/how-to-get-paid-for-research-studies', label: 'How paid research studies work' },
        { href: '/categories/side-income', label: 'Side income programs' }
      ]
    },
    {
      id: 'payouts',
      heading: 'Fees, payout methods, and timing',
      paragraphs: [
        'Respondent pays every incentive in USD, minus a fulfillment fee of 5% or $1, whichever is higher. A $20 study pays $19. A $300 study pays $285. The payment arrives as a Tremendous virtual gift card, usually 7 to 10 business days after the researcher confirms attendance. Your project status moves from Payment Sent to Paid when you redeem.',
        'User Interviews has two payout paths. When User Interviews distributes the incentive, the study says "choice of dozens of digital gift cards" and you redeem through Tremendous once your status shows Paid. When the researcher pays, the study lists the type, which can be cash, PayPal, a store or Visa gift card, a check, or a product, and you should expect it within 10 business days of your session.',
        'Neither panel pays straight to a bank account by default. If you need something close to cash from a User Interviews gift card, its help center points to the digital prepaid Visa option.'
      ],
      bullets: [
        'Respondent: fee 5%, $1 minimum. Timing about 7 to 10 business days after confirmation.',
        'User Interviews: researcher has up to 10 business days to release payment.',
        'Both: the incentive amount is shown before you apply.'
      ],
      links: [
        { href: RESPONDENT_PAYMENT_HELP, label: 'Respondent payout rules' },
        { href: UI_PAYMENT_HELP, label: 'User Interviews payout rules' }
      ]
    },
    {
      id: 'referral-bonuses',
      heading: 'Referral bonuses compared',
      paragraphs: [
        'User Interviews runs two two-way referral types. The community referral pays $10 to you and $10 to your friend when the friend signs up with your link, is selected, and completes a first study. A featured study referral pays $30 each when the friend completes that specific study. The friend must be a first-time signup. There is no maximum number of referrals, and User Interviews says it may change amounts or suspend the program at any time. Bonuses are paid through Tremendous.',
        'Respondent pays the referrer only. A signup referral pays $20 once the new user earns $75 or more in total incentives across completed studies and the payment status shows PAID. There is no time limit to reach $75. A project referral pays $50 when the new user completes a specific project with an incentive of $100 or more, up to 5 bonuses per project. Self-referrals and people who had an account before, even a deleted one, do not qualify. The official terms do not describe a signup bonus for the new participant.',
        'Those figures are from the help center on Nov 29, 2026. On December 15, 2026 the public refer-friends page and the help center did not show the same signup amount. Use the Respondent referral guide for that later check.'
      ],
      bullets: [
        'User Interviews community referral: $10 each, after one completed study.',
        'User Interviews featured study referral: $30 each, for that study only.',
        'Respondent signup referral: $20 to the referrer, after $75 or more is paid to the new user.',
        'Respondent project referral: $50 to the referrer, up to 5 per project.'
      ],
      links: [
        { href: UI_REFERRAL_HELP, label: 'User Interviews referral program' },
        { href: '/guides/user-interviews-referral-bonus', label: 'User Interviews referral bonus' },
        { href: '/guides/respondent-referral-program', label: 'Respondent referral program' },
        { href: RESPONDENT_REFERRAL_HELP, label: 'Respondent referral policy' }
      ]
    },
    {
      id: 'who-fits',
      heading: 'Which panel fits you',
      paragraphs: [
        'Pick User Interviews first if you want a low bar for the referral bonus and a wide mix of consumer and professional studies. One completed study by your friend triggers the two-way $10.',
        'Add Respondent if you have specialist work experience, since researchers set incentives by how hard a profile is to find, and its project referrals focus on studies paying $100 or more. Plan around the 5% fee when you compare a Respondent incentive with the same amount elsewhere.',
        'In practice, a complete profile on both panels is the best way to get invited more often. Apply only to studies you match, and answer screeners honestly.'
      ],
      bullets: [
        'Consumer and general studies: User Interviews is a good start.',
        'Specialist work experience: Respondent is worth a profile too.',
        'Either way, never pay a researcher and keep payment on the platform.'
      ],
      links: [
        { href: '/stores/user-interviews', label: 'User Interviews on BonusBridge' },
        { href: '/stores/respondent', label: 'Respondent on BonusBridge' }
      ]
    }
  ],
  table: {
    caption: 'User Interviews and Respondent side by side',
    columns: ['Topic', 'User Interviews', 'Respondent'],
    rows: [
      ['Cost to join', 'Free', 'Free'],
      ['Screeners paid?', 'No', 'No'],
      ['Participant fee', 'No participant fee described in its payment help', '5% of each incentive, $1 minimum'],
      ['Payout method', 'Tremendous digital gift cards, or the type the researcher lists', 'Tremendous virtual gift card'],
      ['Payout timing', 'Up to 10 business days after the session', 'About 7 to 10 business days after attendance is confirmed'],
      ['Referral for you', '$10 community, $30 featured study', '$20 signup, $50 project (up to 5 per project)'],
      ['Referral for your friend', '$10 community, $30 featured study', 'No signup bonus described'],
      ['Referral trigger', 'Friend completes a first study', 'Friend earns $75 or more (signup referral)']
    ]
  },
  faqs: [
    {
      question: 'Is User Interviews or Respondent better?',
      answer:
        'Neither is better for everyone. User Interviews has the easier two-way referral and varied studies. Respondent states a 5% fee up front and pays only the referrer. It takes a 5% fee with a $1 minimum. Many people join both.'
    },
    {
      question: 'Does the friend get a bonus on Respondent?',
      answer:
        'The official referral policy, checked Nov 29, 2026, describes bonuses for the referrer only: $20 for a signup referral and $50 for a project referral. It does not describe a signup bonus for the new participant.'
    },
    {
      question: 'How do I get the User Interviews $10 referral bonus?',
      answer:
        'Your friend must sign up for the first time with your link, be selected for a study, and complete it. Completing only the screener does not count. Then you both get $10 through Tremendous.'
    },
    {
      question: 'Can I use both panels at the same time?',
      answer:
        'Yes. They are separate companies. Follow each panel’s rules, keep payments on each platform, and do not take the same study twice through different panels.'
    },
    {
      question: 'How does BonusBridge get paid?',
      answer: FTC_AFFILIATE_DISCLOSURE
    }
  ],
  related: [
    { href: '/guides/user-interviews-referral-bonus', label: 'User Interviews referral bonus' },
    { href: '/guides/respondent-referral-program', label: 'Respondent referral program' },
    { href: '/guides/how-to-get-paid-for-research-studies', label: 'How to get paid for research studies' },
    { href: '/stores/user-interviews', label: 'User Interviews store page' },
    { href: '/stores/respondent', label: 'Respondent store page' }
  ],
  outbound: [
    { href: requirePublicReferralUrl('user-interviews'), label: 'Join User Interviews' },
    { href: requirePublicReferralUrl('respondent'), label: 'Join Respondent' }
  ]
}

export const bankSignupBonusGuide: Guide = {
  slug: 'bank-account-sign-up-bonus',
  metaTitle: 'How to Get a Bank Account Sign-Up Bonus | BonusBridge',
  h1: 'How to get a bank account sign-up bonus',
  description:
    'A checklist for bank and checking account sign-up bonuses: direct deposit rules, deadlines, screening reports, fees, early closing, and 1099 taxes.',
  publishedAt: CHECKED,
  updatedAt: CHECKED,
  sections: [
    {
      id: 'how-bonuses-work',
      heading: 'How checking account bonuses work',
      paragraphs: [
        'Banks and financial apps pay a cash bonus to win new customers. The deal is almost always the same: open a new account, move a certain amount of money in a certain way before a deadline, and keep the account open and in good standing until the bonus posts.',
        'The details are what decide whether you get paid. The minimum deposit, what counts as a direct deposit, the number of days you have, and who counts as a new customer all live in the offer terms. A friend’s screenshot or an old blog post is not the offer. Open the terms on the provider’s own site the day you apply.',
        'Two kinds of offers are common. A public promotion is advertised on the bank’s site to everyone. A referral bonus is paid when an existing customer invites you with a personal link. Some banks run both, and they usually cannot be combined.'
      ],
      bullets: [
        'Read the offer terms on the provider’s site, not a summary.',
        'Note the deadline in your calendar the day you open the account.',
        'Check whether you count as a new customer. Many offers exclude people who had an account recently.'
      ],
      links: [
        { href: '/guides/how-cashback-signup-bonuses-work', label: 'Sign-up bonuses versus referral links' },
        { href: '/categories/finance', label: 'Finance programs on BonusBridge' }
      ]
    },
    {
      id: 'direct-deposit',
      heading: 'What usually counts as a direct deposit',
      paragraphs: [
        'Most checking bonuses require a qualifying direct deposit. In plain terms, that is an ACH deposit from an employer, a payroll provider, or a government agency, such as a paycheck or benefits. Each provider writes its own definition, so read it closely.',
        'Peer-to-peer transfers usually do not count. Chime’s help center, for example, ties its standard referral to a single qualifying direct deposit of $200 or more within 45 days of opening the account, and points to a separate page that defines what qualifies. Moving money from your own account at another bank may or may not count, depending on the provider.',
        'At Chime, Zelle cannot arrive at all, and a bank-to-bank transfer does not qualify. The Zelle direct deposit guide lists the eligible payers and the single deposit rule.',
        'The easiest way to qualify is to change where your paycheck goes, or to split it so part lands in the new account. Most payroll systems let you set a fixed amount per account. Make sure the split meets the minimum in a single deposit if the offer requires one.'
      ],
      bullets: [
        'Usually counts: payroll, benefits, and other employer or government ACH deposits.',
        'Usually does not count: Venmo, PayPal, Cash App, Zelle, or a friend sending money.',
        'Check whether the offer needs one deposit of the minimum or a total across several.'
      ],
      links: [
        { href: CHIME_REFERRAL_HELP, label: 'Chime standard referral rules' },
        { href: '/guides/chime-referral-requirements', label: 'Chime referral requirements explained' },
        {
          href: '/guides/does-zelle-count-as-direct-deposit-for-chime',
          label: 'Does Zelle count as a Chime direct deposit?'
        }
      ]
    },
    {
      id: 'before-you-apply',
      heading: 'Checks to do before you apply',
      paragraphs: [
        'Confirm the provider is FDIC insured, or that the app names its partner bank. Many money apps are financial technology companies, not banks, and hold deposits at a partner bank. You can look up any bank in the FDIC BankFind tool. The FDIC explains that standard coverage is $250,000 per depositor, per insured bank, for each account ownership category.',
        'Expect a screening report. When you open a checking account, banks often check a consumer report about your past bank accounts, separate from your credit report. The CFPB keeps a list of the consumer reporting companies that provide these reports, and you have the right to request your own file for free once a year from each nationwide specialty company.',
        'Read the fee schedule. A monthly fee or a minimum balance rule can eat a small bonus. Look for the ways to waive the fee, which often include the same direct deposit you need for the bonus.'
      ],
      bullets: [
        'Look up the bank or partner bank in FDIC BankFind.',
        'Know that opening an account may trigger a bank account screening report.',
        'Compare the monthly fee and minimum balance with the bonus amount.'
      ],
      links: [
        { href: FDIC_BANKFIND, label: 'FDIC BankFind' },
        { href: FDIC_DEPOSIT_INSURANCE, label: 'FDIC deposit insurance' },
        { href: CFPB_REPORTING_COMPANIES, label: 'CFPB list of consumer reporting companies' }
      ]
    },
    {
      id: 'after-you-open',
      heading: 'After you open the account',
      paragraphs: [
        'Finish every step in the order the terms list them. Some offers also require you to activate a debit card. Chime, for example, requires card activation within 14 calendar days of the qualifying deposit for its standard referral.',
        'Keep the account open and in good standing until the bonus posts, and longer if the terms say so. Some offers take the bonus back, or charge an early closing fee, when you close the account within a set number of days. Keep a screenshot of the offer terms and the date you applied, in case you need to contact support.'
      ],
      bullets: [
        'Save a copy of the terms the day you apply.',
        'Track the deposit deadline and any card activation deadline.',
        'Do not close the account early if the terms include a clawback or a fee.'
      ],
      links: [{ href: '/stores/chime', label: 'Chime on BonusBridge' }]
    },
    {
      id: 'taxes',
      heading: 'Taxes on bank bonuses',
      paragraphs: [
        'A cash bank bonus is taxable income. Banks commonly report it as interest on Form 1099-INT. The IRS says payers file Form 1099-INT for each person paid at least $10 of reportable interest. Some providers report bonuses on a different form. Either way, include it on your return and keep the form with your records. The taxable referral bonus guide covers referral credits, shopping cash back, and the rule that a missing 1099 does not make income tax free.'
      ],
      bullets: [
        'Expect a 1099 in early the next year if the bonus is reportable.',
        'Report the bonus even if you do not receive a form.'
      ],
      links: [
        { href: IRS_1099_INT, label: 'IRS: About Form 1099-INT' },
        { href: '/guides/are-referral-bonuses-taxable', label: 'Are referral bonuses taxable?' }
      ]
    }
  ],
  table: {
    caption: 'Bank bonus checklist',
    columns: ['Step', 'What to check', 'Common mistake'],
    rows: [
      ['Eligibility', 'New customer rules and any lookback period', 'Applying after closing an account there recently'],
      ['Deposit', 'Minimum amount, single or total, and the deadline', 'Using a Zelle or Venmo transfer'],
      ['Card', 'Any debit card activation step and its deadline', 'Leaving the card unactivated'],
      ['Fees', 'Monthly fee, minimum balance, and how to waive them', 'Paying more in fees than the bonus'],
      ['Keep open', 'Clawback or early closing rules', 'Closing the account right after the bonus posts'],
      ['Taxes', '1099-INT or another form', 'Leaving the bonus off your return']
    ]
  },
  faqs: [
    {
      question: 'Does a Zelle or Venmo transfer count as a direct deposit?',
      answer:
        'Usually not. Most bonus terms require an ACH deposit from an employer, payroll provider, or government agency. Check the provider’s own definition before you rely on a transfer.'
    },
    {
      question: 'Do bank bonuses hurt my credit score?',
      answer:
        'Opening a checking account usually triggers a bank account screening report, which is separate from your credit report. Some banks may also check credit. The offer terms or the bank’s disclosures say what they review.'
    },
    {
      question: 'Are bank account bonuses taxable?',
      answer:
        'Yes. Banks commonly report cash bonuses as interest on Form 1099-INT. Report the bonus on your return even if you do not get a form.'
    },
    {
      question: 'How many referrals can I earn with Chime?',
      answer:
        'Chime’s standard referral program caps rewards at 10 successful referrals per calendar year. The invited friend gets $100 after the qualifying steps, and the referrer amount depends on the active offer. Checked Nov 29, 2026.'
    },
    {
      question: 'How does BonusBridge get paid?',
      answer: FTC_AFFILIATE_DISCLOSURE
    }
  ],
  related: [
    { href: '/guides/chime-referral-requirements', label: 'Chime referral requirements' },
    { href: '/guides/does-zelle-count-as-direct-deposit-for-chime', label: 'Does Zelle count as a Chime direct deposit?' },
    { href: '/guides/are-referral-bonuses-taxable', label: 'Are referral bonuses taxable?' },
    { href: '/stores/chime', label: 'Chime store page' },
    { href: '/categories/finance', label: 'Finance programs' }
  ],
  outbound: [{ href: requirePublicReferralUrl('chime'), label: 'Continue to Chime' }]
}
