import { readFileSync } from "fs";
import path from "path";
import { processTelegramUpdate } from "../src/lib/telegram-bot";

// Load .env manually so `npm run bot` works standalone
function loadEnvFile() {
  try {
    const envPath = path.join(process.cwd(), ".env");
    const content = readFileSync(envPath, "utf8");
    for (const line of content.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  } catch {
    // ignore if .env is missing
  }
}

loadEnvFile();

const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) {
  console.error(
    "❌ សូមបញ្ចូល TELEGRAM_BOT_TOKEN ក្នុងឯកសារ .env ជាមុនសិន រួចសាកល្បង npm run bot ម្តងទៀត!"
  );
  process.exit(1);
}

async function startPolling() {
  // Remove webhook if previously set so getUpdates works locally
  await fetch(`https://api.telegram.org/bot${token}/deleteWebhook`, {
    method: "POST",
  });

  const meRes = await fetch(`https://api.telegram.org/bot${token}/getMe`);
  const me = await meRes.json();
  if (!me?.ok) {
    console.error("❌ TELEGRAM_BOT_TOKEN មិនត្រឹមត្រូវទេ:", me);
    process.exit(1);
  }

  console.log(
    `🤖 KhmerDigital Assistant Bot កំពុងដំណើរការ: @${me.result.username} (Polling mode)`
  );
  console.log("💡 សាកល្បងផ្ញើ /start ឬ /id ទៅកាន់ Bot របស់អ្នកលើ Telegram!");

  let offset = 0;
  while (true) {
    try {
      const res = await fetch(
        `https://api.telegram.org/bot${token}/getUpdates?timeout=30&offset=${offset}`,
        { signal: AbortSignal.timeout(35000) }
      );
      const data = await res.json();
      if (data?.ok && Array.isArray(data.result)) {
        for (const update of data.result) {
          offset = update.update_id + 1;
          await processTelegramUpdate(update).catch((err) =>
            console.error("[Bot Update Error]", err)
          );
        }
      }
    } catch (err) {
      console.error("[Bot Polling Retry]", (err as Error)?.message);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
}

startPolling();
