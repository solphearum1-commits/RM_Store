const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const ADMIN_CHAT_ID = process.env.TELEGRAM_ADMIN_CHAT_ID;

export async function sendTelegramMessage(message: string): Promise<boolean> {
  if (!BOT_TOKEN || !ADMIN_CHAT_ID) {
    console.log("[Telegram Notification - Local Preview]\n" + message);
    return false;
  }

  try {
    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: ADMIN_CHAT_ID,
        text: message,
        parse_mode: "HTML",
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("[Telegram API Error]", errorText);
      return false;
    }

    return true;
  } catch (error) {
    console.error("[Telegram Send Failed]", error);
    return false;
  }
}

export async function notifyNewOrder(params: {
  orderCode: string;
  customerName: string;
  customerTelegram: string;
  customerGmail?: string | null;
  totalUsd: number;
  totalKhr: number;
  items: { title: string; quantity: number; priceUsd: number }[];
  receiptImageUrl: string;
}) {
  const itemLines = params.items
    .map(
      (item, idx) =>
        `${idx + 1}. ${escapeHtml(item.title)} x${item.quantity} ($${(
          item.priceUsd * item.quantity
        ).toFixed(2)})`
    )
    .join("\n");

  const msg = [
    `🛒 <b>ការបញ្ជាទិញថ្មី - RM_Store</b>`,
    ``,
    `🆔 លេខកូដ: <code>${escapeHtml(params.orderCode)}</code>`,
    `👤 អតិថិជន: <b>${escapeHtml(params.customerName)}</b>`,
    `💬 Telegram: ${escapeHtml(params.customerTelegram)}`,
    ...(params.customerGmail
      ? [`📧 Gmail (Gemini Pro): <code>${escapeHtml(params.customerGmail)}</code>`]
      : []),
    `💵 សរុប: <b>$${params.totalUsd.toFixed(2)}</b> (${params.totalKhr.toLocaleString("en-US")} ៛)`,
    ``,
    `📦 <b>បញ្ជីទំនិញ:</b>`,
    itemLines,
    ``,
    `🧾 វិក្កយបត្រ: ${escapeHtml(params.receiptImageUrl)}`,
    `⏳ ស្ថានភាព: PENDING (សូមចូល Admin Dashboard ដើម្បីត្រួតពិនិត្យ)`,
  ].join("\n");

  return sendTelegramMessage(msg);
}

export async function notifyCustomRequest(params: {
  customerName: string;
  telegramContact: string;
  serviceType: string;
  budget: string;
  details: string;
}) {
  const msg = [
    `🛠️ <b>សំណើកុម្ម៉ង់តាមតម្រូវការថ្មី - RM_Store</b>`,
    ``,
    `👤 ឈ្មោះ: <b>${escapeHtml(params.customerName)}</b>`,
    `💬 Telegram: ${escapeHtml(params.telegramContact)}`,
    `🏷️ ប្រភេទសេវាកម្ម: ${escapeHtml(params.serviceType)}`,
    `💰 ថវិកាប៉ាន់ស្មាន: <b>${escapeHtml(params.budget)}</b>`,
    ``,
    `📝 <b>ព័ត៌មានលម្អិត:</b>`,
    escapeHtml(params.details),
  ].join("\n");

  return sendTelegramMessage(msg);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
