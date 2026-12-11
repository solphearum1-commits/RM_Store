import { readFile } from "fs/promises";
import path from "path";
import { prisma } from "@/lib/prisma";
import { formatUsd, formatKhr, CATEGORY_LABELS, PAYMENT_STATUS_LABELS } from "@/lib/utils";

const BOT_TOKEN = () => process.env.TELEGRAM_BOT_TOKEN || "";
const ADMIN_CHAT_ID = () => process.env.TELEGRAM_ADMIN_CHAT_ID || "";
const SITE_URL = () => {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXTAUTH_URL || "";
  if (configured && !configured.includes("localhost") && !configured.includes("127.0.0.1")) {
    return configured.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "https://rm-store-xi.vercel.app";
};

interface TelegramUpdate {
  update_id: number;
  message?: {
    message_id: number;
    chat: { id: number; first_name?: string; username?: string };
    text?: string;
    reply_to_message?: {
      message_id: number;
      text?: string;
    };
  };
  callback_query?: {
    id: string;
    from: { id: number; first_name?: string; username?: string };
    message?: { chat: { id: number }; message_id: number };
    data?: string;
  };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function tgCall(method: string, payload: Record<string, unknown>) {
  const token = BOT_TOKEN();
  if (!token) return null;

  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || (data && data.ok === false)) {
    console.error(`[Telegram Bot] ${method} failed:`, data || res.status);
  }
  return data;
}

async function sendText(
  chatId: number | string,
  text: string,
  replyMarkup?: Record<string, unknown>
) {
  return tgCall("sendMessage", {
    chat_id: chatId,
    text,
    parse_mode: "HTML",
    disable_web_page_preview: true,
    ...(replyMarkup ? { reply_markup: replyMarkup } : {}),
  });
}

async function sendZipDocument(
  chatId: number | string,
  storedFileName: string,
  displayName: string,
  caption: string
) {
  const token = BOT_TOKEN();
  if (!token) return false;

  try {
    const safeName = path.basename(storedFileName);
    let buffer: Buffer;
    const dbFile = await prisma.deliverableFile.findUnique({
      where: { fileKey: safeName },
      select: { data: true },
    });
    if (dbFile?.data) {
      buffer = Buffer.from(dbFile.data);
    } else {
      const fullPath = path.join(process.cwd(), "storage", "deliverables", safeName);
      buffer = await readFile(fullPath);
    }

    const formData = new FormData();
    formData.append("chat_id", String(chatId));
    formData.append("caption", caption);
    formData.append(
      "document",
      new Blob([new Uint8Array(buffer)], { type: "application/zip" }),
      displayName || "download.zip"
    );

    const res = await fetch(
      `https://api.telegram.org/bot${token}/sendDocument`,
      {
        method: "POST",
        body: formData,
      }
    );
    return res.ok;
  } catch (err) {
    console.error("[Telegram Bot] sendDocument failed:", err);
    return false;
  }
}

function mainMenuKeyboard() {
  return {
    inline_keyboard: [
      [
        { text: "🛍️ មើលផលិតផល", callback_data: "menu:products" },
        { text: "📦 ទទួលទំនិញ", callback_data: "menu:track" },
      ],
      [
        { text: "💬 ឆាតសួរក្រុមការងារ", callback_data: "menu:support" },
        { text: "🌐 បើកវេបសាយ", url: SITE_URL() },
      ],
    ],
  };
}

async function handleOrderLookup(chatId: number | string, rawCode: string) {
  const code = rawCode.trim().toUpperCase();
  const order = await prisma.order.findUnique({
    where: { orderCode: code },
    include: {
      items: {
        include: {
          product: true,
        },
      },
    },
  });

  if (!order) {
    await sendText(
      chatId,
      `❌ រកមិនឃើញលេខកូដបញ្ជាទិញ <code>${escapeHtml(code)}</code> ទេ។\nសូមពិនិត្យលេខកូដម្តងទៀត (ឧ. <code>KDS-1001</code>)។`
    );
    return;
  }

  const statusKh = PAYMENT_STATUS_LABELS[order.paymentStatus] || order.paymentStatus;
  const itemSummary = order.items
    .map((i) => `• ${escapeHtml(i.product.title)} (x${i.quantity})`)
    .join("\n");

  const headerLines = [
    `📦 <b>ព័ត៌មានការបញ្ជាទិញ ${escapeHtml(order.orderCode)}</b>`,
    `👤 អតិថិជន: ${escapeHtml(order.customerName)}`,
    ...(order.customerGmail
      ? [`📧 Gmail: <code>${escapeHtml(order.customerGmail)}</code>`]
      : []),
    `💵 សរុប: <b>${formatUsd(order.totalUsd)}</b> (${formatKhr(order.totalKhr, true)})`,
    `📌 ស្ថានភាព: <b>${escapeHtml(statusKh)}</b>`,
    ``,
    `🛒 <b>ទំនិញ:</b>`,
    itemSummary,
  ];

  if (order.paymentStatus !== "APPROVED") {
    headerLines.push(
      ``,
      order.paymentStatus === "REJECTED"
        ? `⚠️ ការបង់ប្រាក់ត្រូវបានបដិសេធ។ សូមទាក់ទង Admin ដើម្បីជំនួយ។`
        : `⏳ កំពុងរង់ចាំការទូទាត់/អនុម័ត។ ពេលបង់ប្រាក់ KHQR រួច សូមវាយ <code>${escapeHtml(order.orderCode)}</code> ម្តងទៀតដើម្បីទទួលទំនិញ!`
    );
    await sendText(chatId, headerLines.join("\n"));
    return;
  }

  headerLines.push(``, `🔓 <b>ទំនិញត្រូវបានដោះសោរួចរាល់!</b>`);
  await sendText(chatId, headerLines.join("\n"));

  // Send deliveredAccount, deliveryContent & ZIP files for each item
  for (const item of order.items) {
    if (item.deliveredAccount) {
      await sendText(
        chatId,
        `🔑 <b>គណនី Gmail របស់អ្នក (${escapeHtml(item.product.title)})</b>\n\n<code>${escapeHtml(
          item.deliveredAccount
        )}</code>`
      );
    }
    if (item.product.deliveryContent) {
      await sendText(
        chatId,
        `📄 <b>${escapeHtml(item.product.title)}</b>\n\n${escapeHtml(
          item.product.deliveryContent
        )}`
      );
    }

    if (item.product.deliveryFilePath) {
      const sent = await sendZipDocument(
        chatId,
        item.product.deliveryFilePath,
        item.product.deliveryFileName || `${order.orderCode}.zip`,
        `📦 ${item.product.title} (${order.orderCode})`
      );
      if (!sent) {
        await sendText(
          chatId,
          `⬇️ ទាញយកឯកសារ ZIP តាមវេបសាយ៖ ${SITE_URL()}/api/orders/${encodeURIComponent(
            order.orderCode
          )}/download/${encodeURIComponent(item.product.id)}`
        );
      }
    }
  }
}

async function handleProductsList(chatId: number | string) {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
    take: 12,
  });

  if (products.length === 0) {
    await sendText(chatId, "បច្ចុប្បន្នមិនទាន់មានផលិតផលនៅឡើយទេ។");
    return;
  }

  const lines = [
    `🛍️ <b>បញ្ជីផលិតផល RM_Store</b>`,
    ``,
    ...products.map(
      (p, idx) =>
        `${idx + 1}. <b>${escapeHtml(p.title)}</b>\n   🏷️ ${
          CATEGORY_LABELS[p.category] || p.category
        } • 💵 <b>${formatUsd(p.priceUsd)}</b> (${formatKhr(p.priceUsd)})`
    ),
    ``,
    `👉 ចូលទិញភ្លាមៗ (ស្កេន KHQR): ${SITE_URL()}`,
  ];

  await sendText(chatId, lines.join("\n"));
}

