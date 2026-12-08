import { BakongKHQR, khqrData, IndividualInfo } from "bakong-khqr";
import QRCode from "qrcode";

export interface GeneratedKhqr {
  khqrString: string;
  md5: string;
  qrImageDataUrl: string;
  expiresAt: number;
}

export interface BakongCheckResult {
  paid: boolean;
  txHash?: string;
  amount?: number;
  currency?: string;
  fromAccountId?: string;
  message: string;
}

export function isBakongConfigured(): boolean {
  return Boolean(
    process.env.BAKONG_API_TOKEN && process.env.BAKONG_ACCOUNT_ID
  );
}

/**
 * Generates an EMVCo Dynamic KHQR bound to the exact USD amount and orderCode.
 * Runs strictly on the server so merchant settings and amounts cannot be tampered with.
 */
export async function generateDynamicKhqr(params: {
  amountUsd: number;
  orderCode: string;
}): Promise<GeneratedKhqr | null> {
  const accountId = process.env.BAKONG_ACCOUNT_ID || "wing_khqr@wing";
  const accountInfoUsd = process.env.BAKONG_ACCOUNT_INFO_USD || "105672578";
  const acquiringBank = process.env.BAKONG_ACQUIRING_BANK || "Wing Bank";
  const merchantName = process.env.BAKONG_MERCHANT_NAME || "PHEARUM SOLL";
  const merchantCity = process.env.BAKONG_MERCHANT_CITY || "Phnom Penh";

  const expiresAt = Date.now() + 30 * 60 * 1000; // 30 minutes

  const optionalData = {
    currency: khqrData.currency.usd,
    amount: Number(params.amountUsd.toFixed(2)),
    billNumber: params.orderCode,
    storeLabel: "RM_Store",
    terminalLabel: "WEB",
    expirationTimestamp: expiresAt,
    accountInformation: accountInfoUsd,
    acquiringBank,
  };

  const individualInfo = new IndividualInfo(
    accountId,
    merchantName,
    merchantCity,
    optionalData
  );

  const khqr = new BakongKHQR();
  const response = khqr.generateIndividual(individualInfo);

  if (!response?.data?.qr || !response?.data?.md5) {
    console.error("[BakongKHQR] Failed to generate QR:", response?.status);
    return null;
  }

  const qrImageDataUrl = await QRCode.toDataURL(response.data.qr, {
    width: 320,
    margin: 2,
    errorCorrectionLevel: "M",
    color: {
      dark: "#0f172a",
      light: "#ffffff",
    },
  });

  return {
    khqrString: response.data.qr,
    md5: response.data.md5,
    qrImageDataUrl,
    expiresAt,
  };
}

/**
 * Verifies payment status directly against Bakong Open API using the server-side JWT token.
 * Token is NEVER exposed to clients or returned in logs/errors.
 */
export async function checkBakongTransactionByMd5(
  md5: string,
  expectedUsd: number
): Promise<BakongCheckResult> {
  const token = process.env.BAKONG_API_TOKEN;
  const baseUrl =
    process.env.BAKONG_API_BASE_URL || "https://api-bakong.nbc.gov.kh";

  if (!token) {
    return {
      paid: false,
      message: "Bakong API Token មិនទាន់ត្រូវបានកំណត់នៅលើ Server ទេ",
    };
  }

  try {
    const res = await fetch(`${baseUrl}/v1/check_transaction_by_md5`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ md5 }),
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });

    if (res.status === 401 || res.status === 403) {
      return {
        paid: false,
        message: "Bakong Token ផុតកំណត់ ឬមិនត្រឹមត្រូវ — សូមទាក់ទង Admin",
      };
    }

    if (!res.ok) {
      return {
        paid: false,
        message: "មិនអាចតភ្ជាប់ទៅ Bakong Server បានទេ សូមព្យាយាមម្តងទៀត",
      };
    }

    const json = await res.json();

    // Bakong Open API returns responseCode === 0 when transaction is found & paid
    if (json?.responseCode === 0 && json?.data) {
      const txAmount = Number(json.data.amount ?? 0);
      const txCurrency = String(json.data.currency ?? "USD").toUpperCase();
      const txHash = String(json.data.hash ?? "");

      // Verify paid amount matches or exceeds the expected order total (prevent underpayment)
      const minExpected = Number((expectedUsd - 0.01).toFixed(2));
      if (txCurrency === "USD" && txAmount < minExpected) {
        return {
          paid: false,
          message: `ចំនួនទឹកប្រាក់ដែលបានបង់ ($${txAmount}) តិចជាងតម្លៃសរុប ($${expectedUsd.toFixed(
            2
          )})`,
        };
      }

      return {
        paid: true,
        txHash: txHash || `md5:${md5}`,
        amount: txAmount,
        currency: txCurrency,
        fromAccountId: json.data.fromAccountId,
        message: "បានផ្ទៀងផ្ទាត់ការបង់ប្រាក់ Bakong KHQR ដោយជោគជ័យ!",
      };
    }

    return {
      paid: false,
      message: "មិនទាន់ឃើញការទូទាត់នៅឡើយទេ សូមស្កេនបង់ប្រាក់រួចរង់ចាំបន្តិច...",
    };
  } catch (error) {
    console.error("[Bakong API] Check error:", (error as Error)?.message);
    return {
      paid: false,
      message: "ការតភ្ជាប់ទៅ Bakong មានការយឺតយ៉ាវ សូមសាកល្បងម្តងទៀត",
    };
  }
}
