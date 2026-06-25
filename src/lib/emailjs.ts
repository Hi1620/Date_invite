// ============================================================
// A Little Journey For Ritika ❤️ — EmailJS Helper
// ============================================================

import type { EmailData } from "@/types";
import emailjs from "@emailjs/browser";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!;

export async function sendDateConfirmation(
  data: EmailData
): Promise<boolean> {
  try {
    console.log("========== EMAILJS DEBUG ==========");
    console.log("SERVICE_ID:", SERVICE_ID);
    console.log("TEMPLATE_ID:", TEMPLATE_ID);
    console.log("PUBLIC_KEY:", PUBLIC_KEY);
    console.log("===================================");

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      throw new Error("EmailJS environment variables are missing.");
    }

    emailjs.init(PUBLIC_KEY);

    const templateParams = {
      to_name: "Dhanush",
      from_name: data.name,
      response: data.response,

      selected_date: data.date,
      selected_time: data.time,
      selected_restaurant: data.restaurant,

      timestamp: data.timestamp,
    };

    console.log("Template Params:", templateParams);

    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      templateParams,
      PUBLIC_KEY
    );

    console.log("EmailJS Success:", response);

    return true;
  } catch (error) {
    console.error("EmailJS Failed:", error);
    return false;
  }
}

export function initEmailJS() {
  if (PUBLIC_KEY) {
    emailjs.init(PUBLIC_KEY);
  }
}