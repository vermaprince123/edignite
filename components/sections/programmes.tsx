"use client";

import { motion } from "framer-motion";
import { Flame, Users, type LucideIcon } from "lucide-react";
import { programmes, type ProgrammeKey } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/lib/language-context";

const programmeIcons: Record<ProgrammeKey, LucideIcon> = {
  beTheSpark: Flame,
  eachOneTeachOne: Users,
};

export function Programmes() {
  const { t } = useLanguage();

  return (
    <section id="programmes" className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t("programmes.title")}
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {t("programmes.subtitle")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {programmes.map((programme, index) => {
            const Icon = programmeIcons[programme.key];
            return (
              <motion.div
                key={programme.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border hover:border-primary/50 transition-all duration-300 hover:shadow-xl">
                  <CardContent className="p-8 md:p-10 flex flex-col items-center text-center h-full">
                    <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">
                      {t(`programmes.${programme.key}.title`)}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {t(`programmes.${programme.key}.subtitle`)}
                    </p>
                    {programme.comingSoon && (
                      <span className="mt-auto inline-block rounded-full bg-primary/10 text-primary px-4 py-1.5 text-sm font-semibold">
                        {t("programmes.comingSoon")}
                      </span>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
