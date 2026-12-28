import React from "react";
import { MessageCircle } from "lucide-react"; // MessageSquare or MessageSquare
import { motion } from "motion/react";

export default function WhatsAppWidget() {
  const whatsappUrl = `https://wa.me/919063523880?text=${encodeURIComponent(
    "Hello, I'd like to discuss a website or digital project with OKB INFOTECH."
  )}`;

  return (
    <div className="fixed bottom-22 right-6 z-40 select-none" id="whatsapp-widget">
      <motion.a
        whileHover={{ scale: 1.07 }}
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:bg-[#20bd5a]"
        title="Message OKB INFOTECH on WhatsApp"
        aria-label="Message OKB INFOTECH on WhatsApp"
      >
        <MessageCircle className="h-5 w-5" />
      </motion.a>
    </div>
  );
}
export { WhatsAppWidget };
