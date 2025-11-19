import { Target, Users, Award } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Nosso objetivo",
      description: "Alcançar nosso limite e fazer com que nossos clientes fiquem sempre satisfeitos"
    },
    {
      icon: Users,
      title: "Compromisso",
      description: "Atendimento personalizado e soluções adequadas para cada cliente"
    },
    {
      icon: Award,
      title: "Qualidade",
      description: "Produtos certificados e de alta qualidade para sua segurança"
    }
  ];

  return (
    <section id="about" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Sobre nós
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-background p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 animate-scale-in text-center"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <value.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {value.title}
              </h3>
              <p className="text-muted-foreground">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
