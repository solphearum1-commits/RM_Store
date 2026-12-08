"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

export type Lang = "km" | "en";

const DICTIONARY = {
  km: {
    brandSub: "ហាងផលិតផលឌីជីថល",
    navHome: "ទំព័រដើម",
    navProducts: "ផលិតផលទាំងអស់",
    navCustom: "កុម្ម៉ង់តាមតម្រូវការ",
    navTrack: "តាមដានការបញ្ជាទិញ",
    cart: "កន្ត្រក",
    myAccount: "គណនីខ្ញុំ",
    login: "ចូលគណនី",
    loginOrReg: "ចូលគណនី / ចុះឈ្មោះ",
    logout: "ចាកចេញ",

    heroBadge: "ទីផ្សារផលិតផលឌីជីថលទំនើបនៅកម្ពុជា • ផ្ទៀងផ្ទាត់ Bakong KHQR",
    heroTitle1: "ស្វែងរក",
    heroTitleAccent: "Source Code, អាខោន AI",
    heroTitle2: "និងវគ្គសិក្សាបច្ចេកវិទ្យាទំនើប",
    heroDesc:
      "សន្សំពេលវេលាអភិវឌ្ឍន៍របស់អ្នកជាមួយកូដគុណភាពខ្ពស់ អាខោន Gemini Pro ធានាពេញលេញ និងវគ្គសិក្សាជាភាសាខ្មែរ។ ស្កេន KHQR ភ្លាម ទទួលទំនិញភ្លាមៗដោយស្វ័យប្រវត្តិ!",
    searchPlaceholder: "ស្វែងរក Source Code, Portfolio, Gemini Pro, POS...",
    browseBtn: "រកមើលផលិតផល",
    popularLabel: "ពេញនិយម៖",
    clear: "សម្អាត",

    catalogTitle: "ផលិតផលឌីជីថលពេញនិយម",
    catalogSub: "ជ្រើសរើសប្រភេទផលិតផលដែលអ្នកត្រូវការ (អត្រាប្តូរប្រាក់ 1$ = 4,100 ៛)",
    emptyTitle: "មិនមានផលិតផលត្រូវនឹងការស្វែងរករបស់អ្នកទេ",
    emptySub: "សូមសាកល្បងពាក្យគន្លឹះផ្សេង ឬជ្រើសរើសប្រភេទ «ទាំងអស់»។",
    bookingBadge: "ប្រាក់កក់ (Booking)",
    tryDemo: "សាកល្បង Demo",
    buyNowKhqr: "ទិញភ្លាម (KHQR)",
    bookServiceKhqr: "កក់សេវាកម្ម (KHQR)",
    chatAsk: "ឆាតសួរ",
    addToCartTitle: "ដាក់ចូលកន្ត្រក",
    outOfStock: "អស់ស្តុក",

    stepsEyebrow: "ងាយស្រួល • រហ័ស • សុវត្ថិភាព",
    stepsTitle: "របៀបទិញងាយៗត្រឹមតែ ៣ ជំហាន",
    stepsSub: "មិនបាច់បង្កើតគណនី មិនបាច់ផ្ញើវិក្កយបត្រ — ស្កេនបង់ប្រាក់រួចទទួលទំនិញភ្លាមៗ!",
    step1Badge: "ជំហានទី ១",
    step1Title: "ជ្រើសរើសផលិតផល",
    step1Desc: "ចុច «ទិញភ្លាម (KHQR)» លើ Source Code, វគ្គសិក្សា ឬបញ្ចូល Gmail សម្រាប់អាខោន Gemini Pro។",
    step2Badge: "ជំហានទី ២",
    step2Title: "ស្កេនបង់តាម Bakong KHQR",
    step2Desc: "ស្កេនជាមួយ Wing, ABA, ACLEDA ឬ Bakong App។ តម្លៃត្រឹមត្រូវស្វ័យប្រវត្តិ និងសុវត្ថិភាព ១០០%។",
    step3Badge: "ជំហានទី ៣",
    step3Title: "ទាញយក ZIP ឬទទួលភ្លាមៗ",
    step3Desc: "ប្រព័ន្ធផ្ទៀងផ្ទាត់ Bakong ស្វ័យប្រវត្តិក្នុងប៉ុន្មានវិនាទី និងបើកប៊ូតុងទាញយក ZIP ជូនភ្លាមៗ!",

    faqEyebrow: "សំណួរ និងចម្លើយ (FAQ)",
    faqTitle: "សំណួរដែលអតិថិជនសួរញឹកញាប់",
    faqs: [
      {
        q: "តើបង់ប្រាក់តាម KHQR រួច ទទួលបានទំនិញដោយរបៀបណា?",
        a: "បន្ទាប់ពីស្កេនបង់ប្រាក់ជាមួយ Wing, ABA, ACLEDA ឬ Bakong App ប្រព័ន្ធនឹងផ្ទៀងផ្ទាត់ស្វ័យប្រវត្តិក្នុងរយៈពេល ៤-១០ វិនាទី ហើយប៊ូតុង «ទាញយក ZIP» និងព័ត៌មានទំនិញនឹងបើកបង្ហាញភ្លាមៗនៅលើអេក្រង់របស់អ្នក។",
      },
      {
        q: "ទិញអាខោន Gemini Pro ត្រូវផ្តល់ពាក្យសម្ងាត់ Gmail របស់ខ្ញុំដែរឬទេ?",
        a: "ទេ! មិនបាច់ផ្តល់ពាក្យសម្ងាត់ឡើយ។ អ្នកគ្រាន់តែបញ្ចូលអាសយដ្ឋាន Gmail (@gmail.com) របស់អ្នកប៉ុណ្ណោះ Admin នឹងដំឡើង/អញ្ជើញចូលប្រើប្រាស់ដោយសុវត្ថិភាព ១០០% និងមានការធានាពេញរយៈពេលប្រើប្រាស់។",
      },
      {
        q: "តើ Source Code ដែលទិញទៅអាចយកទៅកែប្រែ ឬប្រើក្នុងអាជីវកម្មបានទេ?",
        a: "បានពេញលេញ! រាល់ Source Code ទាំងអស់ត្រូវបានបង្រួមជាឯកសារ ZIP ស្អាត មានឯកសារណែនាំដំឡើង ហើយអ្នកអាចយកទៅកែប្រែប្រើសម្រាប់ហាង ក្រុមហ៊ុន ឬគម្រោងផ្ទាល់ខ្លួនបានដោយសេរី។",
      },
      {
        q: "ប្រសិនបើខ្ញុំជួបបញ្ហាដំឡើង ឬបង់ប្រាក់ហើយមិនទាន់ឃើញទាញយក ត្រូវធ្វើយ៉ាងណា?",
        a: "អ្នកអាចយកលេខកូដបញ្ជាទិញ (ឧ. KDS-1001) មកពិនិត្យក្នុងទំព័រ «តាមដានការបញ្ជាទិញ» ឬចុចប៊ូតុងជំនួយ Telegram ខាងក្រោមស្តាំ ក្រុមការងាររបស់យើងត្រៀមជួយដោះស្រាយ ២៤/៧។",
      },
    ],

    customBadge: "សេវាកម្មតាមតម្រូវការ",
    customTitle: "កុម្ម៉ង់តាមតម្រូវការ",
    customDesc:
      "ចង់បានវេបសាយផ្ទាល់ខ្លួន, ប្រព័ន្ធគ្រប់គ្រងអាជីវកម្ម, Telegram Bot ឬអាខោនឌីជីថលពិសេស? បំពេញទម្រង់ខាងស្តាំ ក្រុមការងាររបស់យើងនឹងទាក់ទងអ្នកភ្លាមៗតាម Telegram!",
    customBenefitTitle: "អត្ថប្រយោជន៍ដែលអ្នកទទួលបាន៖",
    customBenefits: [
      "• ប្រឹក្សាយោបល់បច្ចេកទេស និងប៉ាន់ស្មានតម្លៃដោយឥតគិតថ្លៃ",
      "• កូដស្អាត ទំនើប ងាយស្រួលពង្រីកបន្ថែមនៅថ្ងៃអនាគត",
      "• ធានាការគាំទ្របច្ចេកទេសក្រោយប្រគល់គម្រោង",
    ],
    customSuccessTitle: "បានផ្ញើសំណើដោយជោគជ័យ!",
    customSuccessDesc: "ក្រុមការងារ RM_Store បានទទួលសំណើរបស់អ្នកហើយ នឹងទាក់ទងឆ្លើយតបក្នុងពេលឆាប់ៗ។",
    customName: "ឈ្មោះរបស់អ្នក *",
    customTelegram: "Telegram ទំនាក់ទំនង *",
    customService: "ប្រភេទសេវាកម្ម *",
    customBudget: "ថវិកាប៉ាន់ស្មាន (USD) *",
    customDetails: "ព័ត៌មានលម្អិតអំពីគម្រោង *",
    customDetailsPlaceholder: "សូមពិពណ៌នាមុខងារដែលអ្នកចង់បាន រយៈពេល ឬតម្រូវការពិសេសផ្សេងៗ...",
    customSubmit: "ផ្ញើសំណើកុម្ម៉ង់ឥឡូវនេះ",
    customSubmitting: "កំពុងផ្ញើសំណើ...",

    cartTitle: "កន្ត្រកទំនិញរបស់អ្នក",
    cartEmpty: "កន្ត្រករបស់អ្នកនៅទទេ",
    cartEmptySub: "សូមជ្រើសរើសផលិតផលឌីជីថលដែលអ្នកពេញចិត្តដាក់ចូលកន្ត្រក។",
    cartContinue: "បន្តទិញទំនិញ",
    cartTotalUsd: "សរុបជាដុល្លារ (USD)",
    cartTotalKhr: "សរុបជារៀល (1$ = 4,100៛)",
    cartCheckoutBtn: "បន្តទៅការទូទាត់ KHQR",

    footerDesc:
      "ទីផ្សារផលិតផលឌីជីថលគុណភាពខ្ពស់នៅកម្ពុជា — Source Code, អាខោន Gemini Pro, វគ្គបង្រៀនសរសេរកូដ និងសេវាកម្មបង្កើតវេបសាយតាមតម្រូវការ។",
    footerQuickLinks: "តំណភ្ជាប់រហ័ស",
    footerHistory: "ប្រវត្តិការទិញរបស់ខ្ញុំ",
    footerContact: "ទំនាក់ទំនង & សុវត្ថិភាព",
    footerPayNote: "ទូទាត់តាម KHQR (Wing / ABA / ACLEDA) • 1 USD = 4,100 ៛",
    footerRights: "រក្សាសិទ្ធិគ្រប់យ៉ាង។",
    floatingSupport: "ជំនួយ Telegram 24/7",
  },
  en: {
    brandSub: "Digital Marketplace",
    navHome: "Home",
    navProducts: "Products",
    navCustom: "Custom Order",
    navTrack: "Track Order",
    cart: "Cart",
    myAccount: "My Account",
    login: "Sign In",
    loginOrReg: "Sign In / Register",
    logout: "Sign Out",

    heroBadge: "Modern Digital Marketplace in Cambodia • Bakong KHQR Verified",
    heroTitle1: "Discover Premium",
    heroTitleAccent: "Source Codes, AI Accounts",
    heroTitle2: "& Modern Tech Courses",
    heroDesc:
      "Accelerate your projects with production-ready source codes, guaranteed Gemini Pro accounts, and practical Khmer coding courses. Scan KHQR and unlock your download instantly!",
    searchPlaceholder: "Search Source Code, Portfolio, Gemini Pro, POS...",
    browseBtn: "Explore Products",
    popularLabel: "Popular:",
    clear: "Clear",

    catalogTitle: "Featured Digital Products",
    catalogSub: "Choose a category to explore (Exchange rate: $1 = 4,100 ៛)",
    emptyTitle: "No products match your search",
    emptySub: "Try a different keyword or select the 'All' category.",
    bookingBadge: "Booking Deposit",
    tryDemo: "Live Demo",
    buyNowKhqr: "Buy Now (KHQR)",
    bookServiceKhqr: "Book Service (KHQR)",
    chatAsk: "Chat",
    addToCartTitle: "Add to Cart",
    outOfStock: "Out of Stock",

    stepsEyebrow: "Simple • Fast • Secure",
    stepsTitle: "How It Works in 3 Easy Steps",
    stepsSub: "No account required, no receipt upload — scan KHQR and download instantly!",
    step1Badge: "Step 1",
    step1Title: "Pick Your Product",
    step1Desc: "Click 'Buy Now (KHQR)' on any Source Code or Course, or enter your Gmail for Gemini Pro.",
    step2Badge: "Step 2",
    step2Title: "Scan Bakong KHQR",
    step2Desc: "Pay securely with Wing, ABA, ACLEDA, or Bakong App with exact auto-filled amount.",
    step3Badge: "Step 3",
    step3Title: "Instant ZIP Download",
    step3Desc: "Bakong verifies your payment automatically in seconds and unlocks your ZIP download right away!",

    faqEyebrow: "Questions & Answers (FAQ)",
    faqTitle: "Frequently Asked Questions",
    faqs: [
      {
        q: "How do I receive my digital product after paying via KHQR?",
        a: "After scanning with Wing, ABA, ACLEDA, or Bakong App, our server automatically verifies payment within 4–10 seconds and unlocks your direct ZIP download button right on screen.",
      },
      {
        q: "Do I need to share my Gmail password when buying Gemini Pro?",
        a: "No! You never share your password. Simply enter your personal @gmail.com address and we activate your Gemini Pro access safely with full warranty coverage.",
      },
      {
        q: "Can I customize and use purchased Source Codes for real projects?",
        a: "Yes! Every Source Code comes cleanly packaged as a ZIP with setup documentation, ready for you to customize and deploy for personal or client business projects.",
      },
      {
        q: "What if I need setup help or have a payment question?",
        a: "Use your Order Code (e.g. KDS-1001) on the Track Order page or tap the floating Telegram Support button at the bottom-right — our team is available 24/7.",
      },
    ],

    customBadge: "Tailored Solutions",
    customTitle: "Request Custom Service",
    customDesc:
      "Need a custom business website, POS system, Telegram Bot, or special digital account? Fill out the form and our team will reach out quickly on Telegram!",
    customBenefitTitle: "What you get with RM_Store:",
    customBenefits: [
      "• Free technical consultation & transparent project quote",
      "• Clean, modern, scalable production code",
      "• Dedicated post-delivery technical support",
    ],
    customSuccessTitle: "Request Sent Successfully!",
    customSuccessDesc: "The RM_Store team has received your inquiry and will reply to you shortly.",
    customName: "Your Name *",
    customTelegram: "Telegram Contact *",
    customService: "Service Type *",
    customBudget: "Estimated Budget (USD) *",
    customDetails: "Project Details *",
    customDetailsPlaceholder: "Describe the features, timeline, or special requirements you need...",
    customSubmit: "Send Custom Request",
    customSubmitting: "Sending request...",

    cartTitle: "Your Shopping Cart",
    cartEmpty: "Your cart is empty",
    cartEmptySub: "Browse our digital catalog and add items to your cart.",
    cartContinue: "Continue Shopping",
    cartTotalUsd: "Total (USD)",
    cartTotalKhr: "Total in KHR ($1 = 4,100 ៛)",
    cartCheckoutBtn: "Proceed to KHQR Checkout",

    footerDesc:
      "Cambodia's modern digital marketplace — Source Codes, Gemini Pro Accounts, Coding Courses, and Custom Digital Services.",
    footerQuickLinks: "Quick Links",
    footerHistory: "My Purchase History",
    footerContact: "Contact & Security",
    footerPayNote: "Secure KHQR Payments (Wing / ABA / ACLEDA) • $1 = 4,100 ៛",
    footerRights: "All rights reserved.",
    floatingSupport: "Telegram Support 24/7",
  },
} as const;

