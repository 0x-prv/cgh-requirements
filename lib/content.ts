// All requirement text comes from the hospital's printed slips.
// "printed" = exact wording on the slip (English). "tl" = plain Filipino explanation.

export type Lang = "tl" | "en";
export type Text = { tl: string; en: string };

export type Doc = {
  id: string;
  name: string; // document name as printed (bold part on the slip)
  printed: string; // rest of the printed line
  tl: string; // Filipino explanation
  firstFour?: boolean;
};

export type Step = {
  place: string; // where to go
  text: Text;
};

export type Requirement = {
  slug: "out-patient" | "in-patient" | "promissory-note";
  title: Text;
  who: Text;
  printedTitle: string;
  programs?: string[];
  docs: Doc[];
  steps?: Step[];
  notes?: Text[];
  form: string;
};

export const HOSPITAL = "Chinese General Hospital";

export const PROGRAMS = ["PCSO", "DSWD", "MALACAÑANG", "OVP", "DOH-MAIP"];

export const outPatient: Requirement = {
  slug: "out-patient",
  title: { tl: "Out-patient", en: "Out-patient" },
  who: {
    tl: "Para sa pasyenteng HINDI naka-admit (check-up, laboratoryo, gamot, dialysis, chemo, radiation).",
    en: "For patients who are NOT admitted (check-up, laboratory, medicine, dialysis, chemo, radiation).",
  },
  printedTitle: "Out-Patient Requirements in Applying Government Assistance",
  programs: PROGRAMS,
  docs: [
    {
      id: "op-abstract",
      name: "Medical Abstract or Medical Certificate",
      printed: "with diagnosis issued by the doctor with signature and license number",
      tl: "May diagnosis, pirma at license number ng doktor.",
      firstFour: true,
    },
    {
      id: "op-request",
      name: "Medical Request or Prescription",
      printed: "Medical Request for diagnostic procedure or Prescription for medicine issued by doctor",
      tl: "Request ng doktor para sa test, o reseta para sa gamot.",
      firstFour: true,
    },
    {
      id: "op-protocol",
      name: "Treatment Protocol",
      printed: "issued by doctor (for dialysis, chemotherapy, radiation)",
      tl: "Galing sa doktor. Para lang sa dialysis, chemotherapy o radiation.",
      firstFour: true,
    },
    {
      id: "op-indigency",
      name: "Indigency",
      printed: "of patient and immediate relative",
      tl: "Ng pasyente at ng malapit na kamag-anak.",
      firstFour: true,
    },
    {
      id: "op-id",
      name: "Photocopy of Government ID",
      printed: "(Patient and relative)",
      tl: "Photocopy ng ID ng pasyente at ng kamag-anak.",
    },
    {
      id: "op-quotation",
      name: "Official Quotation",
      printed: "",
      tl: "Makukuha mo ito pagkatapos ng Hakbang 1 at 2.",
    },
    {
      id: "op-certificate",
      name: "Certificate of non-availability",
      printed: "from the Government Hospital or certificate issued by CGHMC signed by the doctor",
      tl: "Galing sa government hospital, o certificate ng CGHMC na pirmado ng doktor.",
    },
    {
      id: "op-casestudy",
      name: "Social Case Study Report",
      printed: "from your Municipal Social Worker Office",
      tl: "Galing sa social worker office ng inyong munisipyo o lungsod.",
    },
  ],
  steps: [
    {
      place: "Window 3",
      text: {
        tl: "Ibigay ang unang 4 na dokumento. Dito ka kukuha ng quotation.",
        en: "Submit the first 4 listed documents to get the quotation.",
      },
    },
    {
      place: "Window 3",
      text: {
        tl: "Kapag tapos na ng ancillary ang quotation, bumalik dito para kunin ang Social Worker Referral Slip.",
        en: "When the quotation is done by the ancillary, go back to get the Social Worker Referral Slip.",
      },
    },
    {
      place: "Hospital Social Service Office",
      text: {
        tl: "Dalhin ang Referral Slip para sa interview. Dito mo makukuha ang referral letter o social case study report.",
        en: "Bring the Referral Slip for an interview to get the referral letter or social case study report.",
      },
    },
  ],
  form: "ACCT/CCS-SD/FO-09 Rev.0 September 16, 2024",
};

