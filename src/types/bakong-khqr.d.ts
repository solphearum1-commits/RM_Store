declare module "bakong-khqr" {
  export const khqrData: {
    currency: {
      usd: number;
      khr: number;
    };
    merchantType: {
      merchant: string;
      individual: string;
    };
  };

  export class IndividualInfo {
    constructor(
      bakongAccountID: string,
      merchantName: string,
      merchantCity: string,
      optionalData?: {
        currency?: number;
        amount?: number;
        mobileNumber?: string;
        storeLabel?: string;
        terminalLabel?: string;
        billNumber?: string;
        purposeOfTransaction?: string;
        languagePreference?: string;
        merchantNameAlternateLanguage?: string;
        merchantCityAlternateLanguage?: string;
        upiMerchantAccount?: string;
        expirationTimestamp?: number;
        accountInformation?: string;
        acquiringBank?: string;
      }
    );
  }

  export class BakongKHQR {
    generateIndividual(info: IndividualInfo): {
      status?: { code: number; errorCode?: number; message?: string };
      data?: { qr: string; md5: string } | null;
    };
  }
}
