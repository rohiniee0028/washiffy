import { Phone, MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/919599227152?text=Hello,%20I%20Want%20To%20Know%20More%20About%20Your%20Dry%20Cleaning%20Services";
const PHONE_NUMBER = "tel:+919599227152";

const FloatingButtons = () => {
  return (
    <>
      {/* Call Button */}
      <a
        href={PHONE_NUMBER}
        className="floating-call animate-pulse-glow"
        aria-label="Call us"
        title="Call Us"
      >
        <Phone size={24} className="text-primary-foreground" />
      </a>

      {/* WhatsApp Button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp animate-pulse-glow"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={24} className="text-primary-foreground" />
      </a>
    </>
  );
};

export default FloatingButtons;
