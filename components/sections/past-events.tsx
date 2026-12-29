"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ZoomIn } from "lucide-react";
import Image from "next/image";
import { pastEvents } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ImageLightbox, type LightboxImage } from "@/components/image-lightbox";
import { useLanguage } from "@/lib/language-context";

export function PastEvents() {
  const { t } = useLanguage();
  const [preview, setPreview] = useState<LightboxImage | null>(null);
  const closePreview = useCallback(() => setPreview(null), []);

  return (
    <>
      <section id="past-events" className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t("pastEvents.title")}
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          </motion.div>

          <div className="space-y-8 max-w-4xl mx-auto">
            {pastEvents.map(({ key, image, sponsor }) => {
              const title = t(`pastEvents.${key}.title`);

              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <Card className="border overflow-hidden group grid grid-cols-1 md:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setPreview({ src: image, alt: title })}
                      className="relative block w-full h-64 md:h-full md:min-h-80 overflow-hidden bg-muted cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    >
                      <Image
                        src={image}
                        alt={title}
                        fill
                        sizes="(max-width: 768px) 100vw, 448px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 dark:bg-black/80 rounded-full p-2 shadow-lg">
                        <ZoomIn className="h-5 w-5 text-primary" />
                      </span>
                    </button>

                    <div>
                      <CardHeader className="pb-4">
                        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-muted text-muted-foreground px-3 py-1 text-xs font-semibold mb-2">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {t("pastEvents.completed")}
                        </span>
                        <CardTitle className="text-xl mb-2">{title}</CardTitle>
                        <p className="text-sm font-semibold text-primary">
                          {t(`pastEvents.${key}.stats`)}
                        </p>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-muted-foreground leading-relaxed text-sm">
                          {t(`pastEvents.${key}.description`)}
                        </p>
                        {sponsor && (
                          <div className="flex items-center gap-3 border border-border rounded-lg px-3 py-2 bg-muted/40">
                            <div className="relative h-9 w-9 shrink-0 rounded-md overflow-hidden">
                              <Image
                                src={sponsor.logo}
                                alt={sponsor.name}
                                fill
                                sizes="36px"
                                className="object-cover"
                              />
                            </div>
                            <div className="leading-tight">
                              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">
                                {t("pastEvents.sponsor")}
                              </p>
                              <p className="text-sm font-semibold">{sponsor.name}</p>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <ImageLightbox image={preview} onClose={closePreview} />
    </>
  );
}
