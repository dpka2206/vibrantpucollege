import { WhatsAppIcon } from "./icons";

export function WhatsAppButton() {
  return (
    <a
      className="wa-float"
      href="https://wa.me/917411417028?text=Hi%2C%20I%27d%20like%20to%20know%20about%20admissions%20at%20New%20Vibrant%20PU%20College."
      aria-label="Chat with us on WhatsApp"
    >
      <span className="t">Chat with us</span>
      <span className="ic">
        <WhatsAppIcon />
      </span>
    </a>
  );
}
