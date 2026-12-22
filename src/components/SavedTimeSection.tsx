import React from 'react';

const SCENES = [
  { photo: '/assets/yoga.jpg', title: 'Time for yourself', text: 'Give time for that long-pending health goal.', alt: 'A yoga class meditating on mats in a sunlit studio' },
  { photo: '/assets/work.jpg', title: 'Earn more', text: 'Take on a side project or a few extra hours of work.', alt: 'Two people working on laptops at a street cafe' },
  { photo: 'https://images.unsplash.com/36/xIsiRLngSRWN02yA2BbK_submission-photo-7.jpg?fm=jpg&q=75&w=1400&auto=format&fit=crop', title: 'Go somewhere new', text: 'Plan the trip, book it, pack for it.', alt: 'A woman with a backpack walking down a busy street' },
];

export const SavedTimeSection: React.FC = () => (
  <section id="saved-time" className="py-8 sm:py-10 bg-[#171B4B] text-white">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-4">
      <div className="space-y-1">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">What would you do with 2 more hours?</h2>
        <p className="text-white/75">
          Save 2 of your 24 hours each day and you have 730 hours a year, about 30 full days.
        </p>
      </div>

      <div role="img" aria-label="2 of 24 hours saved" className="grid gap-1" style={{ gridTemplateColumns: 'repeat(24, 1fr)' }}>
        {Array.from({ length: 24 }, (_, h) => (
          <span key={h} className={`h-6 rounded-sm ${h >= 22 ? 'bg-[#FBBF24]' : 'bg-white/15'}`} />
        ))}
      </div>

      <p className="!mt-1.5 text-right text-sm font-semibold text-[#FBBF24]">2 hours saved</p>

      <div className="grid sm:grid-cols-3 gap-3 sm:gap-4">
        {SCENES.map((s) => (
          <figure key={s.title} className="flex sm:block items-center gap-3">
            <img
              src={s.photo}
              alt={s.alt}
              loading="lazy"
              width={900}
              height={600}
              className="w-2/5 sm:w-full shrink-0 aspect-[3/2] object-cover rounded-xl wyl-zoom"
            />
            <figcaption className="sm:mt-2">
              <h3 className="font-bold text-base sm:text-lg leading-tight">{s.title}</h3>
              <p className="text-xs sm:text-sm text-white/70">{s.text}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="border-t border-white/15 pt-4 text-white/85">
        If you put those hours into paid work: at ₹500 an hour and a 50% productive-time factor, 730 hours is an estimated ₹1,82,500 a year.
        <span className="block mt-1 text-white/55">An example, not guaranteed income.</span>
      </p>
    </div>
  </section>
);