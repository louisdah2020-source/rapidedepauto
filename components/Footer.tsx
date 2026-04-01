import { Phone, Mail, MapPin } from "lucide-react";
import Image from 'next/image'
import Link from "next/link";
const Footer = () => {
  return (
    <footer className="gradient-navy text-primary-foreground">
      <div className=" text-center text-primary py-4 text-sm">
          © {new Date().getFullYear()} Rapide Auto Dépannage. Tous droits réservés.
        </div>
    </footer>
  );
};

export default Footer;
