/**
 * નિતી-નિયમોમાં કરવામાં આવેલ ફેરફાર — rule changes effective 01-01-2027.
 *
 * Source: the Trust's magazine "મેવાડા ઉન્નતિ" (વર્ષ-૧૪, ડીસેમ્બર-૨૦૨૬ /
 * જાન્યુઆરી-૨૦૨૭ અંક, pages 13–15), which reports the four changes resolved
 * at the General Assembly. The Gujarati paragraphs in `textGu` are
 * transcribed from that report; the English text is a plain-language summary.
 *
 * To publish a future amendment, add an entry to `ruleChanges` and update the
 * affected values in `src/data/schemes.ts`.
 */

export const ruleChangesMeta = {
  path: "/rule-changes",
  titleGu: "નિતી-નિયમોમાં કરવામાં આવેલ ફેરફાર",
  titleEn: "Changes to the Scheme Rules",
  effectiveDate: "2027-01-01",
  effectiveLabel: "01-01-2027",
  effectiveLabelGu: "તા.૦૧-૦૧-૨૦૨૭",
  effectiveLabelEn: "1 January 2027",
  effectiveStatementGu: "ઉપરોક્ત મુજબના તમામ ફેરફાર તા.૦૧-૦૧-૨૦૨૭થી લાગુ થશે",
  approvedAtGu: "સાધારણ સભા, તા. ૧૫-૧૧-૨૦૨૬",
  approvedAtEn: "General Assembly, 15 November 2026",
  approvedAtShort: "15-11-2026",
  resolutionGu:
    "આમ, ઉપરોકત મુજબના ચાર મહત્વના ફેરફાર કરવા આજની સભામાં ઠરાવવામાં આવ્યુ, જેને સર્વ સંમતિથી બહાલી આપવા ઠરાવવામાં આવ્યુ. આ ફેરફાર અંગેની જાણ તમામ સભાસદોને પત્ર દ્વારા પણ કરવામાં આવશે.",
  sourceGu: "મેવાડા ઉન્નતિ — વર્ષ-૧૪, ડીસેમ્બર-૨૦૨૬ / જાન્યુઆરી-૨૦૨૭ અંક",
  sourceEn: "As reported in the Trust magazine “Mevada Unnati”, Year 14, December 2026 – January 2027 issue.",
} as const;

export interface RuleComparison {
  labelEn: string;
  labelGu: string;
  /** `null` when this did not exist before 01-01-2027 (shown with a "New" tag, no old value) */
  before: string | null;
  after: string;
}

export interface RuleChange {
  id: "death-aid" | "membership-fee" | "corpus-fund" | "bhaichara-fund" | "widow-aid";
  titleGu: string;
  titleEn: string;
  /** Shown for comparison only: the rule stays the same (not counted as a change) */
  unchanged?: boolean;
  presentedByGu?: string;
  presentedByEn?: string;
  /** Shown on the homepage card and in the summary table */
  comparisons: RuleComparison[];
  /** One-line Gujarati summary for quick reading */
  shortGu: string;
  /** Plain-language explanation */
  pointsEn: string[];
  /** Text as reported in the magazine */
  textGu: string[];
}

