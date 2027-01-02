"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDown,
  Award,
  Briefcase,
  Check,
  Compass,
  GraduationCap,
  Heart,
  Lightbulb,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
  type LucideIcon,
} from "lucide-react";
import { Signup, type SignupKind } from "@/components/be-the-spark/signup";
import { Button } from "@/components/ui/button";
import { sparkCoordinator, sparkFacilitator } from "@/lib/data";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";

const facts = ["grade", "group", "time", "mode"];
const fourCs: { key: string; icon: LucideIcon }[] = [
  { key: "confidence", icon: Star },
  { key: "curiosity", icon: Lightbulb },
  { key: "communication", icon: MessageCircle },
  { key: "exposure", icon: Compass },
];
const studentBenefits = ["speak", "english", "thinking", "world", "presentation", "mentor"];
const mentorBenefits: { key: string; icon: LucideIcon }[] = [
  { key: "moment", icon: Sparkles },
  { key: "learn", icon: GraduationCap },
  { key: "leader", icon: Award },
  { key: "remember", icon: Heart },
];
const stages = ["leader", "traveler", "thinker", "future", "wisdom", "challenges", "graduation"];
const schoolSteps = ["students", "coordinator", "review"];
const faqs = ["experience", "language", "topics", "cost", "safety"];

const mentorButton = "bg-amber-400 text-amber-950 hover:bg-amber-500 text-base font-semibold";

function SectionHeading({
  title,
  subtitle,
  amber = false,
}: {
  title: string;
  subtitle?: string;
  amber?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center max-w-3xl mx-auto mb-12"
    >
      <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">{title}</h2>
      <div className={cn("w-24 h-1 mx-auto rounded-full", amber ? "bg-amber-400" : "bg-primary")} />
      {subtitle && (
        <p className="text-lg text-muted-foreground leading-relaxed mt-6">{subtitle}</p>
      )}
    </motion.div>
  );
}