async function handleAdminStats(chatId: number | string) {
  const [approvedAgg, totalOrders, pendingCount, productCount, newReqCount] =
    await Promise.all([
      prisma.order.aggregate({
        where: { paymentStatus: "APPROVED" },
        _sum: { totalUsd: true, totalKhr: true },
      }),
      prisma.order.count(),
      prisma.order.count({ where: { paymentStatus: "PENDING" } }),
      prisma.product.count(),
      prisma.customRequest.count({ where: { status: "NEW" } }),
    ]);

  const revUsd = Number((approvedAgg._sum.totalUsd ?? 0).toFixed(2));
  const revKhr = approvedAgg._sum.totalKhr ?? Math.round(revUsd * 4100);

  await sendText(
    chatId,
    [
      `📊 <b>ស្ថិតិ RM_Store (Admin)</b>`,
      ``,
      `💰 ចំណូលសរុប (អនុម័ត): <b>${formatUsd(revUsd)}</b> (${formatKhr(revKhr, true)})`,
      `🛒 ការបញ្ជាទិញសរុប: <b>${totalOrders}</b>`,
      `⏳ កំពុងរង់ចាំអនុម័ត: <b>${pendingCount}</b>`,
      `📦 ផលិតផលសរុប: <b>${productCount}</b>`,
      `🛠️ សំណើតាមតម្រូវការថ្មី: <b>${newReqCount}</b>`,
    ].join("\n")
  );
}

