"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Palette,
  PartyPopper,
  Backpack,
  Laptop,
  HeartHandshake,
  ZoomIn,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { initiatives, type InitiativeKey } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ImageLightbox, type LightboxImage } from "@/components/image-lightbox";
import { useLanguage } from "@/lib/language-context";

const initiativeIcons: Record<InitiativeKey, LucideIcon> = {
  mentorship: BookOpen,
  creativeArts: Palette,
  onlineMentorship: Laptop,
  events: PartyPopper,
  admissions: Backpack,
  distribution: HeartHandshake,
};

export function Initiatives() {
  const { t } = useLanguage();
  const [preview, setPreview] = useState<LightboxImage | null>(null);
  const closePreview = useCallback(() => setPreview(null), []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <>
      <section id="initiatives" className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              {t("initiatives.title")}
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6" />
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {t("initiatives.subtitle")}
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {initiatives.map(({ key, image }) => {
              const Icon = initiativeIcons[key];
              const alt = t(`initiatives.${key}.imageAlt`);

              return (
                <motion.div key={key} variants={itemVariants}>
                  <Card className="h-full border hover:border-primary/50 transition-all duration-300 hover:shadow-xl group overflow-hidden flex flex-col">
                    {image ? (
                      <button
                        type="button"
                        onClick={() => setPreview({ src: image, alt })}
                        className="relative block w-full aspect-[3/2] overflow-hidden bg-muted cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                      >
                        <Image
                          src={image}
                          alt={alt}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 dark:bg-black/80 rounded-full p-2 shadow-lg">
                          <ZoomIn className="h-5 w-5 text-primary" />
                        </span>
                      </button>
                    ) : (
                      <div className="w-full aspect-[3/2] bg-primary/10 flex items-center justify-center">
                        <Icon className="h-16 w-16 text-primary" />
                      </div>
                    )}

                    <CardHeader className="pb-4">
                      <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors">
                        {t(`initiatives.${key}.title`)}
                      </CardTitle>
                      <p className="text-sm font-semibold text-primary">
                        {t(`initiatives.${key}.stats`)}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed text-sm">
                        {t(`initiatives.${key}.description`)}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <ImageLightbox image={preview} onClose={closePreview} />
    </>
  );
}
