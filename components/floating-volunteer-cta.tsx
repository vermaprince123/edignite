"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Users } from "lucide-react";

export function FloatingVolunteerCTA() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 0.5 }}
      className="fixed bottom-6 right-5 z-50 md:hidden"
    >
      <Link
        href="/volunteer"
        className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-2xl font-semibold text-sm active:scale-95 transition-transform"
        aria-label="Volunteer with Edignite"
      >
        <Users className="h-4 w-4" />
        Volunteer
      </Link>
    </motion.div>
  );
}
