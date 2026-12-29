"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Images } from "lucide-react";
import { galleryImages, galleryCategories } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";

export function Gallery() {
  const { t } = useLanguage();
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
      },
    },
  };

  // Get unique categories for preview
  const previewImages = galleryImages.slice(0, 6);
  const categoryCounts = galleryCategories.reduce((acc, cat) => {
    if (cat.id !== "all") {
      acc[cat.id] = galleryImages.filter((img) => img.category === cat.id).length;
    }
    return acc;
  }, {} as Record<string, number>);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t("gallery.title")}
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {t("gallery.subtitle")}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {previewImages.map((image) => (
            <motion.div key={image.id} variants={itemVariants}>
              <Link href="/gallery">
                <Card className="group h-64 p-0 border hover:border-primary/50 transition-all duration-300 hover:shadow-xl overflow-hidden cursor-pointer relative bg-muted">
                  <Image
                    src={image.image}
                    alt={image.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-5 pt-12 bg-gradient-to-t from-black/85 via-black/60 to-transparent">
                    <h3 className="text-white font-semibold text-lg mb-1">{image.title}</h3>
                    <p className="text-white/90 text-sm">{image.description}</p>
                  </div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-primary/90 backdrop-blur-sm rounded-full p-2">
                      <Images className="h-4 w-4 text-primary-foreground" />
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Category Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10"
        >
          {galleryCategories.filter(cat => cat.id !== "all").map((category) => (
            <Card key={category.id} className="border text-center p-4 hover:border-primary/50 transition-colors">
              <div className="text-2xl mb-2">{category.icon}</div>
              <div className="text-2xl font-bold text-primary mb-1">
                {categoryCounts[category.id] || 0}
              </div>
              <div className="text-xs text-muted-foreground font-medium">{category.name}</div>
            </Card>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
            asChild
          >
            <Link href="/gallery" className="group">
              {t("gallery.viewAll")}
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
