import { Wrench, HardHat, Shield, Hammer } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Products = () => {
  const categories = [
    {
      icon: HardHat,
      title: "EPIs",
      description: "Equipamentos de proteção individual certificados",
      items: ["Capacetes", "Óculos de proteção", "Luvas", "Botas de segurança", "Máscaras e respiradores"]
    },
    {
      icon: Wrench,
      title: "Ferramentas manuais",
      description: "Ferramentas profissionais de alta qualidade",
      items: ["Chaves", "Alicates", "Martelos", "Serras", "Furadeiras"]
    },
    {
      icon: Shield,
      title: "Equipamentos de segurança",
      description: "Soluções completas para segurança do trabalho",
      items: ["Cintos de segurança", "Talabartes", "Sinalização", "Extintores", "Kits de primeiros socorros"]
    },
    {
      icon: Hammer,
      title: "Ferramentas elétricas",
      description: "Equipamentos elétricos profissionais",
      items: ["Esmerilhadeiras", "Parafusadeiras", "Serras elétricas", "Lixadeiras", "Compressores"]
    }
  ];

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nossos produtos
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Oferecemos uma linha completa de equipamentos de proteção e ferramentas profissionais
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Card
              key={index}
              className="hover:shadow-xl transition-all duration-300 animate-scale-in border-border hover:border-primary/50"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <category.icon className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="text-foreground">{category.title}</CardTitle>
                <CardDescription>{category.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {category.items.map((item, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-start">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