export const ruleChanges: RuleChange[] = [
  {
    id: "death-aid",
    titleGu: "મૃત્યુ સહાય ફાળો",
    titleEn: "Death-aid contribution",
    presentedByGu: "મંત્રીશ્રી વિનુભાઈ એમ. મીસ્ત્રી",
    presentedByEn: "Secretary Shri Vinubhai M. Mistri",
    comparisons: [
      { labelEn: "Contribution per death", labelGu: "અવસાન દીઠ ફાળો", before: "₹50", after: "₹60" },
      { labelEn: "Paid to heirs (per member)", labelGu: "વારસદારોને ચુકવણી", before: "₹40", after: "₹45" },
    ],
    shortGu: "અવસાન દીઠ ફાળો રૂ.૫૦/-ના બદલે રૂ.૬૦/- ઉઘરાવાશે અને વારસદારોને રૂ.૪૦/-ના બદલે રૂ.૪૫/- ચુકવાશે.",
    pointsEn: [
      "Every member now pays ₹60 (earlier ₹50) for each member's death announced in the six-monthly notice.",
      "Out of each ₹60, ₹45 (earlier ₹40) goes to the heirs of the deceased member.",
      "This is the first change in 25 years — the amount had stayed the same since the Trust began.",
      "With about 6,800 members today, the heirs of a deceased member can receive about ₹3,06,000.",
    ],
    textGu: [
      "મૃત્યુ સહાય ફાળો તથા સભાસદ ફીમાં સુધારા બાબતે વિસ્તૃત સમજણ આપતા મંત્રીશ્રી વિનુભાઈ એમ. મીસ્ત્રીએ જણાવ્યુ કે, ટ્રસ્ટની શરૂઆતથી આજદિન સુધી આપણા મૃત્યુ સહાય ફાળા તરીકે અવસાન દીઠ રૂ.૫૦/- ઉઘરાવવામાં આવે છે, અને રૂ.૪૦/- ચુકવવામાં આવે છે. ૨૫ વર્ષથી તેમાં કોઈ ફેરફાર કરેલ નથી. પરંતુ હવે પછી મૃત્યુ સહાય ફાળામાં માત્ર રૂ.૧૦/- જેટલો નજીવો વધારો કરવામાં આવે છે, એટલે હવેથી મૃત્યુ સહાય ફાળા પેટે અવસાન દીઠ રૂ.૬૦/- ઉઘરાવવામાં આવશે અને રૂ.૪૫/- મૃત્યુ સહાય પેટે ચુકવવામાં આવશે. હાલમાં સભ્ય સંખ્યા ૬૮૦૦ જેટલી છે, જેથી મૃતકના વારસદારોને રૂ.૩,૦૬,૦૦૦/- સહાય ચુકવી શકાશે.",
    ],
  },
  {
    id: "membership-fee",
    titleGu: "સભાસદ ફી",
    titleEn: "Membership entry fee",
    presentedByGu: "મંત્રીશ્રી વિનુભાઈ એમ. મીસ્ત્રી",
    presentedByEn: "Secretary Shri Vinubhai M. Mistri",
    comparisons: [{ labelEn: "Age slabs", labelGu: "ફીના સ્લેબ", before: "4 slabs", after: "3 slabs" }],
    shortGu: "ચાર સ્લેબના બદલે હવે ત્રણ સ્લેબ : ૧૮–૩૦ વર્ષ રૂ.૩૦૦૦/-, ૩૦–૪૦ વર્ષ રૂ.૪૦૦૦/-, ૪૦–૫૦ વર્ષ રૂ.૫૦૦૦/-.",
    pointsEn: [
      "Anyone of the Ghanghar Mevada Suthar Samaj aged 18 to 50 can still become a member.",
      "The entry fee is now charged in three age slabs instead of four: 18–30 years ₹3,000 · above 30 up to 40 years ₹4,000 · above 40 up to 50 years ₹5,000.",
      "The fee amounts themselves are not changed — only the age slabs are regrouped, so the earlier ₹2,000 slab (18–25 years) no longer applies.",
    ],
    textGu: [
      "સામાજીક સુરક્ષા યોજનામાં ૧૮ થી ૫૦ વર્ષ સુધીના ઘાનઘાર મેવાડા સુથાર સમાજના કોઈ પણ વ્યક્તિ સભાસદ બની શકે છે, જેમાં હાલમાં જે સભ્ય ફી રાખેલ છે, તેમાં નીચે મુજબ ફેરફાર કરવામાં આવ્યો.",
      "સભાસદ ફીમાં કોઈ ફેરફાર કરેલ નથી, ફક્ત તેના સ્લેબમાં ફેરફાર કરેલ છે. અગાઉ ચાર સ્લેબ હતા તે તેની જગ્યાએ હવે ત્રણ સ્લેબ મુજબ ફી લેવામાં આવશે.",
      "આમ ઉપરોકત મુજબ ફેરફાર કરવા મંત્રીશ્રીએ સભાસદોને જાણ કરી અને કરેલ ફેરફારને હાજર સભાસદોએ હાથ ઉંચો કરી મંજુર રાખવા બહાલી આપી.",
    ],
  },
  {
    id: "corpus-fund",
    unchanged: true,
    titleGu: "કોરપસ ફંડ (વિધવા સહાય)",
    titleEn: "Corpus fund for active members",
    comparisons: [
      { labelEn: "Total taken after an active member's death", labelGu: "હયાત સભ્યના અવસાન બાદ કુલ", before: "₹15,000", after: "₹15,000" },
    ],
    shortGu: "હયાત સભ્યના અવસાન બાદ તેઓને ચુકવવાની થતી મૃત્યુ સહાયની રકમમાંથી રૂા.૧૫૦૦૦/- કોરપસ ફંડ (વિધવા સહાય) કપાત કરવામાં આવશે.",
    pointsEn: [
      "For active members (members who have not retired) nothing changes.",
      "After an active member's death, ₹15,000 is deducted as corpus fund (widow assistance) from the death-aid amount payable to the heirs.",
      "The ₹10,000 Brotherhood Fund does not apply to active members — it is taken only from retired members (see the next rule).",
      "The corpus fund is used for the Trust's destitute widow assistance.",
    ],
    textGu: [
      "હયાત સભ્યના અવસાન બાદ તેઓને ચુકવવાની થતી મૃત્યુ સહાયની રકમમાંથી રૂા.૧૫૦૦૦/- કોરપસ ફંડ (વિધવા સહાય) કપાત કરવામાં આવશે.",
    ],
  },
  {
    id: "bhaichara-fund",
    titleGu: "ભાઈચારા ફંડ",
    titleEn: "Brotherhood Fund for retired members",
    presentedByGu: "પ્રમુખશ્રી ડો. શંકરભાઈ કે. મેવાડા",
    presentedByEn: "President Dr. Shankarbhai K. Mevada",
    comparisons: [
      { labelEn: "Taken after a retired member's death", labelGu: "રીટાયર્ડ સભાસદના અવસાન બાદ", before: null, after: "₹25,000" },
    ],
    shortGu: "રીટાયર્ડ થનાર સભાસદ પાસેથી રૂ.૧૫,૦૦૦/- કોરપસ ફંડ તથા રૂ.૧૦,૦૦૦/- ભાઈચારા ફંડ એમ કુલ રૂ.૨૫,૦૦૦/- એક જ વખત લેવામાં આવશે.",
    pointsEn: [
      "Members who complete 25 years of membership (“retired” members) do not pay the death-aid contribution from June 2027 — the Trust pays it on their behalf.",
      "So that the Trust can keep running for the future, a Brotherhood Fund of ₹10,000 is taken — only once, not every year as some similar trusts do.",
      "At present ₹15,000 is taken as corpus fund (widow assistance) when a member passes away. For retired members it will be ₹15,000 corpus fund + ₹10,000 Brotherhood Fund = ₹25,000, received after the member's passing.",
      "The Brotherhood Fund applies only to retired members.",
    ],
    textGu: [
      "ભાઈચારા ફંડ વિશે વિસ્તૃત સમજણ આપતા પ્રમુખશ્રી ડો. શંકરભાઈ કે. મેવાડાએ જણાવ્યુ કે, રીટાયર્ડ થનાર સભ્યએ જુન-૨૦૨૭થી મૃત્યુ સહાય ફાળો ભરવાનો થતો નથી અને તેઓ વતી ટ્રસ્ટ ફાળો ભોગવશે તેથી ભવિષ્યમાં સંસ્થા શાશ્વત રીતે ચાલતી રહે તે સારૂ ભાઈચારા ફંડ લેવુ યથાયોગ્ય છે. સમાન હેતુ ધરાવતી અન્ય સમાજની સંસ્થાઓ દ્વારા વાર્ષિક ધોરણે આ ફંડ ઉઘરાવવામાં આવે છે, આપણે તેમ ન કરતા એક જ વખત ભાઈચારા ફંડ ઉઘરાવવાનુ છે.",
      "હાલમાં અવસાન પામતા સભાસદો પાસેથી રૂ.૧૫૦૦૦/- કોરપસ ફંડ (વિધવા સહાય) પેટે લેવામાં આવે છે, તેથી જે સભ્યો રીટાયર્ડ થશે તેઓ પાસેથી રૂ.૧૫૦૦૦/- કોરપસ ફંડ તથા રૂ.૧૦૦૦૦/- ભાઈચારા ફંડ લેવામાં આવશે, એટલેકે રીટાયર્ડ થનાર સભ્યના અવસાન બાદ તેઓ દ્વારા રૂ.૨૫૦૦૦/- સહાય પ્રાપ્ત થશે. (આ ભાઈચારા ફંડ માત્ર રીટાયર્ડ થતા સભાસદો પાસેથી જ લેવામાં આવશે.)",
      "આમ ઉપરોકત મુજબ ફેરફાર કરવા પ્રમુખશ્રીએ સભાસદોને જાણ કરી અને કરેલ ફેરફારને હાજર સભાસદોએ હાથ ઉંચો કરી મંજુર રાખવા બહાલી આપી.",
    ],
  },
  {
    id: "widow-aid",
    titleGu: "નિરાધાર વિધવા સહાય",
    titleEn: "Destitute widow assistance",
    presentedByGu: "ઉપપ્રમુખશ્રી અમૃતભાઈ પી. મેવાડા (લક્ષ્મીપુરા)",
    presentedByEn: "Vice President Shri Amrutbhai P. Mevada (Laxmipura)",
    comparisons: [{ labelEn: "Annual assistance", labelGu: "વાર્ષિક સહાય", before: "₹15,000", after: "₹12,000" }],
    shortGu: "નિરાધાર વિધવા ભાઈ-બહેનોને વાર્ષિક રૂ.૧૫,૦૦૦/-ના બદલે હવે રૂ.૧૨,૦૦૦/- સહાય ચુકવવામાં આવશે.",
    pointsEn: [
      "Since 2007 the Trust has paid annual assistance to destitute widowed brothers and sisters of the community.",
      "About ₹82 lakh has been paid so far, from the corpus fund received from the heirs of deceased members.",
      "Today about 70 beneficiaries receive ₹15,000 each — ₹10,50,000 a year — and the number may grow.",
      "As the fund received has reduced, the assistance will be ₹12,000 a year so that this welfare work can continue without interruption.",
    ],
    textGu: [
      "શ્રી મેવાડા સુથાર સમાજ વેલફેર ટ્રસ્ટ, પાલનપુર દ્વારા સમાજના નિરાધાર વિધવા ભાઈ-બહેનોને વાર્ષિક રૂ.૧૫,૦૦૦/- સહાય ચુકવવામાં આવે છે. આ સહાય વર્ષ ૨૦૦૭થી શરૂ કરવામાં આવેલ હતી જેમાં અત્યાર સુધી રૂપિયા બ્યાસી લાખ જેટલી સહાય ચુકવવામાં આવેલ છે, જે આપણા સભાસદોના અવસાન બાદ તેઓના વારસદારો દ્વારા પ્રાપ્ત થયેલ આર્થિક સહાય ફંડમાંથી ચુકવવામાં આવે છે.",
      "હાલમાં વર્ષે રૂ.૧૦,૫૦,૦૦૦/- સહાય ચુકવવામાં આવે છે, હાલમાં ૭૦ જેટલા સભ્યોને આ વિધવા સહાય ચુકવવામાં આવે છે, અને આ સંખ્યા વધી પણ શકે છે, જેથી આપણુ આ કલ્યાણકારી કાર્ય અવિરત ચાલતુ રહે તેવા શુભ આશયથી પ્રાપ્ત થતાં ફંડમાં ઘટાડો થવાથી વાર્ષિક રૂ.૧૨૦૦૦/- સહાય ચુકવવામાં આવશે.",
      "આમ ઉપરોકત મુજબ ફેરફાર કરવા ઉપપ્રમુખશ્રી અમૃતભાઈ પી. મેવાડા (લક્ષ્મીપુરા)એ સભાસદોને જાણ કરી અને કરેલ ફેરફારને હાજર સભાસદોએ હાથ ઉંચો કરી મંજુર રાખવા બહાલી આપી.",
    ],
  },
];

