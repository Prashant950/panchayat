import { useLang } from '../../context/LangContext.jsx';
import Reveal from '../ui/Reveal.jsx';
import { Insta, Fb, XIcon, YouTube, LinkedIn, Users, Ext, Sparkles } from '../ui/Icons.jsx';
import { site } from '../../data/content.js';
import CyberAlert from '../common/CyberAlert.jsx';

export default function Social() {
  const { lang } = useLang();
  const hi = lang === 'hi';

  const cards = [
    {
      name: 'Instagram',
      handle: '@chiluli_tiloi_amethi_2022',
      url: site.instagram,
      icon: <Insta className="h-5 w-5 sm:h-6 sm:w-6" />,
      tag: hi ? 'फ़ोटो व रील्स' : 'Photos & Updates',
    },
    {
      name: 'Facebook',
      handle: 'Gram Panchayat Chiluli',
      url: site.facebook,
      icon: <Fb className="h-5 w-5 sm:h-6 sm:w-6" />,
      tag: hi ? 'सामुदायिक पेज' : 'Community Page',
    },
    {
      name: 'X',
      handle: site.xHandle,
      url: site.x,
      icon: <XIcon className="h-5 w-5 sm:h-6 sm:w-6" />,
      tag: hi ? 'त्वरित समाचार व अपडेट' : 'News & Announcements',
    },
    {
      name: 'YouTube',
      handle: site.youtubeHandle,
      url: site.youtube,
      icon: <YouTube className="h-5 w-5 sm:h-6 sm:w-6" />,
      tag: hi ? 'वीडियो व कार्यक्रम' : 'Videos & Events',
    },
    {
      name: 'LinkedIn',
      handle: site.linkedinHandle,
      url: site.linkedin,
      icon: <LinkedIn className="h-5 w-5 sm:h-6 sm:w-6" />,
      tag: hi ? 'आधिकारिक प्रोफ़ाइल' : 'Official Profile',
    }
  ];

  const groupBenefits = hi
    ? ['गाँव की सीधी चर्चा', 'ताज़ा विकास अपडेट्स', 'जनसेवा व सूचनाएँ']
    : ['Village Dialogue', 'Live Updates', 'Community Unity'];

  return (
    <section className="relative w-full max-w-full overflow-hidden bg-navy py-16 sm:py-24 md:py-28 text-ivory">
      {/* Background with blur */}
      <img
        src="/images/gram-sabha-program.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-15"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/80 to-navy" />

      <div className="relative mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="w-full min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-3 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Connect & Follow</span>
          </div>
          <h2 className="mt-3 font-serif text-2xl sm:text-4xl md:text-5xl font-medium leading-tight">
            {hi ? 'गाँव के साथ ऑनलाइन जुड़ें' : 'Stay Close to Chiluli Village'}
          </h2>
          <p className="mt-2 text-xs sm:text-base text-ivory/70 max-w-xl leading-relaxed">
            {hi
              ? 'ग्राम पंचायत चिलूली के आधिकारिक सोशल मीडिया चैनलों पर गाँव की ताज़ा गतिविधियाँ, कार्यक्रम एवं उत्सव देखें।'
              : 'Catch the latest village events, celebrations, and developmental updates directly on our community channels.'}
          </p>
        </Reveal>

        {/* Attractive Facebook Group Member Invitation Spotlight */}
        <Reveal delay={0.1} className="mt-8 sm:mt-10 w-full min-w-0">
          <div className="relative overflow-hidden rounded-3xl border-2 border-gold/60 bg-gradient-to-br from-gold/20 via-white/[0.07] to-navy/90 p-5 sm:p-8 shadow-2xl backdrop-blur-md">
            <div className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-gold/20 blur-3xl" />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0 flex-1">
                <div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-navy/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                  <Users className="h-3.5 w-3.5" />
                  <span>{hi ? 'आधिकारिक फ़ेसबुक ग्रुप • सदस्यता आमंत्रण' : 'Official Facebook Group • Member Invite'}</span>
                </div>

                <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-ivory leading-snug">
                  {hi
                    ? 'चिलूली ग्राम समुदाय के सदस्य बनें!'
                    : 'Become a Member of the Chiluli Community Group!'}
                </h3>

                <p className="mt-2 max-w-2xl text-xs sm:text-sm text-ivory/85 leading-relaxed">
                  {hi
                    ? 'गाँव के सभी नागरिकों, युवाओं और प्रबुद्धजनों से सादर अनुरोध है कि हमारे आधिकारिक फ़ेसबुक ग्रुप से जुड़कर सदस्य बनें। यहाँ आप गाँव की विकास योजनाओं, सूचनाओं, आयोजनों और सकारात्मक संवाद का सीधा हिस्सा बन सकते हैं।'
                    : 'We warmly invite every citizen, youth, and well-wisher of Chiluli to join our official Facebook Group as a member — stay connected with development updates, village notices, community events, and shared dialogue.'}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {groupBenefits.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] sm:text-xs font-medium text-ivory/90"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="shrink-0 flex flex-col items-start lg:items-end gap-2">
                <a
                  href={site.facebookGroup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-gold px-6 py-3.5 text-sm sm:text-base font-bold text-navy shadow-xl transition-all duration-300 hover:scale-[1.03] hover:brightness-110 active:scale-95"
                >
                  <Fb className="h-5 w-5" />
                  <span>{hi ? 'ग्रुप से जुड़ें · सदस्य बनें' : 'Join Group · Become a Member'}</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
                <span className="text-[11px] text-gold/90 font-medium pl-1 lg:pr-2">
                  {hi ? 'एक क्लिक में हमारे फ़ेसबुक ग्रुप से जुड़ें' : 'Tap to open & request membership on Facebook'}
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-6 sm:mt-8 grid w-full min-w-0 gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <Reveal key={card.name} className="w-full min-w-0">
              <a
                href={card.url}
                target="_blank"
                rel="noopener noreferrer"
                title={`${card.name}: ${card.handle}`}
                className="group block h-full w-full min-w-0 overflow-hidden rounded-2xl border border-gold/40 bg-white/5 p-4 sm:p-5 backdrop-blur-md transition-all duration-300 hover:border-gold hover:bg-white/10 hover:shadow-xl active:scale-[0.99]"
              >
                {/* Header row: Icon, Name/Handle, Arrow Action */}
                <div className="flex w-full min-w-0 items-center justify-between gap-3">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold transition duration-300 group-hover:scale-105 group-hover:bg-gold group-hover:text-navy">
                      {card.icon}
                    </div>
                    <div className="min-w-0 flex-1 overflow-hidden">
                      <h3 className="truncate font-serif text-xl font-medium text-ivory">
                        {card.name}
                      </h3>
                      <p
                        className="truncate text-[11px] sm:text-xs text-gold/90 font-mono tracking-tight"
                        title={card.handle}
                      >
                        {card.handle}
                      </p>
                    </div>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-gold transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-gold group-hover:text-navy">
                    <Ext className="h-3.5 w-3.5" />
                  </span>
                </div>

                {/* Footer row: Tag & Action CTA */}
                <div className="mt-4 flex w-full min-w-0 items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs">
                  <span className="truncate text-ivory/60 text-[11px] sm:text-xs">
                    {card.tag}
                  </span>
                  <span className="shrink-0 font-semibold text-gold transition group-hover:underline flex items-center gap-1">
                    <span>{hi ? 'चैनल देखें' : 'Visit'}</span>
                    <span>→</span>
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Highlighted Cyber Crime Advisory Alert */}
        <Reveal delay={0.2} className="mt-8 sm:mt-10 w-full min-w-0">
          <CyberAlert />
        </Reveal>
      </div>
    </section>
  );
}