function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("grid gap-4", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Check className="h-5 w-5 mt-0.5 shrink-0 text-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function BeTheSpark() {
  const { t } = useLanguage();
  const s = (key: string) => t(`beTheSpark.${key}`);
  const [selectedForm, setSelectedForm] = useState<SignupKind | null>(null);

  const openForm = (kind: SignupKind) => {
    setSelectedForm(kind);
    document.getElementById("join")?.scrollIntoView();
  };

  return (
    <>
      <section className="bg-[#0b2447] bg-[radial-gradient(circle_at_85%_10%,#7c5a1a_0,transparent_38%)] text-white py-10 md:py-20">
        <div className="container mx-auto px-4 max-w-6xl grid gap-x-12 gap-y-6 lg:grid-cols-[1.25fr_1fr]">
          <div className="lg:self-end">
            <h1 className="text-5xl md:text-7xl font-bold text-amber-400">{s("title")}</h1>
            <p className="text-xl md:text-3xl font-semibold mt-3 mb-4">{s("tagline")}</p>
            <p className="md:text-lg text-slate-300 leading-relaxed max-w-xl">{s("summary")}</p>
          </div>

          <aside className="lg:row-span-2 lg:self-center space-y-3">
            <div className="flex items-center gap-4 md:gap-5 rounded-2xl border border-amber-400/45 bg-white/10 p-4 md:px-6 md:py-7">
              <Image
                src={sparkFacilitator.image}
                alt={s("facilitator.name")}
                width={128}
                height={128}
                priority
                className="h-24 w-24 md:h-32 md:w-32 shrink-0 rounded-full object-cover border-4 border-amber-400"
              />
              <div>
                <p className="text-xs xl:text-sm font-medium text-amber-300">
                  {s("facilitator.credit")}
                </p>
                <p className="text-2xl xl:text-3xl font-bold leading-tight mt-1">
                  {s("facilitator.name")}
                </p>
                <ul className="mt-3 space-y-1.5 text-sm text-slate-200">
                  <li className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-amber-400" />
                    {s("facilitator.role")}
                  </li>
                  <li className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 shrink-0 text-amber-400" />
                    {s("facilitator.experience")}
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-white/20 bg-white/5 p-4 md:px-6 md:py-5">
              <Image
                src={sparkCoordinator.image}
                alt={s("coordinator.name")}
                width={80}
                height={80}
                className="h-16 w-16 md:h-20 md:w-20 shrink-0 rounded-full object-cover object-[50%_30%] border-2 border-amber-400"
              />
              <div>
                <p className="text-xs xl:text-sm font-medium text-amber-300">
                  {s("coordinator.credit")}
                </p>
                <p className="text-lg md:text-xl font-bold leading-tight mt-1">
                  {s("coordinator.name")}
                </p>
              </div>
            </div>
            <div className="text-center">
              <a
                href="#facilitator"
                className="group inline-flex items-center gap-1.5 rounded-full bg-white/10 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                {s("cta.team")}
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>
          </aside>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button size="lg" className={mentorButton} onClick={() => openForm("mentor")}>
              {s("cta.mentor")}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base font-semibold bg-transparent border-white text-white hover:bg-white hover:text-[#0b2447]"
              onClick={() => openForm("school")}
            >
              {s("cta.school")}
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading title={s("about.title")} subtitle={s("about.text")} />
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px max-w-5xl mx-auto rounded-xl border bg-border overflow-hidden">
            {facts.map((key) => (
              <div key={key} className="bg-card p-5 flex flex-col-reverse justify-end">
                <dt className="text-sm text-muted-foreground">{s(`facts.${key}.label`)}</dt>
                <dd className="text-lg font-bold">{s(`facts.${key}.value`)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionHeading title={s("fourCs.title")} subtitle={s("fourCs.subtitle")} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {fourCs.map(({ key, icon: Icon }) => (
              <div key={key} className="rounded-xl border bg-card p-6">
                <Icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">{s(`fourCs.${key}.title`)}</h3>
                <p className="text-muted-foreground">{s(`fourCs.${key}.text`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading title={s("students.title")} subtitle={s("students.subtitle")} />
          <CheckList
            items={studentBenefits.map((key) => s(`students.${key}`))}
            className="sm:grid-cols-2 max-w-4xl mx-auto"
          />
          <div className="text-center mt-10">
            <Button size="lg" asChild className="text-base font-semibold">
              <a href="#syllabus">{s("students.syllabusButton")}</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-amber-50 dark:bg-amber-950/20">
        <div className="container mx-auto px-4 max-w-6xl">
          <p className="text-center font-medium text-amber-800 dark:text-amber-300 mb-3 text-balance">
            {s("mentors.invite")}
          </p>
          <SectionHeading title={s("mentors.title")} subtitle={s("mentors.lead")} amber />
          <div className="text-center -mt-4 mb-14">
            <Button size="lg" className={mentorButton} onClick={() => openForm("mentor")}>
              {s("cta.mentor")}
            </Button>
          </div>

          <h3 className="text-2xl font-bold text-center mb-6">{s("mentors.getTitle")}</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {mentorBenefits.map(({ key, icon: Icon }) => (
              <div
                key={key}
                className="flex gap-4 rounded-xl border border-amber-300 dark:border-amber-800 bg-card p-6"
              >
                <Icon className="h-7 w-7 shrink-0 text-amber-600 dark:text-amber-400" />
                <div>
                  <h4 className="text-xl font-bold mb-2">{s(`mentors.${key}.title`)}</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {s(`mentors.${key}.text`)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-md border-4 border-double border-amber-500 bg-card px-6 py-10 text-center">
            <h4 className="font-serif text-2xl md:text-3xl font-bold">
              {s("mentors.certificate.title")}*
            </h4>
            <p className="font-serif italic text-2xl text-muted-foreground border-b border-muted-foreground/50 max-w-xs mx-auto mt-5 mb-3">
              {s("mentors.certificate.name")}
            </p>
            <p className="text-muted-foreground">{s("mentors.certificate.text")}</p>
          </div>
          <p className="text-xs text-muted-foreground text-center mt-3">
            *{s("mentors.certificate.note")}
          </p>

          <div className="text-center mt-10">
            <p className="text-xl font-semibold mb-5 text-balance">{s("mentors.closing")}</p>
            <Button size="lg" className={mentorButton} onClick={() => openForm("mentor")}>
              {s("cta.mentor")}
            </Button>
          </div>
        </div>
      </section>

      <section id="facilitator" className="py-16 md:py-24 bg-background scroll-mt-16">
        <div className="container mx-auto px-4">
          <SectionHeading title={s("facilitator.title")} />
          <div className="max-w-7xl mx-auto grid md:grid-cols-[240px_1fr] lg:grid-cols-[320px_1fr] gap-8 md:gap-10 items-center">
            <Image
              src={sparkFacilitator.image}
              alt={s("facilitator.name")}
              width={320}
              height={320}
              className="w-60 lg:w-80 rounded-2xl mx-auto"
            />
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <h3 className="text-2xl font-bold text-foreground">{s("facilitator.name")}</h3>
              <p className="text-lg text-foreground">{s("facilitator.bio1")}</p>
              <p>{s("facilitator.bio2")}</p>
              <p>{s("facilitator.bio3")}</p>
              <a
                href={sparkFacilitator.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-semibold text-primary hover:underline"
              >
                {s("facilitator.linkedin")}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="coordinator" className="pb-16 md:pb-24 bg-background scroll-mt-16">
        <div className="container mx-auto px-4">
          <SectionHeading title={s("coordinator.title")} />
          <div className="max-w-7xl mx-auto grid md:grid-cols-[1fr_240px] lg:grid-cols-[1fr_320px] gap-8 md:gap-10 items-center">
            <Image
              src={sparkCoordinator.image}
              alt={s("coordinator.name")}
              width={320}
              height={400}
              className="w-60 lg:w-80 aspect-[4/5] object-cover rounded-2xl mx-auto md:order-last"
            />
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <h3 className="text-2xl font-bold text-foreground">{s("coordinator.name")}</h3>
              <p className="text-lg text-foreground">{s("coordinator.lead")}</p>
              <p>{s("coordinator.bio1")}</p>
              <p>{s("coordinator.bio2")}</p>
              <p>{s("coordinator.bio3")}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="syllabus" className="py-16 md:py-24 bg-muted/50 scroll-mt-16">
        <div className="container mx-auto px-4">
          <SectionHeading title={s("syllabus.title")} subtitle={s("syllabus.subtitle")} />
          <ol className="max-w-4xl mx-auto divide-y">
            {stages.map((key) => (
              <li key={key} className="grid sm:grid-cols-[130px_1fr] gap-1 sm:gap-6 py-5">
                <p className="text-sm font-semibold text-primary sm:pt-1">
                  {s(`syllabus.${key}.label`)}
                </p>
                <div>
                  <h3 className="text-xl font-bold mb-1">{s(`syllabus.${key}.title`)}</h3>
                  <p className="text-muted-foreground">
                    {s(`syllabus.${key}.focus`)}{" "}
                    <span className="text-foreground">{s(`syllabus.${key}.example`)}</span>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-6xl grid md:grid-cols-2 gap-10 md:gap-14 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{s("schools.title")}</h2>
            <p className="text-lg text-muted-foreground mb-6">{s("schools.subtitle")}</p>
            <CheckList items={schoolSteps.map((key) => s(`schools.${key}`))} className="mb-8" />
            <Button
              size="lg"
              className="text-base font-semibold"
              onClick={() => openForm("school")}
            >
              {s("cta.school")}
            </Button>
          </div>
          <div className="rounded-xl border bg-muted/50 p-7">
            <ShieldCheck className="h-9 w-9 text-primary mb-4" />
            <h3 className="text-2xl font-bold mb-2">{s("schools.safetyTitle")}</h3>
            <p className="text-muted-foreground leading-relaxed">{s("schools.safetyText")}</p>
          </div>
        </div>
      </section>

      <section id="join" className="py-16 md:py-24 bg-muted/50 scroll-mt-16">
        <div className="container mx-auto px-4">
          <SectionHeading title={s("join.title")} subtitle={s("join.subtitle")} />
          <Suspense fallback={<div className="min-h-[640px]" />}>
            <Signup selected={selectedForm} onSelect={setSelectedForm} />
          </Suspense>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading title={s("faq.title")} />
          <div className="max-w-3xl mx-auto divide-y border-y">
            {faqs.map((key) => (
              <details key={key} className="py-4">
                <summary className="font-semibold cursor-pointer">{s(`faq.${key}.q`)}</summary>
                <p className="text-muted-foreground pt-2">{s(`faq.${key}.a`)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