/** Entry-fee slabs before and after 01-01-2027, as printed in the report. */
export const feeSlabsBefore = [
  { serial: "૧", age: "૧૮ થી ૨૫ વર્ષ સુધી", ageEn: "18 – 25 years", fee: "રૂ.૨૦૦૦/-" },
  { serial: "૨", age: "૨૫ વર્ષથી વધુ અને ૩૫ વર્ષ સુધી", ageEn: "Above 25 – 35 years", fee: "રૂ.૩૦૦૦/-" },
  { serial: "૩", age: "૩૫ વર્ષથી વધુ અને ૪૫ વર્ષ સુધી", ageEn: "Above 35 – 45 years", fee: "રૂ.૪૦૦૦/-" },
  { serial: "૪", age: "૪૫ વર્ષથી વધુ અને ૫૦ વર્ષ સુધી", ageEn: "Above 45 – 50 years", fee: "રૂ.૫૦૦૦/-" },
];

/** Rows of the at-a-glance "before / after" table. */
export const ruleChangeSummary: (RuleComparison & { changeId: RuleChange["id"] })[] = [
  { changeId: "death-aid", labelEn: "Contribution per death", labelGu: "અવસાન દીઠ મૃત્યુ સહાય ફાળો", before: "₹50", after: "₹60" },
  { changeId: "death-aid", labelEn: "Paid to heirs, per member", labelGu: "વારસદારોને ચુકવવાની રકમ", before: "₹40", after: "₹45" },
  { changeId: "membership-fee", labelEn: "Entry-fee age slabs", labelGu: "સભાસદ ફીના સ્લેબ", before: "4 slabs (₹2,000 – ₹5,000)", after: "3 slabs (₹3,000 – ₹5,000)" },
  { changeId: "corpus-fund", labelEn: "Total taken after an active member's death", labelGu: "હયાત સભ્યના અવસાન બાદ કુલ (કોરપસ ફંડ)", before: "₹15,000", after: "₹15,000" },
  { changeId: "bhaichara-fund", labelEn: "Brotherhood Fund (retired members only)", labelGu: "ભાઈચારા ફંડ (માત્ર રીટાયર્ડ સભાસદો)", before: null, after: "₹10,000 once" },
  { changeId: "bhaichara-fund", labelEn: "Total taken after a retired member's death", labelGu: "રીટાયર્ડ સભાસદના અવસાન બાદ કુલ", before: null, after: "₹25,000" },
  { changeId: "widow-aid", labelEn: "Destitute widow assistance, per year", labelGu: "નિરાધાર વિધવા સહાય (વાર્ષિક)", before: "₹15,000", after: "₹12,000" },
];

/** Only the rules that actually change (excludes items shown for comparison). */
export const changedRules = ruleChanges.filter((c) => !c.unchanged);

export function getRuleChange(id: RuleChange["id"]) {
  return ruleChanges.find((c) => c.id === id)!;
}
