import { Mail, Instagram, MapPin, Clock } from "lucide-react";
import logo from "@/assets/logo.png";
const Footer = () => {
  return <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sobre */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-white rounded-full p-2 flex items-center justify-center">
                <img src={logo} alt="SD FERRAMENTAS" className="h-16 w-auto" />
              </div>
              <h3 className="text-lg font-bold">SD FERRAMENTAS</h3>
            </div>
            <p className="text-sm mb-4">
              SD te dá segurança e objetividade na execução
            </p>
          </div>

          {/* Links rápidos */}
          <div>
            <h3 className="text-lg font-bold mb-4">Links rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#inicio" className="hover:opacity-80 transition-opacity">
                  Início
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:opacity-80 transition-opacity">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#produtos" className="hover:opacity-80 transition-opacity">
                  Produtos
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:opacity-80 transition-opacity">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contato</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="mailto:taynanaragao6@gmail.com" className="hover:opacity-80 transition-opacity">
                  taynanaragao6@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Rua professor Geraldo Costa Alves 738</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Seg - Sex: 8h às 18h</span>
              </li>
              <li className="flex items-start gap-2">
                <Instagram className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="https://www.instagram.com/sdferramentas?igsh=MXdtaTdybjJnNW5keA%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                  @sdferramentas
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} SD FERRAMENTAS. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>;
};
export default Footer;