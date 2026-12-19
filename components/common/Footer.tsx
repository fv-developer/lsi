"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#181f3d] text-white pt-16 pb-8 border-t border-white/10 relative overflow-hidden">
      {/* Background Decorative Blur */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#334180]/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        {/* Main Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="inline-block">
              <Image
                src="/images/logo/LSI-white-logo.png"
                alt="LSI - Lifeness Science Institute"
                width={180}
                height={55}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-white/70 text-sm leading-relaxed max-w-md">
              India&apos;s premier specialist institute for Integrative Nutrition &amp; Dietetics.
              Offering University of Mumbai affiliated degrees
              and clinical placement support.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white/80">
                <Award className="w-4 h-4 text-amber-400 shrink-0" />
                <span>University of Mumbai Affiliated</span>
              </div>
            </div>
          </div>

          {/* Institute Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Institute
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-white/70 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="text-white/70 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/campus-tour" className="text-white/70 hover:text-white transition-colors">
                  Campus Tour
                </Link>
              </li>
              <li>
                <Link href="/about-us#our-faculty" className="text-white/70 hover:text-white transition-colors">
                  Our Faculty
                </Link>
              </li>
              <li>
                <Link href="/admissions" className="text-white/70 hover:text-white transition-colors">
                  Admissions
                </Link>
              </li>
              <li>
                <Link href="/apply" className="text-white/70 hover:text-white transition-colors">
                  Apply Now
                </Link>
              </li>
            </ul>
          </div>

          {/* Campus Life & Updates */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/student-life" className="text-white/70 hover:text-white transition-colors">
                  Student Life
                </Link>
              </li>
              <li>
                <Link href="/internship-placements" className="text-white/70 hover:text-white transition-colors">
                  Internship &amp; Placements
                </Link>
              </li>
              <li>
                <Link href="/conferences" className="text-white/70 hover:text-white transition-colors">
                  Conferences
                </Link>
              </li>
              <li>
                <Link href="/newsletter" className="text-white/70 hover:text-white transition-colors">
                  Newsletter
                </Link>
              </li>
              <li>
                <Link href="/news-events" className="text-white/70 hover:text-white transition-colors">
                  News &amp; Events
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="text-white/70 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/ai-assistant" className="text-white/70 hover:text-white transition-colors">
                  AI Assistant
                </Link>
              </li>
            </ul>
          </div>

          {/* Academic Programs */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Programmes
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/programs/bsc-integrative-nutrition-dietetics" className="text-white/70 hover:text-white transition-colors">
                  B.Sc. (Hons)* Integrative Nutrition
                </Link>
              </li>
              <li>
                <Link href="/programs/msc-integrative-nutrition-dietetics" className="text-white/70 hover:text-white transition-colors">
                  M.Sc. Integrative Nutrition
                </Link>
              </li>
              <li>
                <Link href="/programs/pg-diploma-holistic-lifestyle-wellness-coaching" className="text-white/70 hover:text-white transition-colors">
                  PG Diploma in Wellness Coaching
                </Link>
              </li>
              <li>
                <Link href="/programs/diploma-health-integrative-lifestyle" className="text-white/70 hover:text-white transition-colors">
                  DHIL - Diploma in Health
                </Link>
              </li>
              <li>
                <Link href="/programs" className="inline-flex items-center gap-1 text-amber-400 hover:text-amber-300 font-medium transition-colors pt-1">
                  <span>View All Programs</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Leadership &amp; Sustainability Institute (LSI). All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white/80 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white/80 transition-colors">
              Terms of Service
            </Link>
            <Link href="/accreditation" className="hover:text-white/80 transition-colors">
              Accreditation &amp; Affiliations
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