export function getCategoryLabel(category: string, lang: Lang): string {
  const map: Record<Lang, Record<string, string>> = {
    km: {
      ALL: "ទាំងអស់",
      SOURCE_CODE: "Source Code",
      ACCOUNT: "អាខោន Gemini Pro",
      COURSE: "វគ្គបង្រៀន",
      SERVICE: "សេវាកម្មផ្សេងៗ",
    },
    en: {
      ALL: "All",
      SOURCE_CODE: "Source Code",
      ACCOUNT: "Gemini Pro",
      COURSE: "Courses",
      SERVICE: "Services",
    },
  };
  return map[lang][category] || category;
}

export function getLocalizedBuildStatus(
  buildStatus: string,
  category: string,
  lang: Lang
) {
  switch (buildStatus) {
    case "IN_PROGRESS":
      return {
        label: lang === "km" ? "កំពុងធ្វើ" : "In Progress",
        overlayClass: "bg-sky-600/95 border border-sky-300/50",
        canBuy: false,
      };
    case "NOT_OPEN":
      return {
        label: lang === "km" ? "មិនទាន់បើក" : "Coming Soon",
        overlayClass: "bg-amber-500/95 border border-amber-300/50",
        canBuy: false,
      };
    case "NOT_CREATED":
      return {
        label: lang === "km" ? "មិនទាន់បានបង្កើត" : "Not Yet Built",
        overlayClass: "bg-amber-600/95 border border-amber-300/50",
        canBuy: false,
      };
    default:
      return {
        label:
          category === "SERVICE"
            ? lang === "km"
              ? "ទទួលធ្វើ"
              : "Available"
            : category === "COURSE"
            ? lang === "km"
              ? "បើកបង្រៀន"
              : "Open Now"
            : lang === "km"
            ? "បានបង្កើត"
            : "Ready",
        overlayClass: "bg-emerald-600/95 border border-emerald-300/40",
        canBuy: true,
      };
  }
}

interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (typeof DICTIONARY)[Lang];
}

const LangContext = createContext<LangContextValue | undefined>(undefined);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("km");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("rm_store_lang");
      if (saved === "km" || saved === "en") {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem("rm_store_lang", next);
    } catch {
      // ignore
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "km" ? "en" : "km");
  }, [lang, setLang]);

  return (
    <LangContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t: DICTIONARY[lang],
      }}
    >
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
