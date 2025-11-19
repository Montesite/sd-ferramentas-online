import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";

import marteleteBosch from "@/assets/products/martelete-bosch.webp";
import marteleteStanley from "@/assets/products/martelete-stanley.webp";
import esmerilhadeiraMakita from "@/assets/products/esmerilhadeira-makita.webp";
import lavadoraKarcher from "@/assets/products/lavadora-karcher.jpg";
import marteleteDewalt from "@/assets/products/martelete-dewalt.webp";
import marteleteMakita from "@/assets/products/martelete-makita.jpg";
import parafusadeiraStanley from "@/assets/products/parafusadeira-stanley.webp";
import serraMarmoreBosch from "@/assets/products/serra-marmore-bosch.webp";
import serraCircularStanley from "@/assets/products/serra-circular-stanley.webp";
import serraMarmoreDewalt from "@/assets/products/serra-marmore-dewalt.webp";
import serraMarmoreStanley from "@/assets/products/serra-marmore-stanley.webp";
import serraMarmoreMakita from "@/assets/products/serra-marmore-makita.jpg";

const products = [
  { id: 1, image: marteleteBosch, alt: "Martelete Bosch 127V" },
  { id: 2, image: marteleteStanley, alt: "Martelete Stanley 127V" },
  { id: 3, image: esmerilhadeiraMakita, alt: "Esmerilhadeira Makita 127V" },
  { id: 4, image: lavadoraKarcher, alt: "Lavadora de alta pressão Karcher 127V" },
  { id: 5, image: marteleteDewalt, alt: "Martelete Dewalt 127V" },
  { id: 6, image: marteleteMakita, alt: "Martelete Makita 127V" },
  { id: 7, image: parafusadeiraStanley, alt: "Parafusadeira e furadeira Stanley 20V" },
  { id: 8, image: serraMarmoreBosch, alt: "Serra mármore Bosch 127V" },
  { id: 9, image: serraCircularStanley, alt: "Serra circular Stanley 127V" },
  { id: 10, image: serraMarmoreDewalt, alt: "Serra mármore Dewalt 127V" },
  { id: 11, image: serraMarmoreStanley, alt: "Serra mármore Stanley 127V" },
  { id: 12, image: serraMarmoreMakita, alt: "Serra mármore Makita 127V" },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedAlt, setSelectedAlt] = useState<string>("");

  const handleImageClick = (image: string, alt: string) => {
    setSelectedImage(image);
    setSelectedAlt(alt);
  };

  return (
    <section id="galeria" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Galeria de produtos</h2>
          <p className="text-muted-foreground">
            Confira alguns dos produtos disponíveis em nossa loja
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 3000,
              stopOnInteraction: false,
              stopOnMouseEnter: false,
            }),
          ]}
          className="w-full"
        >
          <CarouselContent>
            {products.map((product) => (
              <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-2">
                  <Card 
                    className="cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => handleImageClick(product.image, product.alt)}
                  >
                    <CardContent className="p-4">
                      <div className="aspect-square flex items-center justify-center bg-background">
                        <img
                          src={product.image}
                          alt={product.alt}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>

        <div className="text-center mt-8">
          <Button
            size="lg"
            asChild
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
          >
            <a
              href="https://wa.me/5528999424798?text=Olá! Gostaria de saber mais sobre os produtos."
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Entre em contato para saber mais
            </a>
          </Button>
        </div>
      </div>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0">
          <DialogTitle className="sr-only">{selectedAlt}</DialogTitle>
          <div className="relative w-full flex flex-col items-center justify-center bg-background p-4">
            <div className="w-full h-[70vh] flex items-center justify-center">
              {selectedImage && (
                <img
                  src={selectedImage}
                  alt={selectedAlt}
                  className="max-w-full max-h-full object-contain"
                />
              )}
            </div>
            <div className="w-full pt-4 pb-2 text-center">
              <Button
                asChild
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              >
                <a
                  href="https://wa.me/5528999424798?text=Olá! Gostaria de saber mais sobre este produto."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Para saber mais, clique aqui
                </a>
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Gallery;
