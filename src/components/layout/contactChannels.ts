import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

export const contactChannels = {
  facebook: { id: "facebook", name: "Facebook", text: "Síguenos", icon: FaFacebookF, href: "https://www.facebook.com/centrodeformacionacademica" },
  instagram: { id: "instagram", name: "Instagram", text: "Síguenos", icon: FaInstagram, href: "https://www.instagram.com/centroformacionacademica/" },
  whatsapp: { id: "whatsapp", name: "WhatsApp", text: "Envíanos un mensaje", icon: FaWhatsapp, href: "https://wa.me/524441939206" },
  email: { id: "email", name: "Correo electrónico", text: "Control escolar", icon: FiMail, href: "mailto:controlescolar@cfamex.com" },
} as const;
