import type { LawDefinition, LawMeta, LawSectionEntry } from './types';
import {
  CPC_RULES_PART_1,
  CH_R_1_5,
  CH_R_6_10,
  CH_R_11_15,
  CH_R_16_20,
  CH_R_21,
  CH_R_22_30,
  CH_R_31_40,
  CH_R_41_51,
} from './cpcRulesPart1';
import { CPC_RULES_PART_2 } from './cpcRulesPart2';
import { CPC_RULES_PART_3 } from './cpcRulesPart3';
import { CPC_EXTRA_SECTIONS, C_SEC_FULL } from './cpcExtraSections';

export const CPC_META: LawMeta = {
  id: 'cpc',
  nameBn: 'দেওয়ানী কার্যবিধি, ১৯০৮',
  nameEn: 'The Code of Civil Procedure, 1908',
  shortName: 'দেওয়ানী কার্যবিধি',
  actNumber: '১৯০৮ সালের ৫নং আইন',
  category: 'পদ্ধতিগত আইন',
  pdfPath: '/assets/aistudio/CPC_6ae6c5d6.pdf',
  pageCount: 7,
  totalSectionsLabel: '১৫৮টি ধারা, ৫১টি আদেশ ও ৬০৪টি বিধি',
  summary:
    'দেওয়ানী কার্যবিধি একটি পদ্ধতিগত আইন (Procedural Law)। স্বত্বের মামলাকে দেওয়ানী মামলা বলে, যা আরজি (Plaint) দাখিলের মাধ্যমে শুরু হয়।',
  structureNotes: [
    'প্রথম কোডিফাইড: ১৮৫৯ সালে। প্রকাশ: ২১শে মার্চ ১৯০৮; কার্যকর: ১লা জানুয়ারি ১৯০৯।',
    'মোট গঠন: ১১টি অধ্যায়, ১৫৮টি ধারা, ৫টি তফসিল ও ৫১টি আদেশ।',
    '২০টি রিভিশনের বিধান রয়েছে (সোর্স নোট অনুযায়ী)।',
    'সর্বাধিক বিধির আদেশ: আদেশ ২১ (ডিক্রি জারি — ১০৩টি বিধি), আদেশ ৫ (সমন জারি — ৩১টি বিধি)।',
    'গুরুত্বপূর্ণ জরিমানা/খরচ: মিথ্যা দাবি (ধারা ৩৫ক — ২০,০০০ টাকা), বিলম্বে জবাব (ধারা ৩৫খ — ২,০০০/৩,০০০ টাকা), সাধারণ সুদ (ধারা ৩৪ — ৬%)।',
    'গুরুত্বপূর্ণ তামাদি: একতরফা ডিক্রি রদ (আদেশ ৯ বিধি ১৩ — ৩০ দিন), চূড়ান্ত শুনানির তারিখ (আদেশ ১৪ বিধি ৮ — ১২০ দিন)।',
    'সকল বিধি সংযুক্ত: মূল PDF-এর ৫০টি বিধির পাশাপাশি প্রথম তফসিলের আদেশ ১–৫১ এর সকল বিধি মূল আইন অনুযায়ী যুক্ত করা হয়েছে।',
  ],
  memoryTips: [
    'মামলা দায়ের থেকে রায়: আরজি (ধারা ২৬ / আদেশ ৭) → সমন (ধারা ২৭ / আদেশ ৫) → লিখিত জবাব (আদেশ ৮) → বিচার্য বিষয় গঠন (আদেশ ১৪) → শুনানি (আদেশ ১৮) → রায় ও ডিক্রি (আদেশ ২০)।',
    'গুরুত্বপূর্ণ প্রতিকার: রেস সাব-জুডিস (ধারা ১০), রেস জুডিকাটা (ধারা ১১), মধ্যস্থতা (ধারা ৮৯ক), রিভিউ (ধারা ১১৪), রিভিশন (ধারা ১১৫), সহজাত ক্ষমতা (ধারা ১৫১)।',
    'জরুরি আদেশ ও বিধি: আদেশ ৭ বিধি ১১ (আরজি প্রত্যাখ্যান), আদেশ ৯ বিধি ১৩ (একতরফা ডিক্রি রদ), আদেশ ৩৯ বিধি ১ (অস্থায়ী নিষেধাজ্ঞা), আদেশ ৪০ বিধি ১ (রিসিভার নিয়োগ)।',
  ],
};

export const CPC_DEFINITIONS: LawDefinition[] = [
  { id: 'cpc_def_1', lawId: 'cpc', term: 'নিয়মাবলী (Rules)', sectionRef: 'ধারা ২(১)', definition: 'কার্যবিধির অধীন প্রণীত নিয়মাবলী বা বিধিমালাকে নির্দেশ করে।', simpleMeaning: 'দেওয়ানী কার্যবিধির তফসিলভুক্ত নিয়মাবলী।', pdfPage: 2 },
  { id: 'cpc_def_2', lawId: 'cpc', term: 'ডিক্রি (Decree)', sectionRef: 'ধারা ২(২)', definition: 'আদালত কর্তৃক প্রচারিত আনুষ্ঠানিক সিদ্ধান্ত যা বিরোধীয় বিষয়গুলোর বিষয়ে পক্ষগণের অধিকার চূড়ান্তভাবে নির্ধারণ করে। ডিক্রি ২ প্রকার: (১) প্রাথমিক ডিক্রি (যখন আরও বিচার বাকি থাকে), (২) চূড়ান্ত ডিক্রি। আংশিক ডিক্রিও এর অন্তর্ভুক্ত।', simpleMeaning: 'আদালতের আনুষ্ঠানিক চূড়ান্ত বা প্রাথমিক সিদ্ধান্ত যা পক্ষদের অধিকার ঠিক করে দেয়।', pdfPage: 2 },
  { id: 'cpc_def_3', lawId: 'cpc', term: 'ডিক্রিদার (Decree-holder)', sectionRef: 'ধারা ২(৩)', definition: 'যার অনুকূলে কোনো ডিক্রি দেওয়া হয়েছে বা ডিক্রি জারির যোগ্য কোনো আদেশ দেওয়া হয়েছে।', simpleMeaning: 'মামলায় যে পক্ষ ডিক্রি বা জারিযোগ্য আদেশ জিতেছে।', pdfPage: 2 },
  { id: 'cpc_def_4', lawId: 'cpc', term: 'জেলা (District)', sectionRef: 'ধারা ২(৪)', definition: 'জেলা আদালতের স্থানীয় এখতিয়ারভুক্ত সীমানা।', simpleMeaning: 'একটি জেলা জজ আদালতের ভৌগোলিক এলাকা।', pdfPage: 2 },
  { id: 'cpc_def_5', lawId: 'cpc', term: 'বিদেশি আদালত (Foreign Court)', sectionRef: 'ধারা ২(৫)', definition: 'বাংলাদেশের বাইরে অবস্থিত এবং বাংলাদেশ সরকার কর্তৃক প্রতিষ্ঠিত নয় এমন আদালত।', simpleMeaning: 'বাংলাদেশের বাইরের যেকোনো আদালত।', pdfPage: 2 },
  { id: 'cpc_def_6', lawId: 'cpc', term: 'বিদেশি রায় (Foreign Judgment)', sectionRef: 'ধারা ২(৬)', definition: 'বিদেশী আদালত কর্তৃক প্রদত্ত কোনো রায়।', simpleMeaning: 'বিদেশি আদালতের দেওয়া রায়।', pdfPage: 2 },
  { id: 'cpc_def_7', lawId: 'cpc', term: 'সরকারি আইনজীবী (Public Officer/Pleader)', sectionRef: 'ধারা ২(৭)', definition: 'সরকারি উকিল বা সরকার কর্তৃক মনোনীত কর্মকর্তা।', simpleMeaning: 'সরকারের পক্ষে মামলা পরিচালনার জন্য নিযুক্ত আইনজীবী।', pdfPage: 2 },
  { id: 'cpc_def_8', lawId: 'cpc', term: 'বিচারক (Judge)', sectionRef: 'ধারা ২(৮)', definition: 'দেওয়ানী আদালতের প্রিসাইডিং অফিসার।', simpleMeaning: 'দেওয়ানী আদালতের বিচার কার্য পরিচালনাকারী কর্মকর্তা।', pdfPage: 2 },
  { id: 'cpc_def_9', lawId: 'cpc', term: 'রায় (Judgment)', sectionRef: 'ধারা ২(৯)', definition: 'ডিক্রি বা আদেশের সমর্থনে বিচারক কর্তৃক প্রদত্ত যুক্তিসঙ্গত বক্তব্য বা সিদ্ধান্ত।', simpleMeaning: 'রায় হলো বিচারকের যুক্তিপূর্ণ সিদ্ধান্ত; যার ভিত্তিতে ডিক্রি তৈরি হয়।', pdfPage: 2 },
  { id: 'cpc_def_10', lawId: 'cpc', term: 'সাব্যস্ত দেনাদার (Judgment-debtor)', sectionRef: 'ধারা ২(১০)', definition: 'যার বিরুদ্ধে ডিক্রি বা জারির আদেশ প্রদান করা হয়েছে।', simpleMeaning: 'মামলায় যার বিরুদ্ধে ডিক্রি হয়েছে বা টাকা/সম্পত্তি দিতে হবে।', pdfPage: 2 },
  { id: 'cpc_def_11', lawId: 'cpc', term: 'আইনগত প্রতিনিধি (Legal Representative)', sectionRef: 'ধারা ২(১১)', definition: 'যিনি আইনগতভাবে মৃত ব্যক্তির সম্পত্তির প্রতিনিধিত্ব করেন বা সম্পত্তি পরিচালনা করেন।', simpleMeaning: 'মৃত পক্ষের বৈধ উত্তরাধিকারী বা সম্পত্তি পরিচালনাকারী প্রতিনিধি।', pdfPage: 2 },
  { id: 'cpc_def_12', lawId: 'cpc', term: 'অন্তর্বর্তীকালীন মুনাফা (Mesne Profits)', sectionRef: 'ধারা ২(১২)', definition: 'বেআইনি দখলে থাকা ব্যক্তি সম্পত্তি থেকে যে মুনাফা অর্জন করেছে বা অর্জন করতে পারত।', simpleMeaning: 'অবৈধভাবে জমি/সম্পত্তি দখলে রেখে অর্জিত বা সম্ভাব্য আয়।', pdfPage: 2 },
  { id: 'cpc_def_13', lawId: 'cpc', term: 'আদেশ (Order)', sectionRef: 'ধারা ২(১৪)', definition: 'দেওয়ানী আদালতের এমন সিদ্ধান্ত যা ডিক্রি নয়।', simpleMeaning: 'ডিক্রি ছাড়া দেওয়ানী আদালতের যেকোনো আনুষ্ঠানিক সিদ্ধান্ত।', pdfPage: 2 },
  { id: 'cpc_def_14', lawId: 'cpc', term: 'উকিল / আইনজীবী (Pleader)', sectionRef: 'ধারা ২(১৫)', definition: 'আদালতে অপরের পক্ষে মামলা পরিচালনার জন্য কর্তৃত্বপ্রাপ্ত ব্যক্তি।', simpleMeaning: 'ওকালতনামার মাধ্যমে মক্কেলের পক্ষে মামলা পরিচালনাকারী আইনজীবী।', pdfPage: 2 },
  { id: 'cpc_def_15', lawId: 'cpc', term: 'সরকারি কর্মকর্তা (Public Officer)', sectionRef: 'ধারা ২(১৭)', definition: 'সরকারি দায়িত্বে নিয়োজিত কর্মকর্তা বা বিচারক।', simpleMeaning: 'সরকারের দায়িত্বশীল কর্মকর্তা বা বিচারক।', pdfPage: 2 },
  { id: 'cpc_def_16', lawId: 'cpc', term: 'নিয়মাবলী (Rules)', sectionRef: 'ধারা ২(১৮)', definition: 'তফসিলে বা ১২২ ধারা অনুযায়ী গঠিত নিয়মাবলী।', simpleMeaning: 'দেওয়ানী কার্যবিধির তফসিল বা ধারা ১২২-এ প্রণীত বিধি।', pdfPage: 2 },
  { id: 'cpc_def_17', lawId: 'cpc', term: 'কর্পোরেশনের শেয়ার (Share in Corporation)', sectionRef: 'ধারা ২(১৯)', definition: 'কর্পোরেশনের স্টক, ডিবেঞ্চার বা শেয়ার।', simpleMeaning: 'যেকোনো কোম্পানির শেয়ার, স্টক বা ডিবেঞ্চার।', pdfPage: 2 },
];

