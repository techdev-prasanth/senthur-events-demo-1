import { ResilientImage } from './ResilientImage';
import { MEDIA_ASSETS } from '../data/media';
import { useLanguage } from '../i18n';

export function FounderPage() {
  const { t } = useLanguage();

  return (
    <section
      id="founder"
      className="bg-[#EDF5EE]/75 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Founder Portrait */}
          <div className="overflow-hidden rounded-lg border border-[#244C3A]/10 lg:col-span-4">
            <div className="aspect-[4/5]">
              <ResilientImage
                src={MEDIA_ASSETS.founderPortrait}
                alt={t('Founder of Senthur Events')}
              />
            </div>
          </div>

          {/* Founder Introduction */}
          <div className="lg:col-span-8 lg:pl-6">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#6F9674]">
              {t('About Me')}
            </p>

            <h1 className="font-display mt-3 text-3xl font-semibold text-[#244C3A] sm:text-4xl">
              {t('Every Celebration Is Personal.')}
            </h1>

            <div className="mt-5 space-y-4 text-[15px] leading-[1.75] text-[#49382C]/85">
              <p>
                {t(
                  'I’m the founder of Senthur Events, passionate about creating memorable celebrations and beautiful event experiences.'
                )}
              </p>

              <p>
                {t(
                  'My focus is on wedding decorations, college and school functions, and custom-themed events.'
                )}
              </p>

              <p>
                {t(
                  'I believe every event has a unique story and deserves special attention to detail.'
                )}
              </p>

              <p>
                {t(
                  'My goal is to turn every client’s vision into reality with creativity and dedication.'
                )}
              </p>

              <p>
                {t(
                  'For me, every celebration is personal, and every detail matters.'
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
