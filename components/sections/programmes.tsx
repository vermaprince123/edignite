"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
// import { Users } from "lucide-react"; // TODO: Uncomment when the Each One Teach One programme details have been decided
import { Button } from "@/components/ui/button";
import { sparkFacilitator } from "@/lib/data";
// import { upcomingProgrammes } from "@/lib/data"; // TODO: Uncomment when the Each One Teach One programme details have been decided
import { useLanguage } from "@/lib/language-context";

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
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t("programmes.title")}
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {t("programmes.subtitle")}
          </p>
        </motion.div>

        {/* TODO: Uncomment when the Each One Teach One programme details have been decided
        <h3 className="flex items-center gap-3 text-xl md:text-2xl font-semibold mb-5">
          <span className="h-2.5 w-2.5 rounded-full bg-green-600" />
          {t("programmes.ongoing")}
        </h3>
        */}
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid xl:grid-cols-[1.35fr_1fr] rounded-2xl border bg-card overflow-hidden shadow-lg"
        >
          <div className="p-6 md:p-11">
            <h3 className="text-3xl md:text-5xl font-bold">{t("beTheSpark.title")}</h3>
            <p className="text-lg md:text-xl font-semibold text-amber-800 dark:text-amber-300 mt-2 mb-4">
              {t("beTheSpark.tagline")}
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              {t("beTheSpark.summary")}
            </p>

            <div className="flex items-center gap-4 border-y py-5 my-7">
              <Image
                src={sparkFacilitator.image}
                alt={t("beTheSpark.facilitator.name")}
                width={76}
                height={76}
                className="h-[76px] w-[76px] shrink-0 rounded-full object-cover border-[3px] border-amber-400"
              />
              <div>
                <p className="text-sm text-muted-foreground">
                  {t("beTheSpark.facilitator.credit")}
                </p>
                <p className="text-lg font-bold">{t("beTheSpark.facilitator.name")}</p>
                <p className="text-sm text-muted-foreground">
                  {t("beTheSpark.facilitator.role")}, {t("beTheSpark.facilitator.experience")}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <Button
                size="lg"
                asChild
                className="bg-amber-400 text-amber-950 hover:bg-amber-500 text-base font-semibold"
              >
                <Link href="/be-the-spark?join=mentor#join">{t("beTheSpark.cta.mentor")}</Link>
              </Button>
              <Button size="lg" asChild className="text-base font-semibold">
                <Link href="/be-the-spark?join=school#join">{t("beTheSpark.cta.school")}</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base font-semibold">
                <Link href="/be-the-spark">{t("beTheSpark.cta.details")}</Link>
              </Button>
            </div>
          </div>

          <div className="relative order-first xl:order-none aspect-[5/4] sm:aspect-video xl:aspect-auto">
            <Image
              src="/be-the-spark/mentoring-session.jpg"
              alt={t("beTheSpark.imageAlt")}
              fill
              sizes="(min-width: 1536px) 640px, (min-width: 1280px) 530px, 100vw"
              className="object-cover object-[50%_85%] xl:object-center"
            />
          </div>
        </motion.article>

        {/* TODO: Uncomment when the Each One Teach One programme details have been decided
        <h3 className="flex items-center gap-3 text-xl md:text-2xl font-semibold mt-14 mb-5">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
          {t("programmes.comingSoon")}
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {upcomingProgrammes.map((key) => (
            <div key={key} className="flex items-center gap-5 rounded-xl border bg-card p-6">
              <div className="w-12 h-12 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="text-xl font-bold">{t(`programmes.${key}.title`)}</h4>
                <p className="text-muted-foreground">{t(`programmes.${key}.subtitle`)}</p>
              </div>
            </div>
          ))}
        </div>
        */}
      </div>
    </section>
  );
}