async function handleAdminPending(chatId: number | string) {
  const pendingOrders = await prisma.order.findMany({
    where: { paymentStatus: "PENDING" },
    orderBy: { createdAt: "desc" },
    take: 5,
    include: {
      items: { include: { product: { select: { title: true } } } },
    },
  });

  if (pendingOrders.length === 0) {
    await sendText(chatId, "✅ មិនមានការបញ្ជាទិញកំពុងរង់ចាំអនុម័តទេ!");
    return;
  }

  for (const order of pendingOrders) {
    const itemsText = order.items
      .map((i) => `• ${escapeHtml(i.product.title)} x${i.quantity}`)
      .join("\n");

    await sendText(
      chatId,
      [
        `⏳ <b>${escapeHtml(order.orderCode)}</b> — ${formatUsd(order.totalUsd)}`,
        `👤 ${escapeHtml(order.customerName)} (${escapeHtml(order.customerTelegram)})`,
        ...(order.customerGmail
          ? [`📧 Gmail: <code>${escapeHtml(order.customerGmail)}</code>`]
          : []),
        itemsText,
      ].join("\n"),
      {
        inline_keyboard: [
          [
            {
              text: `✅ អនុម័ត ${order.orderCode}`,
              callback_data: `approve:${order.id}`,
            },
            {
              text: `❌ បដិសេធ`,
              callback_data: `reject:${order.id}`,
            },
          ],
        ],
      }
    );
  }
}

