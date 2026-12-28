import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';
import type { EventType, PageRoute } from '../types';
import { ResilientImage } from '../components/ResilientImage';
import { SectionHeading } from '../components/SectionHeading';
import { ThaaliDivider } from '../components/TamilMotifs';
import { TamilEndCard } from '../components/TamilEndCard';
import { WeddingSceneOverlay } from '../components/WeddingSceneOverlay';
import { useLanguage } from '../i18n';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
  onStartBooking: (eventType?: EventType) => void;
}

export function AboutPage({ onNavigate, onStartBooking }: AboutPageProps) {
  const { language, t } = useLanguage();

  return (
    <main className="pt-20">
      {/* 1. Brand Introduction Hero */}
      <section className="relative isolate bg-woven-leaf py-20 lg:py-28">
        <WeddingSceneOverlay scene="about" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#6F9674]">
              {t('The Story Behind the Celebrations')}
            </p>
            <h1 className="font-display mt-4 text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.06] text-[#244C3A]">
              {t('Bringing Your Special Moments Together.')}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-[1.75] text-[#49382C]/90">
              {t('Based in Erode, Tamil Nadu, Senthur Events focuses on traditional wedding management, shop opening and grand launch setups, and natural event decoration. Our guiding principle is simple:')}{' '}
              <span className="font-serif-support italic text-[#244C3A]">
                “{language === 'ta' ? BUSINESS.tamilTagline : BUSINESS.tagline}”
              </span>
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onStartBooking('Wedding')}
                className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[#244C3A] px-6 py-3 text-sm font-semibold text-[#FFFDF5] transition-colors hover:bg-[#1A382A]"
              >
                {t('Check Date Availability')}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-12 items-center rounded-md border border-[#244C3A]/25 px-6 py-3 text-sm font-medium text-[#244C3A] transition-colors hover:bg-[#FFFDF5]"
              >
                {t('Contact Our Team')}
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden rounded-lg border border-[#244C3A]/10 lg:col-span-6"
          >
            <div className="aspect-[4/3]">
              <ResilientImage
                src={MEDIA_ASSETS.heroEntrance}
                alt="Traditional Tamil Nadu wedding entrance pandhal with banana trees and mango-leaf thoranam"
                loading="eager"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Founder Introduction */}
      <section className="bg-[#EDF5EE]/75 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="overflow-hidden rounded-lg border border-[#244C3A]/10 lg:col-span-4">
              <div className="aspect-[4/5]">
                <ResilientImage
                  src={MEDIA_ASSETS.founderPortrait}
                  alt={t('Founder of Senthur Events')}
                />
              </div>
            </div>

            <div className="lg:col-span-8 lg:pl-6">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#6F9674]">
                {t('About Me')}
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold text-[#244C3A] sm:text-4xl">
                {t('Every Celebration Is Personal.')}
              </h2>
              <div className="mt-5 space-y-4 text-[15px] leading-[1.75] text-[#49382C]/85">
                <p>
                  {t('I’m the founder of Senthur Events, passionate about creating memorable celebrations and beautiful event experiences.')}
                </p>
                <p>
                  {t('My focus is on wedding decorations, college and school functions, and custom-themed events.')}
                </p>
                <p>
                  {t('I believe every event has a unique story and deserves special attention to detail.')}
                </p>
                <p>
                  {t('My goal is to turn every client’s vision into reality with creativity and dedication.')}
                </p>
                <p>
                  {t('For me, every celebration is personal, and every detail matters.')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3. Wedding-Focused Approach & End-to-End Coordination */}
      <section className="bg-[#FFFDF5] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="overflow-hidden rounded-lg border border-[#244C3A]/10 lg:col-span-5">
              <div className="aspect-[3/4]">
                <ResilientImage
                  src={MEDIA_ASSETS.entrancePathway}
                  alt="Traditional Tamil wedding corridor adorned with jasmine garlands, banana trees, and kolam"
                />
              </div>
            </div>

            <div className="space-y-10 lg:col-span-7 lg:pl-6">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#6F9674]">
                  {t('Wedding-Focused Approach')}
                </p>
                <h2 className="font-display mt-3 text-3xl font-semibold text-[#244C3A] sm:text-4xl">
                  {t('Built Around Tamil Wedding Traditions')}
                </h2>
                <p className="mt-4 text-[15px] leading-[1.75] text-[#49382C]/85">
                  {t('A Tamil wedding carries deep family meaning — from welcoming guests under a woven pandhal flanked by vaazhai maram, to arranging fresh jasmine garlands, mango-leaf thoranam, thaamboolam trays, and brass kuthu vilakku lamps before muhurtham. We structure every discussion around keeping those details calm, timely, and culturally respectful.')}
                </p>
              </div>

              <div className="border-t border-[#244C3A]/12 pt-8">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#6F9674]">
                  {t('End-to-End Coordination')}
                </p>
                <h2 className="font-display mt-3 text-3xl font-semibold text-[#244C3A] sm:text-4xl">
                  {t('From First Conversation to Event Day')}
                </h2>
                <p className="mt-4 text-[15px] leading-[1.75] text-[#49382C]/85">
                  {t('Start by sharing your preferred date, venue, and event requirements. Together we review the decoration scope, confirm open slots, and align on the agreed arrangements before preparation begins. You celebrate with your guests while the team handles the responsibilities confirmed for your function.')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ThaaliDivider className="bg-[#FFFDF5] py-4" />

      {/* 4 & 5. Decoration Philosophy & Aesthetics */}
      <section className="bg-[#FFFDF5] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="order-2 space-y-10 lg:order-1 lg:col-span-6">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#6F9674]">
                  {t('Decoration Philosophy')}
                </p>
                <h2 className="font-display mt-3 text-3xl font-semibold text-[#244C3A] sm:text-4xl">
                  {t('Natural Materials, Handcrafted Warmth')}
                </h2>
                <p className="mt-4 text-[15px] leading-[1.75] text-[#49382C]/85">
                  {t('We favour natural greenery, fresh banana and coconut leaves, ivory drapery, restrained antique-gold accents, and real flowers over artificial colours or cluttered backdrops. The result feels serene, welcoming, and timeless in both person and photographs.')}
                </p>
              </div>

              <div className="border-t border-[#244C3A]/12 pt-8">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#6F9674]">
                  {t('Traditional & Contemporary Balance')}
                </p>
                <h2 className="font-display mt-3 text-3xl font-semibold text-[#244C3A] sm:text-4xl">
                  {t('Suited to Morning Muhurthams & Evening Receptions')}
                </h2>
                <p className="mt-4 text-[15px] leading-[1.75] text-[#49382C]/85">
                  {t('Whether your ceremony takes place in a heritage mandapam, outdoor courtyard, or contemporary banquet hall, we adapt traditional motifs cleanly to the venue lighting and architecture.')}
                </p>
              </div>
            </div>

            <div className="order-1 grid gap-5 sm:grid-cols-2 lg:order-2 lg:col-span-6">
              <div className="overflow-hidden rounded-lg border border-[#244C3A]/10">
                <div className="aspect-[4/3]">
                  <ResilientImage
                    src={MEDIA_ASSETS.thaamboolam}
                    alt="Traditional Tamil thaamboolam platter with betel leaves, turmeric, coconut, and garlands"
                  />
                </div>
              </div>
              <div className="overflow-hidden rounded-lg border border-[#244C3A]/10 sm:mt-8">
                <div className="aspect-[4/3]">
                  <ResilientImage
                    src={MEDIA_ASSETS.receptionGarden}
                    alt="Contemporary botanical courtyard reception with ivory drapes and warm lights"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Shop Openings & Grand Launches */}
      <section className="bg-[#EDF5EE]/75 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="overflow-hidden rounded-lg border border-[#244C3A]/10 lg:col-span-6">
              <div className="aspect-[16/10]">
                <ResilientImage
                  src={MEDIA_ASSETS.shopOpening}
                  alt="South Indian shop opening entrance framed with fresh woven leaf arch, jasmine garlands, and brass lamp"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Commercial Celebrations"
                title="Shop Openings & Grand Launches"
                description="Beyond weddings, Senthur Events prepares welcoming inauguration entrances for stores, showrooms, and commercial launches in and around Erode — featuring traditional mango-leaf thoranam, botanical arches, brass kuthu vilakku lighting, and ribbon-cutting setups."
              />
              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onStartBooking('Shop Opening')}
                  className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[#244C3A] px-6 py-3 text-sm font-semibold text-[#FFFDF5] transition-colors hover:bg-[#1A382A]"
                >
                  {t('Plan Your Launch')}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex min-h-12 items-center rounded-md border border-[#244C3A]/25 bg-[#FFFDF5] px-6 py-3 text-sm font-medium text-[#244C3A] transition-colors hover:bg-[#C8E6C9]/50"
                >
                  {t('Get in Touch')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TamilEndCard onCheckAvailability={() => onStartBooking()} />
    </main>
  );
}