export const inPatient: Requirement = {
  slug: "in-patient",
  title: { tl: "In-patient", en: "In-patient" },
  who: {
    tl: "Para sa pasyenteng NAKA-ADMIT sa ospital.",
    en: "For patients who are ADMITTED in the hospital.",
  },
  printedTitle: "In-Patient Requirements in Applying Government Assistance",
  programs: PROGRAMS,
  docs: [
    {
      id: "ip-abstract",
      name: "Updated Medical Abstract",
      printed: "with diagnosis, signature and license number of the physician",
      tl: "Bago o updated, may diagnosis, pirma at license number ng doktor.",
      firstFour: true,
    },
    {
      id: "ip-indigency",
      name: "Indigency",
      printed: "of patient and immediate relative",
      tl: "Ng pasyente at ng malapit na kamag-anak.",
      firstFour: true,
    },
    {
      id: "ip-id",
      name: "Photocopy of Government ID",
      printed: "(Patient and relative)",
      tl: "Photocopy ng ID ng pasyente at ng kamag-anak.",
      firstFour: true,
    },
    {
      id: "ip-authorization",
      name: "Authorization letter",
      printed: "from patient",
      tl: "Sulat ng pasyente na pinapayagan ang kamag-anak na mag-asikaso.",
      firstFour: true,
    },
    {
      id: "ip-certificate",
      name: "Certification",
      printed: "from the Government Hospital or certificate issued by CGHMC signed by the physician",
      tl: "Galing sa government hospital, o certificate ng CGHMC na pirmado ng doktor.",
    },
    {
      id: "ip-casestudy",
      name: "Social Case Study Report",
      printed:
        "from your Municipal Social Worker Office (proceed to Social Worker first and request a referral for LGU)",
      tl: "Galing sa social worker office ng inyong munisipyo. Pumunta muna sa Social Worker at humingi ng referral para sa LGU.",
    },
  ],
  steps: [
    {
      place: "Window 3",
      text: {
        tl: "Ibigay ang unang 4 na dokumento. Bibigyan ka ng Social Worker Referral Slip.",
        en: "Submit the first 4 listed documents to get the Social Worker Referral Slip.",
      },
    },
    {
      place: "Hospital Social Service Office",
      text: {
        tl: "Dalhin ang Referral Slip para sa interview. Dito mo makukuha ang referral letter o social case study report.",
        en: "Proceed for an interview to get the referral letter or social case study report.",
      },
    },
    {
      place: "Window 3",
      text: {
        tl: "Bumalik dito para kunin ang final bill.",
        en: "Go back to get the final bill.",
      },
    },
  ],
  form: "ACCT/CCS-SD/FO-08 Rev.3 September 16, 2024",
};

