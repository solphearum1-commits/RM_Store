import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding KhmerDigital Store database...");

  const adminPassword = await bcrypt.hash("admin123", 10);
  const customerPassword = await bcrypt.hash("customer123", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@khmerdigital.com" },
    update: {},
    create: {
      name: "អ្នកគ្រប់គ្រង KhmerDigital",
      email: "admin@khmerdigital.com",
      password: adminPassword,
      role: "ADMIN",
      telegramUsername: "@khmerdigital_admin",
    },
  });

  const customer = await prisma.user.upsert({
    where: { email: "sokha@example.com" },
    update: {},
    create: {
      name: "សុខា វិបុល",
      email: "sokha@example.com",
      password: customerPassword,
      role: "CUSTOMER",
      telegramUsername: "@sokha_dev",
    },
  });

  const products = [
    {
      title: "ប្រព័ន្ធ POS លក់ទំនិញ & ស្តុក (Next.js + Prisma)",
      slug: "nextjs-pos-inventory-system",
      description:
        "កូដពេញលេញសម្រាប់ហាងលក់ទំនិញ កាហ្វេ និងម៉ាត។ មានមុខងារស្កេនបាកូដ បោះពុម្ពវិក្កយបត្រ របាយការណ៍ប្រចាំថ្ងៃ ប្រចាំខែ គាំទ្រប្រាក់ដុល្លារ ($) និងប្រាក់រៀល (៛) ព្រមទាំងប្រព័ន្ធសិទ្ធិបុគ្គលិក។",
      priceUsd: 49.0,
      category: "SOURCE_CODE",
      imageUrl: "/images/pos-system.svg",
      demoUrl: "https://demo.khmerdigital.com/pos-system",
      deliveryContent:
        "🔗 GitHub Private Repo / ZIP Download: https://drive.google.com/drive/folders/khmerdigital-pos-v2\n📘 ឯកសារដំឡើង (Setup Guide): មានវីដេអូបង្រៀនជាភាសាខ្មែររួមបញ្ចូល\n🔑 License Key: KDS-POS-2026-LIFETIME",
      stock: 99,
      isActive: true,
    },
    {
      title: "វេបសាយ E-Commerce លក់ទំនិញអនឡាញ + KHQR",
      slug: "ecommerce-khqr-fullstack-template",
      description:
        "Source Code វេបសាយលក់ទំនិញទំនើប សាងសង់ដោយ Next.js 15, Tailwind CSS និង Prisma។ មាន Cart Drawer, ប្រព័ន្ធបង់ប្រាក់ KHQR, Telegram Notification និង Admin Dashboard ពេញលេញ។",
      priceUsd: 39.0,
      category: "SOURCE_CODE",
      imageUrl: "/images/ecommerce-code.svg",
      demoUrl: "https://demo.khmerdigital.com/ecommerce",
      deliveryContent:
        "🔗 Download Source Code (v3.1): https://drive.google.com/file/d/khmerdigital-ecommerce-kit\n📦 រួមបញ្ចូល: Full Frontend, Backend API, Prisma Schema, Telegram Bot Script",
      stock: 99,
      isActive: true,
    },
    {
      title: "អាខោន Gemini Pro + Google One 2TB (១ ខែ)",
      slug: "gemini-pro-account-1-month",
      description:
        "ប្រើប្រាស់ Gemini Advanced (2.5 Pro), Deep Research, ភ្ជាប់ក្នុង Gmail/Docs និងទទួលបានទំហំផ្ទុក Google Drive 2TB។ ធានាពេញ ៣០ ថ្ងៃ និងជួយដោះស្រាយបញ្ហា ២៤/៧។",
      priceUsd: 5.5,
      category: "ACCOUNT",
      imageUrl: "/images/gemini-1m.svg",
      demoUrl: null,
      deliveryContent:
        "📧 វិធីទទួលអាខោន: សូមផ្ញើ Email របស់អ្នកមកកាន់ @khmerdigital_admin ឬប្រើ Invite Link ខាងក្រោម:\n🔗 Family / Workspace Activation: https://one.google.com/invite/kds-gemini-1m\n🛡️ លេខកូដធានា: KDS-GEM1M-WARRANTY",
      stock: 25,
      isActive: true,
    },
    {
      title: "អាខោន Gemini Pro + Google One 2TB (១ ឆ្នាំពេញ)",
      slug: "gemini-pro-account-1-year",
      description:
        "កញ្ចប់សន្សំសំចៃបំផុត! ប្រើប្រាស់ Gemini Pro ពេញ ១២ ខែ រួមជាមួយ Google One 2TB, NotebookLM Plus និងមុខងារ AI ថ្មីៗបំផុតពី Google។ ធានាពេញ ១ ឆ្នាំ។",
      priceUsd: 35.0,
      category: "ACCOUNT",
      imageUrl: "/images/gemini-1y.svg",
      demoUrl: null,
      deliveryContent:
        "📧 ព័ត៌មានបើកដំណើរការ ១ ឆ្នាំ:\n🔗 Activation Portal: https://khmerdigital.com/claim/gemini-1year\n🔑 Voucher Code: KDS-GEM1Y-PRO2026\n💬 ជំនួយបន្ទាន់ Telegram: @khmerdigital_admin",
      stock: 15,
      isActive: true,
    },
    {
      title: "វគ្គសិក្សា Full-Stack Next.js 15 & Prisma ជាភាសាខ្មែរ",
      slug: "fullstack-nextjs-prisma-khmer-course",
      description:
        "រៀនសាងសង់វេបសាយកម្រិតក្រុមហ៊ុនពីសូន្យដល់ចប់ជាភាសាខ្មែរ (វីដេអូ ៤៥ មេរៀន HD)។ គ្របដណ្តប់ TypeScript, Tailwind CSS, Prisma ORM, NextAuth, API Design និងការ Deploy ឡើង Production។",
      priceUsd: 29.0,
      category: "COURSE",
      imageUrl: "/images/course-nextjs.svg",
      demoUrl: "https://demo.khmerdigital.com/course-preview",
      deliveryContent:
        "🎓 ចូលរៀនក្នុង Telegram Private Group & Portal:\n🔗 Course Portal: https://learn.khmerdigital.com/courses/nextjs-fullstack\n💬 Telegram Group សួរសំណួរ: https://t.me/+KhmerDigitalNextJS15\n📂 Source Code មេរៀនទាំងអស់មានក្នុង Portal",
      stock: 999,
      isActive: true,
    },
    {
      title: "វគ្គសិក្សា Python & Telegram Bot Automation",
      slug: "python-telegram-bot-automation-course",
      description:
        "រៀនបង្កើត Telegram Bot សម្រាប់អាជីវកម្ម លក់ទំនិញស្វ័យប្រវត្តិ ភ្ជាប់ Google Sheets, AI Chatbot និង Webhook ដោយប្រើ Python។ មានឧទាហរណ៍ជាក់ស្តែង ១០+ គម្រោង។",
      priceUsd: 19.0,
      category: "COURSE",
      imageUrl: "/images/course-python.svg",
      demoUrl: "https://demo.khmerdigital.com/python-bot-preview",
      deliveryContent:
        "🎓 តំណភ្ជាប់វគ្គសិក្សា Python Bot:\n🔗 Video Playlist (HD): https://learn.khmerdigital.com/courses/python-telegram-bot\n📁 Starter Templates: https://github.com/khmerdigital/python-bot-templates",
      stock: 999,
      isActive: true,
    },
    {
      title: "សេវាកម្មបង្កើតវេបសាយក្រុមហ៊ុន / Landing Page",
      slug: "custom-company-website-service",
      description:
        "រចនា និងអភិវឌ្ឍវេបសាយក្រុមហ៊ុនទំនើប រហ័ស ស្អាតលើទូរស័ព្ទ និងកុំព្យូទ័រ មាន SEO ល្អ ភ្ជាប់ Domain & Hosting និងប្រព័ន្ធគ្រប់គ្រងខ្លឹមសារងាយស្រួល។ រយៈពេលធ្វើ ៥-៧ ថ្ងៃ។",
      priceUsd: 150.0,
      category: "SERVICE",
      imageUrl: "/images/service-web.svg",
      demoUrl: "https://demo.khmerdigital.com/portfolio",
      deliveryContent:
        "🤝 សូមអរគុណសម្រាប់ការកក់សេវាកម្ម!\n📋 សូមបំពេញព័ត៌មានគម្រោងនៅ: https://khmerdigital.com/onboarding/web\n💬 ក្រុមការងារបច្ចេកទេសនឹងទាក់ទងអ្នកតាម Telegram ក្នុងរយៈពេល ៣០ នាទី (@khmerdigital_admin)",
      stock: 10,
      isActive: true,
    },
    {
      title: "សេវាកម្មបង្កើតប្រព័ន្ធ Telegram Bot លក់ទំនិញស្វ័យប្រវត្តិ",
      slug: "custom-telegram-shop-bot-service",
      description:
        "បង្កើត Telegram Mini App ឬ Shop Bot តាមតម្រូវការអាជីវកម្មរបស់អ្នក មានមុខងារបង្ហាញផលិតផល ទទួលការបង់ប្រាក់ KHQR ផ្ញើរបាយការណ៍លក់ និងគ្រប់គ្រងអតិថិជន។",
      priceUsd: 89.0,
      category: "SERVICE",
      imageUrl: "/images/service-bot.svg",
      demoUrl: null,
      deliveryContent:
        "🤖 ការចាប់ផ្តើមគម្រោង Telegram Bot:\n📋 Project Brief Form: https://khmerdigital.com/onboarding/bot\n💬 ទាក់ទងអ្នកអភិវឌ្ឍន៍ផ្ទាល់: @khmerdigital_admin",
      stock: 10,
      isActive: true,
    },
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    });
  }

  // Create a sample approved order for the demo customer so the Customer Portal is immediately rich
  const existingOrder = await prisma.order.findUnique({
    where: { orderCode: "KDS-1001" },
  });

  if (!existingOrder) {
    const posProduct = await prisma.product.findUnique({
      where: { slug: "nextjs-pos-inventory-system" },
    });
    if (posProduct) {
      await prisma.order.create({
        data: {
          orderCode: "KDS-1001",
          userId: customer.id,
          customerName: customer.name,
          customerTelegram: customer.telegramUsername ?? "@sokha_dev",
          totalUsd: posProduct.priceUsd,
          totalKhr: Math.round(posProduct.priceUsd * 4100),
          paymentStatus: "APPROVED",
          receiptImageUrl: "/khqr-placeholder.svg",
          items: {
            create: [
              {
                productId: posProduct.id,
                quantity: 1,
                priceUsd: posProduct.priceUsd,
              },
            ],
          },
        },
      });
    }
  }

  console.log(`Seeded admin: ${admin.email}, customer: ${customer.email}, and ${products.length} products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
