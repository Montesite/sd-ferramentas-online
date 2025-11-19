import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20" style={{ background: "var(--hero-gradient)" }}>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE2djhoLThWMTZ6bS0yIDJ2NGg0di00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-50"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto animate-fade-in">
          <div className="mb-8 flex justify-center">
            <img src={logo} alt="SD FERRAMENTAS - Logo" className="w-48 md:w-64 h-auto animate-scale-in" />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            SD FERRAMENTAS
          </h1>
          
          <h2 className="text-xl md:text-2xl text-white/90 mb-8 font-light">
            Equipamentos de proteção individual e ferramentas profissionais para sua segurança
          </h2>
          
          <p className="text-2xl md:text-3xl text-primary font-semibold mb-12">
            SD te dá segurança e objetividade na execução
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => scrollToSection("products")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold group"
            >
              Ver produtos
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("contact")}
              className="bg-white/10 text-white border-white/60 hover:bg-white hover:text-foreground font-semibold"
            >
              Entre em contato
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