export const promissory: Requirement = {
  slug: "promissory-note",
  title: { tl: "Promissory Note", en: "Promissory Note" },
  who: {
    tl: "Para sa natitirang balanse na babayaran mo sa ibang araw. May collateral na TCT (titulo ng lupa) o PDC (post-dated check).",
    en: "For a remaining balance you will pay later, with collateral: TCT (land title) or PDC (post-dated check).",
  },
  printedTitle: "Requirements for Promissory Note with collateral TCT or PDC",
  docs: [
    {
      id: "pn-billing",
      name: "Proof of billing",
      printed: "(Meralco, Water Bill, Credit Card statement of account).",
      tl: "Bill ng Meralco, tubig, o credit card statement.",
    },
    {
      id: "pn-id",
      name: "(2) valid ID of Promissor",
      printed: "",
      tl: "Dalawang valid ID ng taong mangangako na magbabayad (promissor).",
    },
    {
      id: "pn-barangay",
      name: "Barangay Clearance",
      printed: "",
      tl: "Galing sa inyong barangay.",
    },
    {
      id: "pn-contact",
      name: "Contact number",
      printed: "(Residence or Office)",
      tl: "Numero ng bahay o opisina.",
    },
    {
      id: "pn-collateral",
      name: "Original Land Title and/or Post Dated Check",
      printed: "",
      tl: "Orihinal na titulo ng lupa, at/o post-dated check.",
    },
    {
      id: "pn-income",
      name: "Certificate of employment or other source of income",
      printed: "",
      tl: "Patunay ng trabaho o ibang pinagkakakitaan.",
    },
    {
      id: "pn-taxdec",
      name: "Tax Declaration",
      printed: "(for collateral of Land Title only)",
      tl: "Kailangan lang kung titulo ng lupa ang collateral.",
    },
    {
      id: "pn-taxclear",
      name: "Tax Clearance",
      printed: "(for collateral of Land Title only)",
      tl: "Kailangan lang kung titulo ng lupa ang collateral.",
    },
  ],
  notes: [
    {
      tl: "Ang promissory note ay aaprubahan pa ng Management (Subject for approval of the Management).",
      en: "Subject for approval of the Management.",
    },
  ],
  form: "ACCT/CCS-SD/FO-07 Rev.1 March 5, 2021",
};

export const ALL = [outPatient, inPatient, promissory];

export const ui = {
  subtitle: {
    tl: "Mga requirements sa paghingi ng tulong pinansyal",
    en: "Requirements for financial assistance",
  },
  pick: { tl: "Ano ang kailangan mo?", en: "What do you need?" },
  outDesc: { tl: "Hindi naka-admit ang pasyente", en: "Patient is not admitted" },
  inDesc: { tl: "Naka-admit ang pasyente", en: "Patient is admitted" },
  pnDesc: {
    tl: "Para sa balanseng babayaran sa ibang araw",
    en: "For a balance to be paid later",
  },
  programs: { tl: "Tulong na pwedeng applyan", en: "Government assistance" },
  programsHint: {
    tl: "Sasabihin sa Window 3 kung alin ang para sa iyo.",
    en: "Window 3 will tell you which applies to you.",
  },
  docs: { tl: "Mga dokumentong dadalhin", en: "Documents to bring" },
  docsHint: {
    tl: "I-tap ang dokumento kapag hawak mo na.",
    en: "Tap a document once you have it.",
  },
  have: { tl: "hawak mo na", en: "ready" },
  of: { tl: "sa", en: "of" },
  reset: { tl: "Alisin lahat ng check", en: "Clear all checks" },
  firstFour: { tl: "Unang ibigay sa Window 3", en: "Submit first at Window 3" },
  steps: { tl: "Saan pupunta, sunod-sunod", en: "Where to go, step by step" },
  step: { tl: "Hakbang", en: "Step" },
  slipTitle: {
    tl: "Ano ang Social Worker Referral Slip?",
    en: "What is the Social Worker Referral Slip?",
  },
  slipBody: {
    tl: "Ito ay papel na ibibigay sa iyo ng Window 3 (Credit and Collection Section). Dadalhin mo ito sa Social Service Office. Hindi mo ito pupunan.",
    en: "Window 3 (Credit and Collection Section) gives you this slip. Bring it to the Social Service Office. You do not fill it in.",
  },
  note: { tl: "Paalala", en: "Note" },
  ask: {
    tl: "May hindi malinaw? Magtanong sa Window 3.",
    en: "Something unclear? Ask at Window 3.",
  },
  basedOn: { tl: "Batay sa form", en: "Based on form" },
  back: { tl: "Bumalik", en: "Back" },
  textSize: { tl: "Laki ng letra", en: "Text size" },
  langSwitch: { tl: "English", en: "Tagalog" },
} satisfies Record<string, Text>;