export async function processTelegramUpdate(update: TelegramUpdate) {
  // Handle Inline Keyboard Button Callbacks
  if (update.callback_query) {
    const cb = update.callback_query;
    const chatId = cb.message?.chat.id ?? cb.from.id;
    const data = cb.data || "";
    const isAdmin = Boolean(ADMIN_CHAT_ID() && String(chatId) === ADMIN_CHAT_ID());

    await tgCall("answerCallbackQuery", { callback_query_id: cb.id });

    if (data === "menu:products") {
      await handleProductsList(chatId);
      return;
    }
    if (data === "menu:track") {
      await sendText(
        chatId,
        `📦 សូមវាយលេខកូដបញ្ជាទិញរបស់អ្នក (ឧ. <code>KDS-1001</code>) ផ្ញើមកទីនេះ ខ្ញុំនឹងពិនិត្យ និងផ្ញើឯកសារ ZIP ជូនភ្លាមៗ!`
      );
      return;
    }
    if (data === "menu:pay") {
      await sendText(
        chatId,
        [
          `💳 <b>វិធីទូទាត់ប្រាក់ KHQR</b>`,
          ``,
          `1. ចូល ${SITE_URL()} ហើយចុច <b>ទិញភ្លាម (KHQR)</b>`,
          `2. ស្កេន QR ជាមួយ Wing, ABA, ACLEDA ឬ Bakong App`,
          `3. គណនីផ្លូវការ: <b>PHEARUM SOLL (Wing Bank)</b>`,
          `   • USD: <code>105 672 578</code>`,
          `   • KHR: <code>105 672 577</code>`,
          `4. បង់រួចប្រព័ន្ធបញ្ជាក់ស្វ័យប្រវត្តិ និងដោះសោ ZIP ភ្លាមៗ!`,
        ].join("\n")
      );
      return;
    }
    if (data === "menu:support") {
      await sendText(
        chatId,
        `💬 <b>ជំនួយអតិថិជន RM_Store</b>\n\nសូមវាយសំណួររបស់អ្នកផ្ញើមកទីនេះផ្ទាល់ ក្រុមការងារ RM_Store នឹងឆ្លើយតបជូនអ្នកក្នុងឆាតនេះភ្លាមៗ!`
      );
      return;
    }
    if (data === "menu:faq") {
      await sendText(
        chatId,
        [
          `❓ <b>សំណួរញឹកញាប់ (FAQ)</b>`,
          ``,
          `<b>• ទិញ Gemini Pro ត្រូវផ្តល់ Password ទេ?</b>`,
          `ទេ! ប្រើតែអាសយដ្ឋាន Gmail (@gmail.com) ប៉ុណ្ណោះ សុវត្ថិភាព ១០០%។`,
          ``,
          `<b>• បង់ KHQR រួចទាញយកនៅឯណា?</b>`,
          `ប៊ូតុងទាញយក ZIP លោតឡើងភ្លាមៗលើវេបសាយ ឬវាយលេខកូដ <code>KDS-xxxx</code> ក្នុង Bot នេះដើម្បីទទួលឯកសារ ZIP ផ្ទាល់!`,
        ].join("\n")
      );
      return;
    }

    if (isAdmin && data === "admin:stats") {
      await handleAdminStats(chatId);
      return;
    }
    if (isAdmin && data === "admin:pending") {
      await handleAdminPending(chatId);
      return;
    }
    if (isAdmin && (data.startsWith("approve:") || data.startsWith("reject:"))) {
      const [action, orderId] = data.split(":");
      const status = action === "approve" ? "APPROVED" : "REJECTED";
      try {
        const updated = await prisma.order.update({
          where: { id: orderId },
          data: { paymentStatus: status },
        });
        await sendText(
          chatId,
          status === "APPROVED"
            ? `✅ បានអនុម័តការបញ្ជាទិញ <code>${updated.orderCode}</code> រួចរាល់!`
            : `❌ បានបដិសេធការបញ្ជាទិញ <code>${updated.orderCode}</code>!`
        );
      } catch {
        await sendText(chatId, "⚠️ មិនអាចធ្វើបច្ចុប្បន្នភាពការបញ្ជាទិញនេះបានទេ។");
      }
      return;
    }
    return;
  }

  // Handle Text Messages
  const msg = update.message;
  if (!msg?.text) return;

  const chatId = msg.chat.id;
  const text = msg.text.trim();
  const isAdmin = Boolean(ADMIN_CHAT_ID() && String(chatId) === ADMIN_CHAT_ID());

  // Admin replying to a relayed customer support message -> send reply privately back to customer
  if (isAdmin && msg.reply_to_message?.text) {
    const match = msg.reply_to_message.text.match(/\[CID:(\d+)\]/);
    if (match?.[1]) {
      const targetChatId = match[1];
      await sendText(
        targetChatId,
        `💬 <b>RM_Store Support:</b>\n\n${escapeHtml(text)}`
      );
      await sendText(chatId, `✅ បានផ្ញើការឆ្លើយតបទៅអតិថិជនរួចរាល់!`);
      return;
    }
  }

  // /start or /start KDS-1001 or /start support deep-link
  if (text.startsWith("/start")) {
    const arg = text.split(/\s+/)[1];
    if (arg && /^KDS-\d+$/i.test(arg)) {
      await handleOrderLookup(chatId, arg);
      return;
    }
    if (arg === "support") {
      await sendText(
        chatId,
        `💬 <b>សួស្តី! ស្វាគមន៍មកកាន់ RM_Store Support</b>\n\nសូមវាយសំណួរ ឬប្រាប់ឈ្មោះផលិតផល/សេវាកម្មដែលអ្នកចង់សួរផ្ញើមកទីនេះផ្ទាល់ ក្រុមការងារយើងនឹងឆ្លើយតបជូនអ្នកភ្លាមៗ!`
      );
      return;
    }

    const name = msg.chat.first_name || "មិត្តភក្តិ";
    await sendText(
      chatId,
      [
        `សួស្តី <b>${escapeHtml(name)}</b>! 👋`,
        `ស្វាគមន៍មកកាន់ <b>RM_Store</b> 🤖`,
        ``,
        `សូមជ្រើសរើសម៉ឺនុយខាងក្រោម ឬវាយសំណួរ / លេខកូដបញ្ជាទិញ (ឧ. <code>KDS-1001</code>) ផ្ទាល់បានភ្លាមៗ៖`,
      ].join("\n"),
      mainMenuKeyboard()
    );
    return;
  }

  if (text.startsWith("/products")) {
    await handleProductsList(chatId);
    return;
  }

  if (text.startsWith("/track")) {
    const arg = text.split(/\s+/)[1];
    if (arg) {
      await handleOrderLookup(chatId, arg);
    } else {
      await sendText(
        chatId,
        `📦 សូមវាយលេខកូដបញ្ជាទិញ ឧទាហរណ៍៖ <code>/track KDS-1001</code> ឬវាយ <code>KDS-1001</code> ផ្ទាល់។`
      );
    }
    return;
  }

  // Direct order code message (e.g., "KDS-1001")
  if (/^KDS-\d+$/i.test(text)) {
    await handleOrderLookup(chatId, text);
    return;
  }

  if (isAdmin && text.startsWith("/stats")) {
    await handleAdminStats(chatId);
    return;
  }

  if (isAdmin && text.startsWith("/pending")) {
    await handleAdminPending(chatId);
    return;
  }

  if (text.startsWith("/id")) {
    await sendText(chatId, `🆔 Chat ID របស់អ្នកគឺ៖ <code>${chatId}</code>`);
    return;
  }

  // Relay customer support messages anonymously to Admin (so Admin's personal Telegram stays private!)
  if (!isAdmin && !text.startsWith("/") && ADMIN_CHAT_ID()) {
    const senderName = msg.chat.first_name || "អតិថិជន";
    const senderHandle = msg.chat.username ? ` (@${msg.chat.username})` : "";
    await sendText(
      ADMIN_CHAT_ID(),
      [
        `📩 <b>សារសួរពីអតិថិជន RM_Store</b> [CID:${chatId}]`,
        `👤 ${escapeHtml(senderName)}${escapeHtml(senderHandle)}`,
        ``,
        escapeHtml(text),
        ``,
        `💡 <i>ចុច Reply លើសារនេះដើម្បីឆ្លើយតបទៅអតិថិជន (គ្មាននរណាឃើញគណនីផ្ទាល់ខ្លួនអ្នកឡើយ)</i>`,
      ].join("\n")
    );
    await sendText(
      chatId,
      `✅ សាររបស់អ្នកត្រូវបានផ្ញើទៅក្រុមការងារ <b>RM_Store</b> រួចហើយ! សូមរង់ចាំការឆ្លើយតបនៅក្នុងឆាតនេះ។`
    );
    return;
  }

  // Default fallback reply with clean customer menu
  await sendText(
    chatId,
    `សូមជ្រើសរើសខាងក្រោម ឬវាយលេខកូដបញ្ជាទិញ (ឧ. <code>KDS-1001</code>)៖`,
    mainMenuKeyboard()
  );
}
