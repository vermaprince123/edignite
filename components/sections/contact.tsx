"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState, useRef } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import Image from "next/image";
import { Mail, Phone, MapPin, Send, MessageSquare, User, Clock, CheckCircle, XCircle, Star } from "lucide-react";
import { ngoInfo } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

// Web3Forms Access Key - Get your free access key from https://web3forms.com
// For now, using a placeholder. You need to get your access key from web3forms.com
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "YOUR_ACCESS_KEY_HERE";

// hCaptcha Site Key for Web3Forms (free plan)
const HCAPTCHA_SITE_KEY = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";

export function Contact() {
  const { t } = useLanguage();
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState("");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const captchaRef = useRef<HCaptcha>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: "onChange",
  });

  const onHCaptchaChange = (token: string | null) => {
    setCaptchaToken(token);
  };

  const onSubmit = async (data: ContactFormData) => {
    try {
      setSubmitStatus("idle");
      
      // Validate hCaptcha
      if (!captchaToken) {
        setSubmitStatus("error");
        setSubmitMessage("Please complete the captcha verification.");
        setTimeout(() => {
          setSubmitStatus("idle");
          setSubmitMessage("");
        }, 8000);
        return;
      }
      
      // Using Web3Forms API (free, unlimited emails)
      const formData = new FormData();
      formData.append("access_key", WEB3FORMS_ACCESS_KEY);
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("subject", data.subject);
      formData.append("message", data.message);
      formData.append("from_name", "Edignite Contact Form");
      formData.append("to_email", ngoInfo.email);
      formData.append("h-captcha-response", captchaToken);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus("success");
        setSubmitMessage("Thank you for your message! We'll get back to you soon.");
        reset();
        setCaptchaToken(null);
        captchaRef.current?.resetCaptcha();
        
        // Reset success message after 5 seconds
        setTimeout(() => {
          setSubmitStatus("idle");
          setSubmitMessage("");
        }, 8000);
      } else {
        throw new Error(result.message || "Failed to send message");
      }
    } catch (error) {
      console.error("Error sending email:", error);
      setSubmitStatus("error");
      setSubmitMessage("Sorry, there was an error sending your message. Please try again or contact us directly at " + ngoInfo.email);
      setCaptchaToken(null);
      captchaRef.current?.resetCaptcha();
      
      // Reset error message after 5 seconds
      setTimeout(() => {
        setSubmitStatus("idle");
        setSubmitMessage("");
      }, 8000);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-muted/30 overflow-x-clip">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t("contact.title")}
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {t("contact.subtitle")}
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <Card className="border">
              <CardHeader>
                <CardTitle>{t("contact.contactInfo")}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">{t("contact.email")}</p>
                    <a
                      href={`mailto:${ngoInfo.email}`}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {ngoInfo.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">{t("contact.phone")}</p>
                    <a
                      href={`tel:${ngoInfo.phone}`}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {ngoInfo.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Address</p>
                    <p className="text-muted-foreground text-sm">{ngoInfo.address}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border bg-muted/50">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Clock className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <h3 className="font-semibold mb-3">{t("contact.officeHours")}</h3>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>{t("contact.mondayFriday")}</p>
                      <p>{t("contact.saturday")}</p>
                      <p>{t("contact.sunday")}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border bg-white dark:bg-card">
              <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <h3 className="font-semibold text-lg">Rate Us on Google</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Scan the QR code to leave us a review on Google and help more people discover our work.
                </p>
                <Image
                  src="/google-review-qr.png"
                  alt="Scan to review Edignite Educational and Charitable Trust on Google"
                  width={200}
                  height={200}
                  className="rounded-xl"
                />
                <p className="text-xs text-muted-foreground font-medium">Edignite Educational and Charitable Trust</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="border">
              <CardHeader>
                <CardTitle>{t("contact.sendMessage")}</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium flex items-center gap-2">
                      <User className="h-4 w-4" />
                      {t("contact.name")}
                    </label>
                    <input
                      id="name"
                      {...register("name")}
                      className="w-full px-4 py-2.5 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p className="text-sm text-destructive">{errors.name.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      {t("contact.email")}
                    </label>
                    <input
                      id="email"
                      type="email"
                      {...register("email")}
                      className="w-full px-4 py-2.5 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                      placeholder="your.email@example.com"
                    />
                    {errors.email && (
                      <p className="text-sm text-destructive">{errors.email.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium">{t("contact.subject")}</label>
                    <input
                      id="subject"
                      {...register("subject")}
                      className="w-full px-4 py-2.5 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                      placeholder="What's this about?"
                    />
                    {errors.subject && (
                      <p className="text-sm text-destructive">{errors.subject.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium flex items-center gap-2">
                      <MessageSquare className="h-4 w-4" />
                      {t("contact.message")}
                    </label>
                    <textarea
                      id="message"
                      {...register("message")}
                      rows={5}
                      className="w-full px-4 py-2.5 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none transition-all"
                      placeholder="Your message..."
                    />
                    {errors.message && (
                      <p className="text-sm text-destructive">{errors.message.message}</p>
                    )}
                  </div>

                  {/* hCaptcha */}
                  <div className="flex justify-center">
                    <HCaptcha
                      ref={captchaRef}
                      sitekey={HCAPTCHA_SITE_KEY}
                      onVerify={onHCaptchaChange}
                      reCaptchaCompat={false}
                    />
                  </div>
                  {!captchaToken && submitStatus === "error" && submitMessage.includes("captcha") && (
                    <p className="text-sm text-destructive text-center">Please complete the captcha to continue.</p>
                  )}

                  {/* Submit Status Messages */}
                  {submitStatus === "success" && (
                    <div className="flex items-center gap-2 p-3 rounded-md bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-200">
                      <CheckCircle className="h-5 w-5 shrink-0" />
                      <p className="text-sm">{submitMessage}</p>
                    </div>
                  )}

                  {submitStatus === "error" && (
                    <div className="flex items-center gap-2 p-3 rounded-md bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200">
                      <XCircle className="h-5 w-5 shrink-0" />
                      <p className="text-sm">{submitMessage}</p>
                    </div>
                  )}

                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Send className="mr-2 h-4 w-4 animate-pulse" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        {t("contact.send")}
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