const C_SEC = 'মূল ধারাসমূহ (ধারা ৩–১৫৩)';
const C_ORD = 'আদেশসমূহ (আদেশ ১–৫১)';
const C_RULE = 'গুরুত্বপূর্ণ বিধিসমূহ (Rules)';

const CPC_BASE_SECTIONS: LawSectionEntry[] = [
  // ==================== মূল ধারাসমূহ (প্রতিটি ধারা আলাদা) ====================
  { id: 'cpc_s3', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৩', title: 'আদালতের অধীনতা', originalProvision: 'জেলা আদালত হাইকোর্ট বিভাগের অধীন এবং অন্যান্য দেওয়ানী আদালত জেলা আদালতের অধীন।', simpleExplanation: 'দেওয়ানী আদালতের পদক্রম অনুযায়ী অধস্তন আদালতগুলো জেলা আদালতের ও জেলা আদালত হাইকোর্ট বিভাগের অধীন।', pdfPage: 2 },
  { id: 'cpc_s4', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৪', title: 'সংরক্ষণ (Savings)', originalProvision: 'বিশেষ বা স্থানীয় আইনের ওপর কার্যবিধির প্রভাব ফেলবে না।', simpleExplanation: 'কোনো বিশেষ বা স্থানীয় আইনে আলাদা পদ্ধতি থাকলে তা এই কার্যবিধির কারণে বাতিল হবে না।', pdfPage: 2 },
  { id: 'cpc_s5', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৫', title: 'রাজস্ব আদালত (Revenue Courts)', originalProvision: 'রাজস্ব আদালতের ওপর কার্যবিধি প্রয়োগের ক্ষেত্র নির্দেশ।', simpleExplanation: 'প্রয়োজনে সরকার নির্দিষ্ট নিয়ম অনুযায়ী রাজস্ব আদালতেও এই কার্যবিধি প্রয়োগ করতে পারে।', pdfPage: 2 },
  { id: 'cpc_s6', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৬', title: 'আর্থিক এখতিয়ার (Pecuniary Jurisdiction)', originalProvision: 'কোনো আদালত তার আর্থিক এখতিয়ারের অতিরিক্ত মূল্যের মামলার বিচার করতে পারবে না।', simpleExplanation: 'মামলার মূল্যমান আদালতের নির্ধারিত আর্থিক সীমার বেশি হলে সেই আদালত বিচার করতে পারবে না।', pdfPage: 2, isImportant: true },
  { id: 'cpc_s7', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৭', title: 'ক্ষুদ্র এখতিয়ার সম্পন্ন আদালত', originalProvision: 'স্মল কজ কোর্টের ওপর কার্যবিধির ধারা প্রয়োগের পরিধি।', simpleExplanation: 'স্বল্পমূল্যের দাবির আদালতগুলোতে কার্যবিধির কোন কোন ধারা প্রযোজ্য হবে তা এখানে নির্ধারিত।', pdfPage: 2 },
  { id: 'cpc_s9', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৯', title: 'দেওয়ানী আদালতের সাধারণ এখতিয়ার', originalProvision: 'স্পষ্ট বা পরোক্ষভাবে বারিত না হলে দেওয়ানী আদালত সকল দেওয়ানী প্রকৃতির স্বত্বের মামলার বিচার করতে পারবে।', simpleExplanation: 'আইনে নিষেধ না থাকলে অধিকার বা স্বত্ব সংক্রান্ত যেকোনো মামলা দেওয়ানী আদালতে দায়ের করা যাবে।', pdfPage: 2, isImportant: true },
  { id: 'cpc_s10', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১০', title: 'রেস সাব-জুডিস (Res Sub-Judice)', originalProvision: 'একই পক্ষগণের মধ্যে একই বিচার্য বিষয়ে পূর্বে দায়েরকৃত মামলা বিচারাধীন থাকলে পরবর্তী মামলা বিচার বা শুনানি স্থগিত থাকবে।', simpleExplanation: 'আগের মামলা চলমান থাকলে একই বিষয় ও একই পক্ষদের মধ্যে নতুন মামলাটির শুনানি স্থগিত রাখা হবে।', pdfPage: 2, isImportant: true },
  { id: 'cpc_s11', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১১', title: 'রেস জুডিকাটা (Res Judicata)', originalProvision: 'একই পক্ষগণের মধ্যে একই বিষয়ে কোনো চূড়ান্ত রায় বা ডিক্রি হয়ে থাকলে পরবর্তীতে পুনরায় নতুন মামলা দাখিল বারিত হবে।', simpleExplanation: 'একই বিরোধ একবার চূড়ান্তভাবে নিষ্পত্তি হয়ে গেলে পুনরায় সেই বিষয়ে মামলা করা যাবে না।', pdfPage: 3, isImportant: true },
  { id: 'cpc_s15', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১৫', title: 'সর্বনিম্ন আদালতে মামলা দায়ের', originalProvision: 'প্রত্যেক মামলা বিচারে সক্ষম সর্বনিম্ন বিচারিক এখতিয়ারসম্পন্ন আদালতে দায়ের করতে হবে।', simpleExplanation: 'উচ্চতর আদালতে না গিয়ে মামলার মূল্যমান অনুযায়ী সবচেয়ে নিচের উপযুক্ত আদালতে মামলা করতে হবে।', pdfPage: 3 },
  { id: 'cpc_s16', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১৬', title: 'স্থাবর সম্পত্তি সংক্রান্ত মামলা', originalProvision: 'স্থাবর সম্পত্তি যে আদালতের এখতিয়ারভুক্ত সীমানায় অবস্থিত সেখানে মামলা দায়ের করতে হবে।', simpleExplanation: 'জমি বা বাড়ি যে এলাকার আদালতের অধীন, সেই আদালতেই মামলা করতে হবে।', pdfPage: 3 },
  { id: 'cpc_s19', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১৯', title: 'ব্যক্তি বা অস্থাবর সম্পত্তির ক্ষতিপূরণের মামলা', originalProvision: 'যেখানে অপরাধ সংঘটিত হয় বা বিবাদী যেখানে বসবাস/ব্যবসা করেন সেখানে মামলা দায়ের করা যাবে।', simpleExplanation: 'অস্থাবর সম্পত্তি বা ব্যক্তিগত ক্ষতির মামলা ঘটনাস্থলে বা বিবাদীর বাসস্থান/কর্মস্থলের আদালতে করা যাবে।', pdfPage: 3 },
  { id: 'cpc_s20', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ২০', title: 'অন্যান্য মামলা দায়েরের স্থান', originalProvision: 'নালিশের কারণ যেখানে উদ্ভব হয় অথবা বিবাদী যেখানে বসবাস বা লাভজনক কাজ করেন সেখানে দায়ের করা যাবে।', simpleExplanation: 'সাধারণ মামলা বিরোধের কারণ যেখান থেকে তৈরি হয়েছে বা বিবাদী যেখানে থাকেন/ব্যবসা করেন সেখানে দায়েরযোগ্য।', pdfPage: 3 },
  { id: 'cpc_s21', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ২১', title: 'এখতিয়ার সংক্রান্ত আপত্তি', originalProvision: 'আঞ্চলিক বা আর্থিক এখতিয়ারের আপত্তি বিচার্য বিষয় নির্ধারণের পূর্বে বা সর্বনিম্ন সুযোগে উত্থাপন করতে হবে।', simpleExplanation: 'ভুল আদালতে মামলা হয়েছে—এমন আপত্তি শুরুতেই (বিচার্য বিষয় গঠনের আগে) তুলতে হয়।', pdfPage: 3 },
  { id: 'cpc_s22', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ২২', title: 'মামলা স্থানান্তরের আবেদন', originalProvision: 'একাধিক আদালতে মামলা দায়েরের সুযোগ থাকলে বিচার্য বিষয় নির্ধারণের পূর্বে স্থানান্তর আবেদন করতে হবে।', simpleExplanation: 'বিবাদী উপযুক্ত অন্য আদালতে মামলা স্থানান্তর চাইতে চাইলে বিচার্য বিষয় গঠনের আগেই আবেদন করবেন।', pdfPage: 3 },
  { id: 'cpc_s23', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ২৩', title: 'স্থানান্তর আবেদন উপস্থাপন', originalProvision: 'জেলা জজ বা হাইকোর্ট বিভাগে আবেদন করতে হবে।', simpleExplanation: 'কোন আদালতে মামলা স্থানান্তরের আবেদন জমা দিতে হবে তা এখানে নির্ধারিত।', pdfPage: 3 },
  { id: 'cpc_s24', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ২৪', title: 'মামলা স্থানান্তর ও প্রত্যাহারের সাধারণ ক্ষমতা', originalProvision: 'হাইকোর্ট বিভাগ বা জেলা জজ স্বতঃপ্রণোদিত হয়ে বা আবেদনের প্রেক্ষিতে মামলা এক আদালত থেকে অন্য আদালতে স্থানান্তর করতে পারেন।', simpleExplanation: 'হাইকোর্ট ও জেলা জজ যেকোনো পর্যায়ে মামলা বদলি বা নিজের কাছে নিয়ে আসতে পারেন।', pdfPage: 3, isImportant: true },
  { id: 'cpc_s26', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ২৬', title: 'আরজির মাধ্যমে মামলা দায়ের', originalProvision: 'প্রত্যেকটি দেওয়ানী মামলা আরজি (Plaint) দাখিলের মাধ্যমে শুরু হবে।', simpleExplanation: 'দেওয়ানী মামলা রুজু করার প্রথম ধাপ হলো আদালতে লিখিত আরজি জমা দেওয়া।', pdfPage: 3, isImportant: true },
  { id: 'cpc_s27', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ২৭', title: 'বিবাদীর প্রতি সমন জারি', originalProvision: 'মামলা দায়েরের পর বিবাদীকে হাজির ও জবাবের জন্য সমন পাঠানো হবে।', simpleExplanation: 'আরজি গৃহীত হলে আদালত বিবাদীকে হাজির হতে লিখিত নোটিশ বা সমন পাঠান।', pdfPage: 3 },
  { id: 'cpc_s29', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ২৯', title: 'বিদেশি সমন জারি', originalProvision: 'বাংলাদেশের বাইরের আদালতের সমন জারির নিয়ম।', simpleExplanation: 'বিদেশি আদালতের সমন বাংলাদেশে জারির আইনগত পদ্ধতি।', pdfPage: 3 },
  { id: 'cpc_s30', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৩০', title: 'আবিষ্কার ও পরিদর্শন আদেশ', originalProvision: 'দলিল উপস্থাপন বা উত্তর প্রদানের জন্য আদালত আদেশ দিতে পারেন।', simpleExplanation: 'ন্যায্য বিচারের জন্য আদালত যেকোনো পক্ষকে তথ্য বা দলিল হাজির করতে বলতে পারেন।', pdfPage: 3 },
  { id: 'cpc_s31', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৩১', title: 'সাক্ষীর প্রতি সমন', originalProvision: 'সাক্ষ্য প্রদান বা দলিল দাখিলের জন্য সাক্ষীকে সমন জারি।', simpleExplanation: 'সাক্ষী হাজির করতে আদালত সমন পাঠান।', pdfPage: 3 },
  { id: 'cpc_s32', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৩২', title: 'সমন অমান্যের দণ্ড', originalProvision: 'হাজির না হলে পরোয়ানা ইস্যু, সম্পত্তি ক্রোক বা সর্বোচ্চ ৫০০ টাকা জরিমানা করা যেতে পারে।', simpleExplanation: 'সমন পেয়েও সাক্ষী হাজির না হলে গ্রেফতারি পরোয়ানা, ক্রোক বা ৫০০ টাকা পর্যন্ত জরিমানা হতে পারে।', penaltyOrLimit: 'সর্বোচ্চ ৫০০ টাকা জরিমানা', pdfPage: 3 },
  { id: 'cpc_s33', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৩৩', title: 'রায় ও ডিক্রি', originalProvision: 'মামলা শুনানির পর আদালত রায় ঘোষণা করবেন এবং রায়ের ভিত্তিতে ডিক্রি তৈরি হবে।', simpleExplanation: 'শুনানি শেষে বিচারক রায় দেন এবং সেই রায় অনুসারেই আনুষ্ঠানিক ডিক্রি প্রস্তুত হয়।', pdfPage: 3 },
  { id: 'cpc_s34', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৩৪', title: 'সুদ প্রদান (Interest)', originalProvision: 'ডিক্রিকৃত অর্থের ওপর আদালত যুক্তিসঙ্গত হারে সুদ মঞ্জুর করতে পারেন।', simpleExplanation: 'টাকা আদায়ের ডিক্রিতে আদালত ন্যায্য হারে সুদের আদেশ দিতে পারেন।', pdfPage: 3 },
  { id: 'cpc_s35', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৩৫', title: 'মামলার খরচ (Costs)', originalProvision: 'মামলার খরচ প্রদান আদালতের বিবেচনার ওপর নির্ভর করবে (সাধারণত ৬% সুদ সহ)।', simpleExplanation: 'কে কত মামলার খরচ বহন করবে তা আদালত নির্ধারণ করেন।', pdfPage: 3 },
  { id: 'cpc_s35a', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৩৫ক', title: 'মিথ্যা বা বিরক্তিকর দাবির ক্ষতিপূরণমূলক খরচ', originalProvision: 'মিথ্যা বা অহেতুক দাবির জন্য আদালত অনধিক ২০,০০০ টাকা ক্ষতিপূরণমূলক খরচ আদেশের ক্ষমতা রাখেন।', simpleExplanation: 'ভুয়া বা হয়রানিমূলক মামলা করলে আদালত ২০,০০০ টাকা পর্যন্ত জরিমানা দিতে পারেন।', penaltyOrLimit: 'সর্বোচ্চ ২০,০০০ টাকা', pdfPage: 3, isImportant: true },
  { id: 'cpc_s35b', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৩৫খ', title: 'বিলম্বে লিখিত জবাব বা আবেদনের জরিমানা', originalProvision: 'নির্ধারিত সময়ে লিখিত জবাব/দরখাস্ত না দিলে অনধিক ২,০০০ টাকা জরিমানা এবং পূর্বে দরখাস্ত না দিলে ৩,০০০ টাকা খরচের বিধান।', simpleExplanation: 'দেরিতে জবাব বা আবেদন দাখিল করলে ২,০০০ থেকে ৩,০০০ টাকা পর্যন্ত জরিমানা গুনতে হয়।', penaltyOrLimit: '২,০০০ টাকা / ৩,০০০ টাকা', pdfPage: 3, isImportant: true },
  { id: 'cpc_s38', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৩৮', title: 'যে আদালত ডিক্রি জারি করতে পারে', originalProvision: 'ডিক্রি প্রদানকারী আদালত অথবা জারির জন্য স্থানান্তরিত আদালত ডিক্রি জারি করবে।', simpleExplanation: 'যে আদালত রায় দিয়েছে বা যে আদালতে জারি পাঠানো হয়েছে, তারাই ডিক্রি কার্যকর করে।', pdfPage: 3 },
  { id: 'cpc_s39', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৩৯', title: 'ডিক্রি স্থানান্তর (Transfer of Decree)', originalProvision: 'ডিক্রিদারের আবেদনে ডিক্রি অন্য আদালতের এখতিয়ারে পাঠানো যাবে।', simpleExplanation: 'দেনাদারের সম্পত্তি অন্য জেলায় থাকলে ডিক্রি সেই আদালতে পাঠানো যায়।', pdfPage: 3 },
  { id: 'cpc_s42', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৪২', title: 'স্থানান্তরিত ডিক্রি জারি আদালতের ক্ষমতা', originalProvision: 'ডিক্রি প্রদানকারী আদালতের মতোই স্থানান্তরিত আদালতের সমান ক্ষমতা থাকবে।', simpleExplanation: 'ডিক্রি পেয়ে যে আদালত জারি করে, তার মূল আদালতের মতোই পূর্ণ ক্ষমতা থাকে।', pdfPage: 3 },
  { id: 'cpc_s48', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৪৮', title: 'ডিক্রি জারির সময়সীমা (১২ বছর)', originalProvision: 'ডিক্রি জারির প্রথম দরখাস্তের পর সর্বোচ্চ ১২ বছরের মধ্যে ডিক্রি কার্যকর করতে হবে (প্রতারণা বা বাধা ব্যতীত)।', simpleExplanation: 'প্রথম জারির আবেদনের পর সর্বোচ্চ ১২ বছরের মধ্যে ডিক্রি কার্যকর করতে হবে।', penaltyOrLimit: 'সর্বোচ্চ ১২ বছর', pdfPage: 3, isImportant: true },
  { id: 'cpc_s51', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৫১', title: 'ডিক্রি জারিতে আদালতের ক্ষমতা (৫টি পদ্ধতি)', originalProvision: '(১) দখল অর্পণ, (২) ক্রোক ও নিলাম বিক্রয়, (৩) দেনাদারকে গ্রেফতার ও আটক, (৪) রিসিভার নিয়োগ, (৫) অন্য উপায়ে।', simpleExplanation: 'ডিক্রি কার্যকর করার জন্য আদালত এই ৫টি আইনি উপায়ের যেকোনোটি প্রয়োগ করতে পারেন।', pdfPage: 3, isImportant: true },
  { id: 'cpc_s54', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৫৪', title: 'স্থাবর সম্পত্তি বাটোয়ারা', originalProvision: 'কালেক্টর বা তার অধীনস্থ কর্মকর্তা দ্বারা বাটোয়ারা সম্পন্ন করা।', simpleExplanation: 'রাজস্বভুক্ত অবিভক্ত জমি বাটোয়ারার ডিক্রি কালেক্টরের মাধ্যমে কার্যকর হয়।', pdfPage: 3 },
  { id: 'cpc_s55', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৫৫', title: 'দেনাদারকে গ্রেফতার ও আটক', originalProvision: 'সূর্যোদয় হতে সূর্যাস্তের মধ্যে প্রবেশ, বাসগৃহের দরজা ভাঙা না করা, মহিলাদের সরে যাওয়ার সুযোগ প্রদান ইত্যাদি শর্ত সাপেক্ষে গ্রেফতার।', simpleExplanation: 'দেওয়ানী মামলায় গ্রেফতার করতে হলে রাতের বেলা ঢোকা ও বাসগৃহের দরজা ভাঙা নিষিদ্ধ।', pdfPage: 3 },
  { id: 'cpc_s57', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৫৭', title: 'খোরপোষ ভাতা', originalProvision: 'দেওয়ানী কারাগারে আটকের সময় দেনাদারের খোরপোষের টাকা ডিক্রিদার প্রদান করবে।', simpleExplanation: 'দেনাদারকে জেলে আটকে রাখতে হলে তার খাবারের খরচ ডিক্রিদারকে দিতে হয়।', pdfPage: 3 },
  { id: 'cpc_s58', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৫৮', title: 'দেওয়ানী কারাগারে আটকের মেয়াদ', originalProvision: 'ডিক্রির টাকা ৫০ টাকার বেশি হলে সর্বোচ্চ ৬ মাস আটক; আর ৫০ টাকার কম বা সমান হলে সর্বোচ্চ ৬ সপ্তাহ আটক রাখা যাবে।', simpleExplanation: 'দেনার অঙ্ক অনুযায়ী দেনাদারকে ৬ সপ্তাহ থেকে সর্বোচ্চ ৬ মাস দেওয়ানী কারাগারে রাখা যায়।', penaltyOrLimit: '৬ মাস (৫০৳+) / ৬ সপ্তাহ (≤৫০৳)', pdfPage: 3 },
  { id: 'cpc_s59', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৫৯', title: 'অসুস্থতার দরুন মুক্তি', originalProvision: 'গুরুতর অসুস্থতার কারণে আদালত দেনাদারকে দেওয়ানী কারাগার হতে মুক্তি দিতে পারেন।', simpleExplanation: 'দেনাদার গুরুতর অসুস্থ হলে মানবিক কারণে আটক থেকে মুক্তি পাওয়া যায়।', pdfPage: 3 },
  { id: 'cpc_s60', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৬০', title: 'ক্রোকযোগ্য ও অ-ক্রোকযোগ্য সম্পত্তি', originalProvision: 'ক্রোকযোগ্য: জমি, গৃহ, নগদ টাকা, ব্যাংক নোট, বন্ড, শেয়ার। অ-ক্রোকযোগ্য: পরিধেয় বস্ত্র, রান্নার বাসনাদি, বিছানা, চাষীর বীজ ও কৃষি সরঞ্জাম, পরিশ্রমী ভাতা।', simpleExplanation: 'ব্যক্তির নিত্যপ্রয়োজনীয় কাপড়, বাসন, বিছানা ও কৃষকের বীজ-যন্ত্রপাতি ক্রোক করা যায় না।', pdfPage: 3, isImportant: true },
  { id: 'cpc_s61', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৬১', title: 'কৃষি পণ্যের আংশিক ছাড়', originalProvision: 'কৃষকের জীবনধারণের জন্য ফসল ছাড়ের সরকারি ক্ষমতা।', simpleExplanation: 'সরকার কৃষকের বেঁচে থাকার জন্য ফসলের নির্দিষ্ট অংশ ক্রোক থেকে ছাড় দিতে পারে।', pdfPage: 3 },
  { id: 'cpc_s74', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৭৪', title: 'ডিক্রি জারিতে বাধার দণ্ড', originalProvision: 'ইচ্ছাকৃত বাধা দিলে আদালত অনধিক ৩০ দিন দেওয়ানী কারাগারে আটকের আদেশ দিতে পারেন।', simpleExplanation: 'ডিক্রি কার্যকর করতে কেউ ইচ্ছাকৃত বাধা দিলে ৩০ দিন পর্যন্ত জেলে পাঠানো যায়।', penaltyOrLimit: 'অনধিক ৩০ দিন আটক', pdfPage: 3 },
  { id: 'cpc_s75', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৭৫', title: 'কমিশন নিয়োগের ক্ষমতা', originalProvision: '(১) সাক্ষী পরীক্ষা, (২) স্থানীয় তদন্ত, (৩) হিসাব পরীক্ষা, (৪) বাটোয়ারা করার জন্য আদালত কমিশন পাঠাতে পারেন।', simpleExplanation: 'সরেজমিন তদন্ত, হিসাব বা সাক্ষ্য গ্রহণের জন্য আদালত ৪টি উদ্দেশ্যে কমিশনার নিয়োগ করেন।', pdfPage: 4, isImportant: true },
  { id: 'cpc_s77', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৭৭', title: 'অনুরোধপত্র (Letter of Request)', originalProvision: 'বাংলাদেশের বাইরে অবস্থিত সাক্ষীকে পরীক্ষার জন্য অনুরোধপত্র প্রেরণ।', simpleExplanation: 'বিদেশে অবস্থানরত সাক্ষীর জবানবন্দি নিতে আদালত অনুরোধপত্র পাঠাতে পারেন।', pdfPage: 4 },
  { id: 'cpc_s79', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৭৯', title: 'সরকার কর্তৃক বা বিরুদ্ধে মামলা', originalProvision: 'বাংলাদেশ সরকারের পক্ষে বা বিরুদ্ধে মামলার নাম হবে "বাংলাদেশ" (Bangladesh)।', simpleExplanation: 'সরকারি মামলায় পক্ষের নাম হিসেবে "বাংলাদেশ" উল্লেখ করতে হয়।', pdfPage: 4 },
  { id: 'cpc_s80', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৮০', title: 'সরকারকে নোটিশ প্রদান', originalProvision: 'সরকার বা সরকারি কর্মকর্তার বিরুদ্ধে মামলা দায়েরের পূর্বে ২ মাসের লিখিত নোটিশ দিতে হবে।', simpleExplanation: 'সরকারের বিরুদ্ধে মামলা করার আগে কমপক্ষে ২ মাস আগে লিখিত নোটিশ দেওয়া বাধ্যতামূলক।', penaltyOrLimit: '২ মাস পূর্বে লিখিত নোটিশ', pdfPage: 4, isImportant: true },
  { id: 'cpc_s88', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৮৮', title: 'স্বার্থবিহীন মামলা (Interpleader Suit)', originalProvision: 'প্রকৃত দাবিদার নির্ধারণের জন্য রায় পাওয়ার উদ্দেশ্যে মধ্যস্থতাকারী হিসেবে মামলা।', simpleExplanation: 'টাকা বা সম্পত্তি কার প্রাপ্য তা নিয়ে একাধিক দাবি থাকলে নিরপেক্ষ ব্যক্তি এই মামলা করেন।', pdfPage: 4 },
  { id: 'cpc_s89a', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৮৯ক', title: 'মধ্যস্থতা (Mediation)', originalProvision: 'বিকল্প বিরোধ নিষ্পত্তির জন্য ১০ দিনের মধ্যে মধ্যস্থতাকারী নিয়োগ এবং সর্বমোট ১৭ দিনের মধ্যে মধ্যস্থতা প্রক্রিয়া সম্পন্নের বাধ্যবাধকতা।', simpleExplanation: 'মামলা দ্রুত আপসে মেটাতে আদালতের মাধ্যমে মধ্যস্থতার বাধ্যতামূলক ব্যবস্থা।', pdfPage: 4, isImportant: true },
  { id: 'cpc_s89b', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৮৯খ', title: 'সালিশী নিষ্পত্তি (Arbitration)', originalProvision: 'পক্ষগণের সম্মতিতে সালিশী আইন ২০০১ অনুযায়ী নিষ্পত্তি।', simpleExplanation: 'উভয় পক্ষ চাইলে বিরোধটি সালিশী আইনে নিষ্পত্তি করার জন্য পাঠাতে পারে।', pdfPage: 4 },
  { id: 'cpc_s89d', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৮৯ঘ', title: 'আপিল আদালতের মধ্যস্থতা', originalProvision: 'আপিল পর্যায়েও বিরোধ মধ্যস্থতার মাধ্যমে নিষ্পত্তির সুযোগ।', simpleExplanation: 'মামলা আপিলে গেলেও দুই পক্ষ আপস-মধ্যস্থতার সুযোগ পায়।', pdfPage: 4 },
  { id: 'cpc_s96', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ৯৬', title: 'মূল ডিক্রির বিরুদ্ধে আপিল', originalProvision: 'আইন অনুযায়ী অন্যরূপ বিধান না থাকলে মূল ডিক্রির বিরুদ্ধে আপিল চলবে। আপোষ ডিক্রির বিরুদ্ধে আপিল চলে না।', simpleExplanation: 'চূড়ান্ত ডিক্রিতে সংক্ষুব্ধ হলে আপিল করা যায়, তবে আপসের ডিক্রির বিরুদ্ধে আপিল চলে না।', pdfPage: 4, isImportant: true },
  { id: 'cpc_s104', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১০৪', title: 'আদেশের বিরুদ্ধে আপিল', originalProvision: 'বিশেষ কিছু আদেশের বিরুদ্ধে আপিল করা যাবে (যেমন ৩৫ক ধারা অনুযায়ী জরিমানা)।', simpleExplanation: 'নির্দিষ্ট তালিকাভুক্ত আদেশগুলোর বিরুদ্ধে আলাদাভাবে আপিল করা যায়।', pdfPage: 4 },
  { id: 'cpc_s105', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১০৫', title: 'অন্যান্য আদেশের আপিল বারিত', originalProvision: 'যেসব আদেশের বিরুদ্ধে সরাসরি আপিল নেই, সেগুলোর আপিল চূড়ান্ত রায়ের আপিলের সাথে করা যাবে।', simpleExplanation: 'সাধারণ অন্তর্বর্তী আদেশের বিরুদ্ধে আলাদা আপিল হয় না; চূড়ান্ত আপিলে যুক্তি দেখানো যায়।', pdfPage: 4 },
  { id: 'cpc_s107', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১০৭', title: 'আপিল আদালতের ক্ষমতা', originalProvision: 'মামলা চূড়ান্ত নিষ্পত্তি, রিমান্ডে পাঠানো, বিচার্য বিষয় গঠন বা অতিরিক্ত সাক্ষ্য গ্রহণের ক্ষমতা।', simpleExplanation: 'আপিল আদালত মামলা চূড়ান্তভাবে মেটাতে, নিম্ন আদালতে ফেরত পাঠাতে বা নতুন সাক্ষ্য নিতে পারেন।', pdfPage: 4 },
  { id: 'cpc_s113', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১১৩', title: 'রেফারেন্স (Reference)', originalProvision: 'আইনগত বিষয়ে ব্যাখ্যার জন্য নিম্ন আদালত কর্তৃক হাইকোর্ট বিভাগে মতামত চাওয়া।', simpleExplanation: 'আইনের জটিল প্রশ্ন দেখা দিলে নিম্ন আদালত হাইকোর্টের মতামত চাইতে পারেন।', pdfPage: 4, isImportant: true },
  { id: 'cpc_s114', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১১৪', title: 'রিভিউ (Review)', originalProvision: 'যে ডিক্রি বা আদেশের বিরুদ্ধে আপিল নেই বা আপিল করা হয়নি, সেটির পুনর্নিরীক্ষণের জন্য একই আদালতে আবেদন।', simpleExplanation: 'নিজের দেওয়া রায় বা আদেশ পুনর্বিবেচনার জন্য একই আদালতে রিভিউ আবেদন করা যায়।', pdfPage: 4, isImportant: true },
  { id: 'cpc_s115_1', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১১৫(১)', title: 'হাইকোর্টে রিভিশন (Revision)', originalProvision: 'অধস্তন আদালতের ভুল বিচারিক এখতিয়ার বা আইনের ভুলের বিরুদ্ধে হাইকোর্ট বিভাগে আবেদন।', simpleExplanation: 'আপিলযোগ্য নয় এমন আদেশে বড় আইনি বা এখতিয়ারের ভুল হলে হাইকোর্টে রিভিশন করা যায়।', pdfPage: 4, isImportant: true },
  { id: 'cpc_s115_2', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১১৫(২)', title: 'জেলা জজে রিভিশন', originalProvision: 'জেলা জজ বা অতিরিক্ত জেলা জজের অধস্তন দেওয়ানী আদালতের আদেশের বিরুদ্ধে রিভিশন।', simpleExplanation: 'সহকারী বা সিনিয়র সহকারী জজের আদেশের বিরুদ্ধে জেলা জজ আদালতে রিভিশন চলে।', pdfPage: 4 },
  { id: 'cpc_s122', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১২২', title: 'সুপ্রীম কোর্টের বিধি প্রণয়ন ক্ষমতা', originalProvision: 'কার্যবিধির তফসিলে পরিবর্তন বা নতুন বিধি প্রণয়নের ক্ষমতা।', simpleExplanation: 'সুপ্রিম কোর্ট দেওয়ানী কার্যবিধির নিয়মাবলি সংযোজন বা সংশোধন করতে পারেন।', pdfPage: 4 },
  { id: 'cpc_s123', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১২৩', title: 'বিধি প্রণয়ন কমিটি', originalProvision: '৬ জন সদস্য বিশিষ্ট কমিটি যা বিধি প্রণয়নে সহায়তা করে।', simpleExplanation: 'বিধি তৈরির কাজে ৬ সদস্যের বিশেষ কমিটি সুপ্রিম কোর্টকে সাহায্য করে।', pdfPage: 4 },
  { id: 'cpc_s127', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১২৭', title: 'রাষ্ট্রপতির অনুমোদন', originalProvision: 'প্রণীত বিধিমালা কার্যকর হতে রাষ্ট্রপতির অনুমোদন প্রয়োজন।', simpleExplanation: 'নতুন বিধি কার্যকর হওয়ার জন্য রাষ্ট্রপতির অনুমোদন আবশ্যক।', pdfPage: 4 },
  { id: 'cpc_s132', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১৩২', title: 'পর্দানশীল মহিলাদের অব্যাহতি', originalProvision: 'যেসব নারী সামাজিক প্রথা অনুযায়ী প্রকাশ্যে আসেন না, তাদের ব্যক্তিগত হাজিরা হতে অব্যাহতি।', simpleExplanation: 'পর্দানশীল নারীদের আদালতে সশরীরে না ডেকে কমিশনের মাধ্যমে সাক্ষ্য নেওয়া যায়।', pdfPage: 4 },
  { id: 'cpc_s135a', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১৩৫ক', title: 'সংসদ সদস্যদের অব্যাহতি', originalProvision: 'সংসদের অধিবেশন চলাকালীন এবং অধিবেশনের ৪০ দিন পূর্বে ও পরে সংসদ সদস্যকে দেওয়ানী মামলায় গ্রেফতার হতে অব্যাহতি।', simpleExplanation: 'অধিবেশনের সময় এবং তার ৪০ দিন আগে-পরে সংসদ সদস্যকে দেওয়ানী মামলায় গ্রেফতার করা যায় না।', penaltyOrLimit: 'অধিবেশনের ৪০ দিন পূর্বে ও পরে', pdfPage: 4 },
  { id: 'cpc_s137', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১৩৭', title: 'অধস্তন আদালতের ভাষা', originalProvision: 'সরকার কর্তৃক নির্ধারিত ভাষাই আদালতের ভাষা হবে (বাংলা/ইংরেজি)।', simpleExplanation: 'অধস্তন দেওয়ানী আদালতের দাফতরিক ভাষা সরকার নির্ধারণ করে দেয়।', pdfPage: 4 },
  { id: 'cpc_s138', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১৩৮', title: 'ইংরেজিতে সাক্ষ্য রেকর্ড', originalProvision: 'হাইকোর্টের নির্দেশে বিচারক ইংরেজিতে সাক্ষ্য গ্রহণ করতে পারেন।', simpleExplanation: 'হাইকোর্টের অনুমতি থাকলে সাক্ষীর জবানবন্দি ইংরেজিতে লেখা যায়।', pdfPage: 4 },
  { id: 'cpc_s139', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১৩৯', title: 'হলফনামা গ্রহণকারী কর্মকর্তা', originalProvision: 'আদালত বা নোটারি পাবলিক কর্তৃক হলফনামা (Affidavit) পরিচালনা।', simpleExplanation: 'কে শপথ বা হলফনামা গ্রহণ করতে পারবেন তা এখানে বলা হয়েছে।', pdfPage: 4 },
  { id: 'cpc_s144', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১৪৪', title: 'প্রত্যর্পণ (Restitution)', originalProvision: 'আপিল বা রিভিশনে ডিক্রি বাতিল হলে পূর্বে ক্ষতিগ্রস্ত পক্ষকে তার আগের অবস্থায় ফিরিয়ে আনা।', simpleExplanation: 'আগের ডিক্রি উচ্চতর আদালতে বাতিল হলে যা নেওয়া হয়েছিল তা ফিরিয়ে দেওয়াকে প্রত্যর্পণ বলে।', pdfPage: 4 },
  { id: 'cpc_s148', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১৪৮', title: 'সময় বৃদ্ধির আদালতের ক্ষমতা', originalProvision: 'আদালত প্রদত্ত কোনো নির্দিষ্ট কাজের সময়সীমা বৃদ্ধি করার সাধারণ ক্ষমতা।', simpleExplanation: 'আদালত নিজের দেওয়া কোনো কাজের মেয়াদ যুক্তিসঙ্গত কারণে বাড়াতে পারেন।', pdfPage: 4 },
  { id: 'cpc_s151', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১৫১', title: 'আদালতের সহজাত ক্ষমতা (Inherent Power)', originalProvision: 'ন্যায় বিচার নিশ্চিত করতে এবং আদালতের ক্ষমতার অপব্যবহার রোধ করতে আদালতের অসীম সহজাত ক্ষমতা।', simpleExplanation: 'সুস্পষ্ট বিধান না থাকলেও ন্যায়বিচার প্রতিষ্ঠার জন্য আদালত সহজাত ক্ষমতা ব্যবহার করতে পারেন।', pdfPage: 4, isImportant: true },
  { id: 'cpc_s152', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১৫২', title: 'রায়, ডিক্রি বা আদেশ সংশোধন', originalProvision: 'লিখন বা গণনার ভুল থাকলে আদালত স্বতঃপ্রণোদিত হয়ে বা আবেদনের প্রেক্ষিতে তা সংশোধন করতে পারেন।', simpleExplanation: 'টাইপিং বা যোগ-বিয়োগের ভুল আদালত যেকোনো সময় ঠিক করে দিতে পারেন।', pdfPage: 4 },
  { id: 'cpc_s153', lawId: 'cpc', chapter: C_SEC, number: 'ধারা ১৫৩', title: 'সাধারণ সংশোধনের ক্ষমতা', originalProvision: 'মামলার বিচার্য বিষয় সঠিকভাবে সমাধানের জন্য যেকোনো ভুলের সংশোধনের ক্ষমতা।', simpleExplanation: 'মামলার কার্যধারার যেকোনো সাধারণ ত্রুটি সংশোধনের ক্ষমতা আদালতের রয়েছে।', pdfPage: 4 },

  // ==================== আদেশসমূহ (আদেশ ১ হতে ৫১ — প্রতিটি আদেশ আলাদা) ====================
  { id: 'cpc_o1', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ১', title: 'মামলার পক্ষসমূহ (Parties to Suit)', originalProvision: 'বাদী ও বিবাদী অন্তর্ভুক্তকরণ (১৩টি বিধি)।', simpleExplanation: 'কারা মামলার বাদী ও বিবাদী হতে পারবেন তার নিয়মাবলি (১৩টি বিধি)।', pdfPage: 4 },
  { id: 'cpc_o2', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ২', title: 'মামলার গঠন (Frame of Suit)', originalProvision: 'মামলার দাবি ও প্রতিকার একত্রকরণ (৭টি বিধি)।', simpleExplanation: 'একই বিরোধের সব দাবি কীভাবে একত্রে মামলায় আনতে হবে (৭টি বিধি)।', pdfPage: 4 },
  { id: 'cpc_o3', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৩', title: 'স্বীকৃত প্রতিনিধি ও আইনজীবী', originalProvision: 'ক্ষমতাপত্র ও ওকালতনামা সংক্রান্ত নিয়ম (৬টি বিধি)।', simpleExplanation: 'ওকালতনামা ও প্রতিনিধির মাধ্যমে মামলা পরিচালনার নিয়ম (৬টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o4', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৪', title: 'মামলা রুজু (Institution of Suit)', originalProvision: 'আরজি দাখিলের মাধ্যমে মামলা দায়ের (২টি বিধি)।', simpleExplanation: 'আদালতে আরজি জমা ও রেজিস্টারে নথিভুক্ত করার নিয়ম (২টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o5', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৫', title: 'সমন জারি (Issue and Service of Summons)', originalProvision: 'বিবাদীকে হাজির হতে ডাক পাঠানো (৩১টি বিধি - সর্বাধিক)।', simpleExplanation: 'বিবাদীর কাছে সমন ইস্যু ও পৌঁছানোর বিস্তারিত নিয়মাবলি (৩১টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o6', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৬', title: 'প্লিডিংস (Pleadings)', originalProvision: 'আরজি ও লিখিত জবাবের সাধারণ নিয়মাবলী (১৮টি বিধি)।', simpleExplanation: 'আরজি ও জবাব লেখা, স্বাক্ষর, সত্যপাঠ ও সংশোধনের নিয়ম (১৮টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o7', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৭', title: 'আরজি (Plaint)', originalProvision: 'আরজি দাখিল, তফসিল ও ফেরত/প্রত্যাখ্যান (১৮টি বিধি)।', simpleExplanation: 'আরজির বিবরণ, ফেরত (বিধি ১০) ও প্রত্যাখ্যান (বিধি ১১) সহ নিয়মাবলি।', pdfPage: 5, isImportant: true },
  { id: 'cpc_o8', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৮', title: 'লিখিত জবাব (Written Statement & Set-off)', originalProvision: 'বিবাদীর লিখিত উত্তর ও সেট-অফ (১০টি বিধি)।', simpleExplanation: 'বিবাদীর লিখিত জবাব দাখিল ও পারস্পরিক দাবি বা সেট-অফ (১০টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o9', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৯', title: 'পক্ষগণের হাজিরা ও গৈরহাজিরা', originalProvision: 'একতরফা ডিক্রি ও মামলা খারিজ রদের নিয়ম (১৫টি বিধি)।', simpleExplanation: 'উপস্থিত বা অনুপস্থিত থাকলে খারিজ, একতরফা ডিক্রি ও ছানি মামলার নিয়ম (১৫টি বিধি)।', pdfPage: 5, isImportant: true },
  { id: 'cpc_o10', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ১০', title: 'আদালত কর্তৃক পক্ষগণের পরীক্ষা', originalProvision: 'প্রথম শুনানিতে পক্ষদের জিজ্ঞাসাবাদ (৪টি বিধি)।', simpleExplanation: 'বিরোধ স্পষ্ট করতে আদালত উভয় পক্ষকে প্রশ্ন করতে পারেন (৪টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o11', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ১১', title: 'আবিষ্কার ও পরিদর্শন (Discovery & Inspection)', originalProvision: 'প্রশ্নমালা ও দলিল প্রদর্শন (২০টি বিধি)।', simpleExplanation: 'প্রতিপক্ষের কাছ থেকে তথ্য ও দলিল চাওয়ার পদ্ধতি (২০টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o12', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ১২', title: 'স্বীকারোক্তি (Admissions)', originalProvision: 'ঘটনা বা দলিল স্বীকার (৯টি বিধি)।', simpleExplanation: 'কোনো ঘটনা বা দলিল স্বীকার করার নিয়ম (৯টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o13', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ১৩', title: 'দলিল উপস্থাপন, আটক ও ফেরত', originalProvision: 'মূল দলিল জমা ও বাজেয়াপ্তকরণ (১১টি বিধি)।', simpleExplanation: 'আদালতে মূল কাগজপত্র জমা, গ্রহণ ও ফেরত নেওয়ার নিয়ম (১১টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o14', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ১৪', title: 'বিচার্য বিষয় গঠন (Framing of Issues)', originalProvision: 'আইনগত ও ঘটনাগত বিচার্য বিষয় নির্ধারণ (৭টি বিধি)।', simpleExplanation: 'মামলার মূল বিরোধীয় প্রশ্নগুলো নির্ধারণের নিয়ম (৭টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o15', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ১৫', title: 'প্রথম শুনানিতে মামলা নিষ্পত্তি', originalProvision: 'বিচার্য বিষয় না থাকলে তাৎক্ষণিক রায় (৪টি বিধি)।', simpleExplanation: 'পক্ষদের মধ্যে বিরোধ না থাকলে প্রথম দিনেই রায় দেওয়ার নিয়ম (৪টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o16', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ১৬', title: 'সাক্ষীর প্রতি সমন জারি', originalProvision: 'সাক্ষীকে আদালতে তলব (২১টি বিধি)।', simpleExplanation: 'সাক্ষীদের হাজির হতে সমন পাঠানোর পদ্ধতি (২১টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o17', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ১৭', title: 'মুলতবী (Adjournments)', originalProvision: 'শুনানি মুলতবী রাখার নিয়ম (৩টি বিধি)।', simpleExplanation: 'তারিখ পেছানো বা মুলতবী সংক্রান্ত সীমা ও নিয়ম (৩টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o18', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ১৮', title: 'মামলার শুনানি ও সাক্ষী পরীক্ষা', originalProvision: 'সাক্ষ্য গ্রহণ ও জবানবন্দি রেকর্ড (১৮টি বিধি)।', simpleExplanation: 'শুনানি ও সাক্ষীর জবানবন্দি গ্রহণের ধারাবাহিক প্রক্রিয়া (১৮টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o19', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ১৯', title: 'হলফনামা (Affidavits)', originalProvision: 'হলফনামার মাধ্যমে প্রমাণের আদেশ (৩টি বিধি)।', simpleExplanation: 'এফিডেভিটের মাধ্যমে কোনো তথ্য প্রমাণের নিয়ম (৩টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o20', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ২০', title: 'রায় ও ডিক্রি (Judgment and Decree)', originalProvision: 'রায় ঘোষণা ও ডিক্রি প্রস্তুত (২০টি বিধি)।', simpleExplanation: 'রায় ঘোষণা ও ডিক্রি লেখার সময়সীমা ও ফরম্যাট (২০টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o21', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ২১', title: 'ডিক্রি জারি (Execution of Decrees)', originalProvision: 'ডিক্রি কার্যকর করার বিস্তৃত নিয়ম (১০৩টি বিধি - দীর্ঘতম)।', simpleExplanation: 'দেওয়ানী কার্যবিধির সবচেয়ে বড় আদেশ—ডিক্রি বাস্তবায়নের ১০৩টি বিধি।', pdfPage: 5, isImportant: true },
  { id: 'cpc_o22', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ২২', title: 'পক্ষগণের মৃত্যু, বিবাহ ও দেউলিয়া', originalProvision: 'মামলা চলাকালে পক্ষের স্থলাভিষিক্ততা (১২টি বিধি)।', simpleExplanation: 'বাদী/বিবাদী মারা গেলে আইনি প্রতিনিধি যুক্ত করার নিয়ম (১২টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o23', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ২৩', title: 'মামলা প্রত্যাহার ও আপোষ-মীমাংসা', originalProvision: 'মামলা উঠিয়ে নেওয়া বা আপোষ করা (৪টি বিধি)।', simpleExplanation: 'বাদী মামলা তুলে নিলে বা দুই পক্ষ আপস করলে করণীয় (৪টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o24', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ২৪', title: 'আদালতে অর্থ জমাদান', originalProvision: 'বিবাদী কর্তৃক দাবি পরিশোধে টাকা জমা (৪টি বিধি)।', simpleExplanation: 'বিবাদী আদালতের মাধ্যমে দাবির টাকা জমা দেওয়ার নিয়ম (৪টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o25', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ২৫', title: 'খরচের জন্য জামানত', originalProvision: 'বাদীর নিকট হতে জামানত গ্রহণ (২টি বিধি)।', simpleExplanation: 'বিশেষ ক্ষেত্রে মামলার খরচের জন্য বাদীর কাছ থেকে জামানত নেওয়া (২টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o26', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ২৬', title: 'কমিশন (Commissions)', originalProvision: 'স্থানীয় তদন্ত বা হিসাবের জন্য কমিশনার (২২টি বিধি)।', simpleExplanation: 'তদন্ত, হিসাব, বাটোয়ারা বা সাক্ষী পরীক্ষার জন্য কমিশন নিয়োগ (২২টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o27', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ২৭', title: 'সরকার কর্তৃক বা বিরুদ্ধে মামলা', originalProvision: 'সরকারি মামলার বিশেষ পদ্ধতি (৮টি বিধি)।', simpleExplanation: 'সরকারের পক্ষে বা বিরুদ্ধে মামলার বিশেষ নিয়ম (৮টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o27a', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ২৭ক', title: 'শাসনতান্ত্রিক ব্যাখ্যাসংক্রান্ত মামলা', originalProvision: 'সংবিধানের ব্যাখ্যা জড়িত থাকলে রাষ্ট্রের পক্ষে নোটিশ (৪টি বিধি)।', simpleExplanation: 'সাংবিধানিক প্রশ্ন উঠলে অ্যাটর্নি জেনারেলকে নোটিশ দেওয়ার নিয়ম (৪টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o28', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ২৮', title: 'সেনাবাহিনী বা নৌবাহিনী সংক্রান্ত মামলা', originalProvision: 'প্রতিরক্ষা বাহিনীর পক্ষে মামলা পরিচালনা (৩টি বিধি)।', simpleExplanation: 'সৈনিক বা নৌসদস্যের পক্ষে মামলা পরিচালনার নিয়ম (৩টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o29', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ২৯', title: 'কর্পোরেশন কর্তৃক বা বিরুদ্ধে মামলা', originalProvision: 'কোম্পানি বা কর্পোরেশনের স্বাক্ষর ও সমন (৩টি বিধি)।', simpleExplanation: 'কোম্পানির বিরুদ্ধে মামলা ও সমন জারির নিয়ম (৩টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o30', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৩০', title: 'ফার্ম বা অংশীদারী কারবার', originalProvision: 'অংশীদারী প্রতিষ্ঠানের পক্ষে মামলা (১০টি বিধি)।', simpleExplanation: 'ব্যবসায়িক ফার্মের নামে বা বিরুদ্ধে মামলার নিয়ম (১০টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o31', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৩১', title: 'ট্রাস্টি, নির্বাহক ও প্রশাসক', originalProvision: 'অছির পক্ষে মামলা পরিচালনা (৩টি বিধি)।', simpleExplanation: 'ট্রাস্টি বা সম্পত্তি প্রশাসকের পক্ষে/বিরুদ্ধে মামলা (৩টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o32', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৩২', title: 'নাবালক ও বিকৃতমস্তিষ্ক ব্যক্তি', originalProvision: 'অভিভাবক বা বন্ধু (Next Friend) দ্বারা মামলা (১৬টি বিধি)।', simpleExplanation: 'নাবালক বা মানসিক অপ্রকৃতিস্থ ব্যক্তির মামলা অভিভাবকের মাধ্যমে পরিচালনা (১৬টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o33', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৩৩', title: 'নিঃস্ব ব্যক্তি কর্তৃক মামলা (Pauper Suits)', originalProvision: 'কোর্ট ফি ছাড়া দরিদ্রের মামলা (১৬টি বিধি)।', simpleExplanation: 'কোর্ট ফি দেওয়ার সামর্থ্য না থাকলে নিঃস্ব হিসেবে মামলা করার নিয়ম (১৬টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o34', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৩৪', title: 'বন্ধকী সম্পত্তি সংক্রান্ত মামলা', originalProvision: 'বন্ধক খালাস বা বিক্রয়ের ডিক্রি (১৫টি বিধি)।', simpleExplanation: 'বন্ধকী জমি বা সম্পত্তি সংক্রান্ত মামলার নিয়ম (১৫টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o35', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৩৫', title: 'স্বার্থবিহীন মামলা (Interpleader)', originalProvision: 'প্রকৃত পাওনাদার নির্ধারণের মামলা (৬টি বিধি)।', simpleExplanation: 'ইন্টারপ্লিডার বা স্বার্থবিহীন মামলার পদ্ধতি (৬টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o36', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৩৬', title: 'বিশেষ মামলা (Special Case)', originalProvision: 'আদালতের মতামতের জন্য চুক্তি পেশ (৬টি বিধি)।', simpleExplanation: 'উভয় পক্ষ একমত হয়ে আদালতের মতামত চাওয়ার বিশেষ নিয়ম (৬টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o37', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৩৭', title: 'হস্তান্তরযোগ্য দলিলের সংক্ষিপ্ত বিচার', originalProvision: 'চেক/প্রমিজরি নোটের দ্রুত মামলা (৭টি বিধি)।', simpleExplanation: 'চেক বা প্রমিজরি নোটের দ্রুত নিষ্পত্তিমূলক মামলা (৭টি বিধি)।', pdfPage: 5 },
  { id: 'cpc_o38', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৩৮', title: 'রায়ের পূর্বে গ্রেফতার ও ক্রোক', originalProvision: 'পালিয়ে যাওয়া বা সম্পত্তি সরানোর আশঙ্কায় ক্রোক (১৩টি বিধি)।', simpleExplanation: 'রায়ের আগেই বিবাদী পালানো বা সম্পত্তি সরানোর চেষ্টা করলে গ্রেফতার/ক্রোকের নিয়ম।', pdfPage: 5, isImportant: true },
  { id: 'cpc_o39', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৩৯', title: 'অস্থায়ী নিষেধাজ্ঞা ও অন্তর্বর্তী আদেশ', originalProvision: 'সম্পত্তি রক্ষা বা হস্তান্তরে বাধা দান (১০টি বিধি)।', simpleExplanation: 'মামলা চলাকালে সম্পত্তি নষ্ট বা হস্তান্তর ঠেকাতে অস্থায়ী নিষেধাজ্ঞা (১০টি বিধি)।', pdfPage: 5, isImportant: true },
  { id: 'cpc_o40', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৪০', title: 'রিসিভার নিয়োগ (Appointment of Receivers)', originalProvision: 'সম্পত্তি তত্ত্বাবধানের কর্মকর্তা নিয়োগ (৫টি বিধি)।', simpleExplanation: 'বিরোধীয় সম্পত্তি রক্ষণাবেক্ষণের জন্য নিরপেক্ষ রিসিভার নিয়োগ (৫টি বিধি)।', pdfPage: 5, isImportant: true },
  { id: 'cpc_o41', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৪১', title: 'মূল ডিক্রি হতে আপিল', originalProvision: 'আপিলের মেমোরেন্ডাম ও পদ্ধতি (৩৭টি বিধি)।', simpleExplanation: 'প্রথম আপিল দায়ের, শুনানি, রিমান্ড ও অতিরিক্ত সাক্ষ্য গ্রহণের ৩৭টি বিধি।', pdfPage: 5, isImportant: true },
  { id: 'cpc_o42', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৪২', title: 'আপিল ডিক্রি হতে দ্বিতীয় আপিল', originalProvision: 'দ্বিতীয় আপিলের নিয়মাবলী (১টি বিধি)।', simpleExplanation: 'আপিল ডিক্রির বিরুদ্ধে দ্বিতীয় আপিলের নিয়ম (১টি বিধি)।', pdfPage: 6 },
  { id: 'cpc_o43', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৪৩', title: 'আদেশ হতে আপিল (Appeals from Orders)', originalProvision: 'আপিলযোগ্য আদেশের তালিকা (২টি বিধি)।', simpleExplanation: 'কোন কোন আদেশের বিরুদ্ধে আপিল করা যাবে তার পূর্ণ তালিকা (২টি বিধি)।', pdfPage: 6 },
  { id: 'cpc_o44', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৪৪', title: 'নিঃস্ব ব্যক্তির আপিল', originalProvision: 'দরিদ্র ব্যক্তির আপিল দায়ের (২টি বিধি)।', simpleExplanation: 'কোর্ট ফি দিতে অক্ষম ব্যক্তির আপিল করার নিয়ম (২টি বিধি)।', pdfPage: 6 },
  { id: 'cpc_o45', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৪৫', title: 'আপিল বিভাগে আপিল', originalProvision: 'সুপ্রীম কোর্টের আপিল বিভাগে আপিল (১৬টি বিধি)।', simpleExplanation: 'সুপ্রিম কোর্টের আপিল বিভাগে আপিল করার নিয়মাবলি (১৬টি বিধি)।', pdfPage: 6 },
  { id: 'cpc_o46', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৪৬', title: 'রেফারেন্স (Reference)', originalProvision: 'হাইকোর্টে আইনি মতামত প্রেরণের নিয়ম (৭টি বিধি)।', simpleExplanation: 'হাইকোর্টে রেফারেন্স পাঠানোর পদ্ধতি (৭টি বিধি)।', pdfPage: 6 },
  { id: 'cpc_o47', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৪৭', title: 'রিভিউ (Review)', originalProvision: 'একই আদালতে রায় পুনর্বিবেচনা (৯টি বিধি)।', simpleExplanation: 'রায় বা আদেশ পুনর্বিবেচনার আবেদন ও পদ্ধতি (৯টি বিধি)।', pdfPage: 6 },
  { id: 'cpc_o48', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৪৮', title: 'বিবিধ বিধান (Miscellaneous)', originalProvision: 'প্রক্রিয়া ও বিজ্ঞপ্তি সংক্রান্ত বিধান (৩টি বিধি)।', simpleExplanation: 'নোটিশ ও অন্যান্য আনুষঙ্গিক নিয়ম (৩টি বিধি)।', pdfPage: 6 },
  { id: 'cpc_o49', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৪৯', title: 'হাইকোর্ট বিভাগ (Chartered High Courts)', originalProvision: 'বিশেষ দেওয়ানী এখতিয়ার (৩টি বিধি)।', simpleExplanation: 'হাইকোর্ট বিভাগের বিশেষ নিয়ম (৩টি বিধি)।', pdfPage: 6 },
  { id: 'cpc_o50', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৫০', title: 'ক্ষুদ্র এখতিয়ার সম্পন্ন আদালত', originalProvision: 'স্মল কজ কোর্ট বর্জিত বিধিমালা (১টি বিধি)।', simpleExplanation: 'স্মল কজ কোর্টে কোন বিধি প্রযোজ্য নয় (১টি বিধি)।', pdfPage: 6 },
  { id: 'cpc_o51', lawId: 'cpc', chapter: C_ORD, number: 'আদেশ ৫১', title: 'প্রেসিডেন্সি স্মল কজ কোর্ট', originalProvision: 'বিশেষ দেওয়ানী স্মল কজ আদালতের নিয়ম (১টি বিধি)।', simpleExplanation: 'বিশেষ স্মল কজ আদালতের নিয়ম (১টি বিধি)।', pdfPage: 6 },

  // ==================== গুরুত্বপূর্ণ বিধিসমূহ (Rules — প্রতিটি বিধি আলাদা) ====================
  { id: 'cpc_r_o1r1', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ১ বিধি ১', title: 'মোকদ্দমায় বাদীগণ', originalProvision: 'একই কার্যের ফলে সকল দাবিদার ব্যক্তি একত্রে বা পৃথকভাবে বাদী হিসেবে যুক্ত হতে পারেন।', simpleExplanation: 'একই ঘটনা থেকে অধিকার জন্মালে একাধিক ব্যক্তি একসাথে বাদী হতে পারেন।', pdfPage: 6 },
  { id: 'cpc_r_o1r2', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ১ বিধি ২', title: 'পৃথক বিচারের আদেশ', originalProvision: 'বাদীগণকে যুক্ত করলে বিলম্ব বা অসুবিধা হলে আদালত পৃথক বিচারের আদেশ দিতে পারেন।', simpleExplanation: 'একসাথে বিচারে জটিলতা হলে আদালত আলাদা বিচারের নির্দেশ দেবেন।', pdfPage: 6 },
  { id: 'cpc_r_o1r3', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ১ বিধি ৩', title: 'মোকদ্দমায় বিবাদীগণ', originalProvision: 'একই অধিকারের বিপরীতে যাদের বিরুদ্ধে প্রতিকার দাবি করা হয় তারা বিবাদী হবেন।', simpleExplanation: 'একই বিরোধে যাদের বিরুদ্ধে দাবি, তাদের সবাইকে একসাথে বিবাদী করা যায়।', pdfPage: 6 },
  { id: 'cpc_r_o1r4', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ১ বিধি ৪', title: 'সকল প্রতিকারে স্বার্থ থাকার প্রয়োজন নেই', originalProvision: 'বিবাদীদের প্রত্যেক দাবি সম্পর্কে সমান স্বার্থ থাকার প্রয়োজন নেই।', simpleExplanation: 'সব বিবাদীর বিরুদ্ধে একই পরিমাণ দাবি থাকা বাধ্যতামূলক নয়।', pdfPage: 6 },
  { id: 'cpc_r_o1r7', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ১ বিধি ৭', title: 'বিবাদী সম্পর্কে সন্দেহ', originalProvision: 'কার বিরুদ্ধে প্রতিকার চাইতে হবে সন্দেহ থাকলে বিকল্প বিবাদী যুক্ত করা যাবে।', simpleExplanation: 'কে প্রকৃত দায়ী তা নিশ্চিত না হলে একাধিক ব্যক্তিকে বিকল্প বিবাদী করা যায়।', pdfPage: 6 },
  { id: 'cpc_r_o1r8', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ১ বিধি ৮', title: 'প্রতিনিধিত্বমূলক মোকদ্দমা (Representative Suit)', originalProvision: 'জনস্বার্থে আদালতের অনুমতি নিয়ে সাধারণ স্বার্থের পক্ষে একজন মামলা পরিচালনা করতে পারেন।', simpleExplanation: 'অনেক মানুষের একই স্বার্থ হলে আদালতের অনুমতি নিয়ে একজন সবার পক্ষে মামলা চালাতে পারেন।', pdfPage: 6, isImportant: true },
  { id: 'cpc_r_o1r9', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ১ বিধি ৯', title: 'ভুল পক্ষভুক্তকরণ (Misjoinder/Non-joinder)', originalProvision: 'প্রয়োজনীয় পক্ষ যুক্ত না করলে বা অপ্রয়োজনীয় পক্ষ যুক্ত করলেও সাধারণত মামলা খারিজ হবে না (তবে আপত্তি সত্ত্বেও না করলে খারিজ)।', simpleExplanation: 'পক্ষ সংযোজনে ভুল হলেই সাধারণত মামলা খারিজ হয় না।', pdfPage: 6, isImportant: true },
  { id: 'cpc_r_o1r10', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ১ বিধি ১০', title: 'ভুল বাদীর স্থলাভিষিক্তকরণ', originalProvision: 'ভুলবশত অসৎ উদ্দেশ্য ছাড়া অন্য বাদী যুক্ত হলে আদালত নতুন বাদী সংশোধন বা যুক্ত করতে পারেন।', simpleExplanation: 'সরল বিশ্বাসে ভুল নাম এলে আদালত যেকোনো পর্যায়ে সঠিক পক্ষ যুক্ত বা বাদ দিতে পারেন।', pdfPage: 6, isImportant: true },
  { id: 'cpc_r_o3r4', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৩ বিধি ৪', title: 'আইনজীবী নিয়োগ', originalProvision: 'ওকালতনামার মাধ্যমে লিখিতভাবে আইনজীবী নিয়োগ প্রদান।', simpleExplanation: 'আদালতে মামলা পরিচালনার জন্য লিখিত ওকালতনামায় আইনজীবী নিযুক্ত করতে হয়।', pdfPage: 6 },
  { id: 'cpc_r_o4r1', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৪ বিধি ১', title: 'আরজি রেজিস্ট্রি বহি', originalProvision: 'আরজি দাখিলের পর তা রেজিস্ট্রি বইয়ে নির্দিষ্ট নম্বর সহ লিপিবদ্ধ হবে।', simpleExplanation: 'আরজি জমা হলে আদালতের মামলা রেজিস্টারে সিরিয়াল নম্বরসহ নথিভুক্ত হয়।', pdfPage: 6 },
  { id: 'cpc_r_o5r10', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৫ বিধি ১০', title: 'সমন জারির পদ্ধতি', originalProvision: 'পিয়ন বা জারি কারক দ্বারা সমনের প্রতিলিপি হস্তান্তর।', simpleExplanation: 'সরাসরি বিবাদীর হাতে সমনের কপি দিয়ে জারি সম্পন্ন করা হয়।', pdfPage: 6 },
  { id: 'cpc_r_o5r15', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৫ বিধি ১৫', title: 'পরিবারের প্রাপ্তবয়স্ক সদস্যের নিকট সমন', originalProvision: 'বিবাদী না থাকলে পরিবারের প্রাপ্তবয়স্ক সদস্যের নিকট সমন প্রদান।', simpleExplanation: 'বিবাদী বাড়িতে না থাকলে পরিবারের প্রাপ্তবয়স্ক সদস্যের হাতে সমন দেওয়া যায়।', pdfPage: 6 },
  { id: 'cpc_r_o5r19b', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৫ বিধি ১৯খ', title: 'ডাকযোগে সমন জারি', originalProvision: 'রেজিস্ট্রি ডাকযোগে প্রাপ্তি স্বীকারপত্রসহ সমন পাঠানো।', simpleExplanation: 'AD-সহ রেজিস্ট্রি ডাকযোগে বিবাদীকে সমন পাঠানো যায়।', pdfPage: 6 },
  { id: 'cpc_r_o6r14', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৬ বিধি ১৪', title: 'প্লিডিংস এ স্বাক্ষর', originalProvision: 'আরজি বা জবাবের নিচে পক্ষ ও আইনজীবীর স্বাক্ষর থাকতে হবে।', simpleExplanation: 'আরজি ও জবাব উভয়েই পক্ষ ও তার আইনজীবীর সই বাধ্যতামূলক।', pdfPage: 6 },
  { id: 'cpc_r_o6r15', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৬ বিধি ১৫', title: 'সত্যপাঠ (Verification)', originalProvision: 'প্লিডিংসে এর বিষয়বস্তু সত্য বলে ঘোষণা ও সত্যপাঠ সম্পাদন।', simpleExplanation: 'আরজি বা জবাবের তথ্য সঠিক—এই মর্মে নিচে সত্যপাঠ দিতে হয়।', pdfPage: 6 },
  { id: 'cpc_r_o6r16', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৬ বিধি ১৬', title: 'প্লিডিংস কর্তন (Striking out)', originalProvision: 'অহেতুক, কেলেঙ্কারিমূলক বা অপ্রাসঙ্গিক বিষয় আদালত কেটে বাদ দিতে পারেন।', simpleExplanation: 'অপ্রাসঙ্গিক বা আপত্তিকর বক্তব্য আদালত প্লিডিংস থেকে মুছে দিতে পারেন।', pdfPage: 6 },
  { id: 'cpc_r_o6r17', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৬ বিধি ১৭', title: 'প্লিডিংস সংশোধন (Amendment)', originalProvision: 'ন্যায় বিচারের জন্য মামলার যেকোনো পর্যায়ে আরজি বা জবাব সংশোধন করা যায়।', simpleExplanation: 'প্রকৃত বিরোধ সমাধানের জন্য যেকোনো পর্যায়ে আরজি/জবাব সংশোধনের আবেদন করা যায়।', pdfPage: 6, isImportant: true },
  { id: 'cpc_r_o6r18', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৬ বিধি ১৮', title: 'সংশোধনের সময়সীমা', originalProvision: 'আদেশের ১৪ দিনের মধ্যে সংশোধন না করলে সুযোগ বাতিল হবে।', simpleExplanation: 'সংশোধনের অনুমতি পাওয়ার ১৪ দিনের মধ্যে তা সম্পন্ন করতে হবে।', penaltyOrLimit: '১৪ দিন', pdfPage: 6, isImportant: true },
  { id: 'cpc_r_o7r1', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৭ বিধি ১', title: 'আরজির বিবরণী', originalProvision: 'আদালতের নাম, বাদীর পরিচয়, বিবাদীর পরিচয়, নালিশের কারণ ও প্রতিকার উল্লেখ থাকবে।', simpleExplanation: 'একটি বৈধ আরজিতে যেসব জরুরি তথ্য লিখতে হয় তার পূর্ণ তালিকা।', pdfPage: 6 },
  { id: 'cpc_r_o7r10', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৭ বিধি ১০', title: 'আরজি ফেরত (Return of Plaint)', originalProvision: 'উপযুক্ত এখতিয়ারসম্পন্ন আদালতে পেশ করার জন্য যেকোনো পর্যায়ে আরজি ফেরত দেওয়া হবে।', simpleExplanation: 'ভুল আদালতে মামলা হলে সঠিক আদালতে জমা দেওয়ার জন্য আরজি ফেরত দেওয়া হয়।', pdfPage: 6, isImportant: true },
  { id: 'cpc_r_o7r11', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৭ বিধি ১১', title: 'আরজি প্রত্যাখ্যান (Rejection of Plaint)', originalProvision: '৪টি কারণে আরজি প্রত্যাখ্যান: (১) নালিশের কারণ না থাকলে, (২) কম মূল্যায়ন ও সংশোধন না করলে, (৩) অপর্যাপ্ত স্ট্যাম্প, (৪) আইনি বাধার কারণে।', simpleExplanation: 'এই ৪টি গুরুতর ত্রুটি থাকলে আদালত শুরুতেই আরজি প্রত্যাখ্যান করবেন।', pdfPage: 6, isImportant: true },
  { id: 'cpc_r_o7r14', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৭ বিধি ১৪', title: 'দলিল দাখিল', originalProvision: 'আরজির ওপর ভিত্তি করা মূল দলিলসমূহ আরজির সাথেই দাখিল করতে হবে।', simpleExplanation: 'যেসব কাগজের ওপর ভিত্তি করে মামলা, সেগুলো আরজির সাথেই জমা দিতে হয়।', pdfPage: 6 },
  { id: 'cpc_r_o8r1', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৮ বিধি ১', title: 'লিখিত জবাব দাখিল', originalProvision: 'সমন জারির পর নির্দিষ্ট দিনের মধ্যে বিবাদী লিখিত জবাব পেশ করবে।', simpleExplanation: 'সমন পেয়ে নির্ধারিত সময়ের মধ্যে বিবাদীকে লিখিত উত্তর দিতে হবে।', pdfPage: 6 },
  { id: 'cpc_r_o8r6', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৮ বিধি ৬', title: 'পারস্পরিক দাবি (Set-off)', originalProvision: 'বাদীর দাবির বিপরীতে বিবাদীর পাওনা টাকা সমন্বয়ের দাবি।', simpleExplanation: 'বাদীর কাছেও বিবাদীর টাকা পাওনা থাকলে তা জবাবেই সমন্বয় চাইতে পারে।', pdfPage: 6, isImportant: true },
  { id: 'cpc_r_o8r10', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৮ বিধি ১০', title: 'জবাব দাখিলে ব্যর্থতা', originalProvision: 'বিবাদী নির্দিষ্ট সময়ে লিখিত জবাব না দিলে আদালত রায় বা সিদ্ধান্ত ঘোষণা করবেন।', simpleExplanation: 'সময়মতো জবাব না দিলে আদালত একতরফা রায় দিতে পারেন।', pdfPage: 6 },
  { id: 'cpc_r_o9r2', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৯ বিধি ২', title: 'খরচ না দেওয়ায় মামলা খারিজ', originalProvision: 'সমন জারির ফি বা খরচ না দিলে মামলা খারিজ হবে।', simpleExplanation: 'সমনের খরচ জমা না দিলে আদালত মামলা খারিজ করে দেবেন।', pdfPage: 7 },
  { id: 'cpc_r_o9r3', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৯ বিধি ৩', title: 'উভয় পক্ষের অনুপস্থিতিতে খারিজ', originalProvision: 'ধার্য তারিখে বাদী ও বিবাদী দুজনেই অনুপস্থিত থাকলে খারিজ।', simpleExplanation: 'শুনানির দিন বাদী-বিবাদী কেউই না এলে মামলা খারিজ হয়।', pdfPage: 7 },
  { id: 'cpc_r_o9r4', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৯ বিধি ৪', title: 'খারিজ মামলা পুনর্জীবিতকরণ', originalProvision: 'অনধিক ৫০০ টাকা খরচে বা নতুন মামলা দাখিলের আবেদন।', simpleExplanation: 'বিধি ২ বা ৩-এ খারিজ হলে ৫০০ টাকা খরচে পুনর্বহাল বা নতুন মামলা করা যায়।', penaltyOrLimit: 'অনধিক ৫০০ টাকা খরচ', pdfPage: 7 },
  { id: 'cpc_r_o9r5', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৯ বিধি ৫', title: 'সমন ফেরত আসার পর কালক্ষেপণ', originalProvision: 'সমন জারি ছাড়া ফেরত এলে ১ মাসের মধ্যে আবেদন না করলে খারিজ।', simpleExplanation: 'সমন ফিরে এলে ১ মাসের মধ্যে নতুন সমনের আবেদন না করলে মামলা খারিজ হয়।', penaltyOrLimit: '১ মাস', pdfPage: 7 },
  { id: 'cpc_r_o9r6', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৯ বিধি ৬', title: 'একতরফা ডিক্রি (Ex-parte Decree)', originalProvision: 'সমন জারির পর বিবাদী অনুপস্থিত থাকলে একতরফা শুনানি ও ডিক্রি প্রদান।', simpleExplanation: 'সমন পেয়েও বিবাদী না এলে আদালত বাদীর পক্ষে একতরফা ডিক্রি দেন।', pdfPage: 7, isImportant: true },
  { id: 'cpc_r_o9r8', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৯ বিধি ৮', title: 'বাদীর অনুপস্থিতিতে খারিজ', originalProvision: 'বিবাদী উপস্থিত কিন্তু বাদী অনুপস্থিত থাকলে মামলা খারিজ হবে।', simpleExplanation: 'বিবাদী এলেও বাদী না থাকলে মামলা খারিজ হয়ে যায়।', pdfPage: 7 },
  { id: 'cpc_r_o9r9', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৯ বিধি ৯', title: 'খারিজ রদের আবেদন (ছানি মামলা)', originalProvision: 'বাদীর মামলা খারিজের পর ১,০০০ টাকা খরচে রদ করার আবেদন।', simpleExplanation: 'বিধি ৮-এ খারিজ হলে ১,০০০ টাকা খরচে পুনরায় চালু করার আবেদন (ছানি মামলা)।', penaltyOrLimit: 'অনধিক ১,০০০ টাকা খরচ', pdfPage: 7, isImportant: true },
  { id: 'cpc_r_o9r13', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৯ বিধি ১৩', title: 'একতরফা ডিক্রি রদের আবেদন', originalProvision: 'সমন না পাওয়া বা উপস্থিত হতে না পারার যুক্তিসঙ্গত কারণে ৩,০০০ টাকা খরচে ৩০ দিনের মধ্যে আবেদন।', simpleExplanation: 'একতরফা ডিক্রি বাতিল করতে ৩০ দিনের মধ্যে অনধিক ৩,০০০ টাকা খরচে আবেদন করতে হয়।', penaltyOrLimit: '৩০ দিন · অনধিক ৩,০০০ টাকা', pdfPage: 7, isImportant: true },
  { id: 'cpc_r_o9r13a', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৯ বিধি ১৩ক', title: 'সরাসরি একতরফা ডিক্রি রদ', originalProvision: 'শর্ত সাপেক্ষে সরাসরি একতরফা ডিক্রি বাতিল।', simpleExplanation: 'উপযুক্ত শর্তে আদালত সরাসরি একতরফা ডিক্রি রদ করতে পারেন।', pdfPage: 7 },
  { id: 'cpc_r_o14r1', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ১৪ বিধি ১', title: 'বিচার্য বিষয় গঠন (Framing of Issues)', originalProvision: 'এক পক্ষ স্বীকার এবং অন্য পক্ষ অস্বীকার করলে তথ্যগত বা আইনগত বিচার্য বিষয় গঠন।', simpleExplanation: 'উভয় পক্ষের বিরোধের জায়গাগুলো নির্দিষ্ট করে প্রশ্ন তৈরি করাই বিচার্য বিষয় গঠন।', pdfPage: 7 },
  { id: 'cpc_r_o14r2', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ১৪ বিধি ২', title: 'আইনগত বিচার্য বিষয় প্রাধান্য', originalProvision: 'আইনগত ভুলের বিচার্য বিষয় থাকলে তা আগে নিষ্পত্তি করা।', simpleExplanation: 'মামলা আইনের প্রশ্নে নিষ্পত্তি সম্ভব হলে আদালত আগে সেটি শুনবেন।', pdfPage: 7 },
  { id: 'cpc_r_o14r5', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ১৪ বিধি ৫', title: 'বিচার্য বিষয় সংশোধন ও কর্তন', originalProvision: 'রায় ঘোষণার পূর্বে যেকোনো সময় বিচার্য বিষয় সংশোধন করা যাবে।', simpleExplanation: 'রায় দেওয়ার আগে পর্যন্ত আদালত বিচার্য বিষয় বদলাতে বা বাদ দিতে পারেন।', pdfPage: 7 },
  { id: 'cpc_r_o14r8', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ১৪ বিধি ৮', title: 'চূড়ান্ত শুনানির তারিখ', originalProvision: 'বিচার্য বিষয় গঠনের ১২০ দিনের মধ্যে চূড়ান্ত শুনানির তারিখ নির্ধারণ।', simpleExplanation: 'বিচার্য বিষয় ঠিক হওয়ার ১২০ দিনের মধ্যে চূড়ান্ত শুনানি নির্ধারণ করতে হবে।', penaltyOrLimit: '১২০ দিন', pdfPage: 7, isImportant: true },
  { id: 'cpc_r_o21r90', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ২১ বিধি ৯০', title: 'নিলাম বিক্রয় রদের আবেদন', originalProvision: 'প্রতারণা বা গুরুতর অনিয়মের কারণে নিলাম বিক্রয় রদের জন্য আবেদন।', simpleExplanation: 'নিলামে প্রতারণা বা অনিয়ম হলে তা বাতিলের আবেদন করা যায় (তামাদি ৩০ দিন)।', pdfPage: 7, isImportant: true },
  { id: 'cpc_r_o38r1', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৩৮ বিধি ১', title: 'বিবাদীর নিকট জামানত দাবি', originalProvision: 'বিবাদী দেশ ত্যাগ বা পালিয়ে যাওয়ার চেষ্টায় থাকলে হাজিরা জামানত চাওয়া।', simpleExplanation: 'বিবাদী পালাতে চাইছে মনে হলে আদালত তার কাছে হাজিরার জামানত চাইতে পারেন।', pdfPage: 7 },
  { id: 'cpc_r_o38r4', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৩৮ বিধি ৪', title: 'জামানতে ব্যর্থতায় জেল', originalProvision: 'জামানত না দিলে দেনাদারকে দেওয়ানী কারাগারে প্রেরণ।', simpleExplanation: 'নির্দেশিত জামানত দিতে না পারলে দেওয়ানী কারাগারে পাঠানো হয়।', pdfPage: 7 },
  { id: 'cpc_r_o38r5', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৩৮ বিধি ৫', title: 'রায়ের পূর্বে ক্রোক (Attachment before Judgment)', originalProvision: 'সম্পত্তি সরানোর চক্রান্ত করলে সম্পত্তি রায়ের পূর্বেই ক্রোক।', simpleExplanation: 'ডিক্রি ব্যর্থ করতে সম্পত্তি বিক্রি বা সরানোর চেষ্টা করলে রায়ের আগেই ক্রোক করা যায়।', pdfPage: 7, isImportant: true },
  { id: 'cpc_r_o39r1', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৩৯ বিধি ১', title: 'অস্থায়ী নিষেধাজ্ঞা মঞ্জুর (Temporary Injunction)', originalProvision: 'সম্পত্তি ধ্বংস বা হস্তান্তরের আশঙ্কায় আদালত অস্থায়ী নিষেধাজ্ঞা মঞ্জুর করেন।', simpleExplanation: 'জরুরি অবস্থায় বিরোধীয় সম্পত্তি রক্ষায় আদালত অস্থায়ী নিষেধাজ্ঞা দেন।', pdfPage: 7, isImportant: true },
  { id: 'cpc_r_o39r2_3', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৩৯ বিধি ২(৩)', title: 'নিষেধাজ্ঞা অমান্যের দণ্ড', originalProvision: 'আদেশ অমান্য করলে সম্পত্তি ক্রোক এবং ৬ মাসের জন্য দেওয়ানী কারাগারে আটক।', simpleExplanation: 'অস্থায়ী নিষেধাজ্ঞা ভাঙলে ক্রোক ও সর্বোচ্চ ৬ মাস দেওয়ানী কারাদণ্ড হয়।', penaltyOrLimit: '৬ মাস দেওয়ানী কারাগার', pdfPage: 7, isImportant: true },
  { id: 'cpc_r_o39r3', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৩৯ বিধি ৩', title: 'বিপরীত পক্ষকে নোটিশ', originalProvision: 'নিষেধাজ্ঞা প্রদানের পূর্বে বিবাদী পক্ষকে নোটিশ দেওয়া (জরুরি ক্ষেত্র ব্যতীত)।', simpleExplanation: 'জরুরি না হলে নিষেধাজ্ঞা দেওয়ার আগে অন্য পক্ষকে শুনানির নোটিশ দিতে হয়।', pdfPage: 7 },
  { id: 'cpc_r_o40r1', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৪০ বিধি ১', title: 'রিসিভার নিয়োগ (Receiver)', originalProvision: 'ন্যায় বিচার ও সম্পত্তি সুরক্ষায় নিরপেক্ষ ব্যক্তি বা রিসিভার নিয়োগ।', simpleExplanation: 'সম্পত্তি সঠিকভাবে দেখাশোনা ও আয়-ব্যয় সংরক্ষণের জন্য আদালত রিসিভার নিয়োগ করেন।', pdfPage: 7, isImportant: true },
  { id: 'cpc_r_o41r17', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৪১ বিধি ১৭', title: 'আপিলকারীর অনুপস্থিতিতে খারিজ', originalProvision: 'আপিলকারী শুনানির দিন অনুপস্থিত থাকলে আপিল খারিজ করা।', simpleExplanation: 'আপিলকারী শুনানিতে হাজির না হলে আপিল খারিজ হয়।', pdfPage: 7 },
  { id: 'cpc_r_o41r19a', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৪১ বিধি ১৯ক', title: 'সরাসরি আপিল পুনঃগ্রহণ', originalProvision: 'অনধিক ৫০০ টাকা খরচে আপিল সরাসরি পুনঃগ্রহণ।', simpleExplanation: 'খারিজ আপিল ৫০০ টাকা পর্যন্ত খরচে সরাসরি পুনর্বহাল করা যায়।', penaltyOrLimit: 'অনধিক ৫০০ টাকা খরচ', pdfPage: 7 },
  { id: 'cpc_r_o41r23', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৪১ বিধি ২৩', title: 'রিমান্ডে পাঠানো (Remand)', originalProvision: 'পুনর্বিচারের জন্য মামলা নিম্ন আদালতে পাঠানো।', simpleExplanation: 'প্রাথমিক বিষয়ে ভুল হলে আপিল আদালত মামলাটি নিম্ন আদালতে ফেরত পাঠান।', pdfPage: 7 },
  { id: 'cpc_r_o41r27', lawId: 'cpc', chapter: C_RULE, number: 'আদেশ ৪১ বিধি ২৭', title: 'অতিরিক্ত সাক্ষ্য গ্রহণ', originalProvision: 'আপিল আদালতে নতুন সাক্ষ্য বা দলিল গ্রহণের অনুমতি প্রদান।', simpleExplanation: 'বিশেষ যুক্তিসঙ্গত কারণে আপিল পর্যায়েও নতুন সাক্ষ্য বা কাগজ জমা দেওয়া যায়।', pdfPage: 7, isImportant: true },
];

const BN_DIGIT_MAP: Record<string, string> = {
  '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4',
  '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9',
};

function parseOrderRuleKey(numStr: string): [number, number, number, number] {
  const ascii = numStr.replace(/[০-৯]/g, (ch) => BN_DIGIT_MAP[ch] ?? ch);
  const m = ascii.match(/আদেশ\s+(\d+)([ক-হ]?)\s+বিধি\s+(\d+)([ক-হ]?)(?:\((\d+)\))?/);
  if (!m) return [999, 0, 999, 0];
  const order = Number(m[1]);
  const orderSuffix = m[2] ? m[2].charCodeAt(0) : 0;
  const rule = Number(m[3]);
  const ruleSuffix = m[4] ? m[4].charCodeAt(0) : m[5] ? Number(m[5]) : 0;
  return [order, orderSuffix, rule, ruleSuffix];
}

function getRuleChapter(numStr: string): string {
  const [order] = parseOrderRuleKey(numStr);
  if (order <= 5) return CH_R_1_5;
  if (order <= 10) return CH_R_6_10;
  if (order <= 15) return CH_R_11_15;
  if (order <= 20) return CH_R_16_20;
  if (order === 21) return CH_R_21;
  if (order <= 30) return CH_R_22_30;
  if (order <= 40) return CH_R_31_40;
  return CH_R_41_51;
}

const RULE_CHAPTER_ORDER = [
  CH_R_1_5,
  CH_R_6_10,
  CH_R_11_15,
  CH_R_16_20,
  CH_R_21,
  CH_R_22_30,
  CH_R_31_40,
  CH_R_41_51,
];

function parseSectionNumKey(numStr: string): [number, number] {
  const ascii = numStr.replace(/[০-৯]/g, (ch) => BN_DIGIT_MAP[ch] ?? ch);
  const m = ascii.match(/ধারা\s+(\d+)([ক-হ]?)(?:\((\d+)\))?/);
  if (!m) return [9999, 0];
  return [Number(m[1]), m[2] ? m[2].charCodeAt(0) : m[3] ? Number(m[3]) : 0];
}

function buildAllCpcSections(): LawSectionEntry[] {
  const existingSecs = CPC_BASE_SECTIONS.filter((s) => s.chapter === C_SEC).map((s) => ({
    ...s,
    chapter: C_SEC_FULL,
  }));
  const existingSecIds = new Set(existingSecs.map((s) => s.id));
  const extraSecs = CPC_EXTRA_SECTIONS.filter((s) => !existingSecIds.has(s.id));
  const mergedSecs = [...existingSecs, ...extraSecs].sort((a, b) => {
    const ka = parseSectionNumKey(a.number);
    const kb = parseSectionNumKey(b.number);
    return ka[0] - kb[0] || ka[1] - kb[1];
  });

  const orders = CPC_BASE_SECTIONS.filter((s) => s.chapter === C_ORD);
  const existingRules = CPC_BASE_SECTIONS.filter((s) => s.chapter === C_RULE).map((r) => ({
    ...r,
    chapter: getRuleChapter(r.number),
  }));
  const existingIds = new Set(existingRules.map((r) => r.id));
  const extraRules = [...CPC_RULES_PART_1, ...CPC_RULES_PART_2, ...CPC_RULES_PART_3].filter(
    (r) => !existingIds.has(r.id)
  );
  const mergedRules = [...existingRules, ...extraRules].sort((a, b) => {
    const chDiff = RULE_CHAPTER_ORDER.indexOf(a.chapter) - RULE_CHAPTER_ORDER.indexOf(b.chapter);
    if (chDiff !== 0) return chDiff;
    const ka = parseOrderRuleKey(a.number);
    const kb = parseOrderRuleKey(b.number);
    return ka[0] - kb[0] || ka[1] - kb[1] || ka[2] - kb[2] || ka[3] - kb[3];
  });
  return [...mergedSecs, ...orders, ...mergedRules];
}

export const CPC_SECTIONS: LawSectionEntry[] = buildAllCpcSections();
