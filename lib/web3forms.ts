import { ngoInfo } from "@/lib/data";

const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "YOUR_ACCESS_KEY_HERE";

// hCaptcha site key for Web3Forms (free plan)
export const HCAPTCHA_SITE_KEY = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";

export interface Web3FormsSubmission {
  name: string;
  email: string;
  phone: string;
  message: string;
  subject: string;
  fromName: string;
  captchaToken: string;
}

export async function submitToWeb3Forms(submission: Web3FormsSubmission) {
  const formData = new FormData();
  formData.append("access_key", WEB3FORMS_ACCESS_KEY);
  formData.append("name", submission.name);
  formData.append("email", submission.email);
  formData.append("phone", submission.phone);
  formData.append("message", submission.message);
  formData.append("subject", submission.subject);
  formData.append("from_name", submission.fromName);
  formData.append("to_email", ngoInfo.email);
  formData.append("h-captcha-response", submission.captchaToken);

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    body: formData,
  });
  const result = await response.json();

  if (!result.success) {
    throw new Error(result.message || "Failed to submit the form");
  }
}
