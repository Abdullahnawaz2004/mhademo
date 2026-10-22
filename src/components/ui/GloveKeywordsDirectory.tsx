import React from 'react';
import { SlideIn } from './SectionReveal';
import { Tag } from 'lucide-react';

export interface KeywordCategory {
  heading: string;
  description?: string;
  keywords: string[];
}

interface GloveKeywordsDirectoryProps {
  title: string;
  subtitle?: string;
  description?: string;
  categories: KeywordCategory[];
}

export const GloveKeywordsDirectory: React.FC<GloveKeywordsDirectoryProps> = ({
  title,
  subtitle = 'Procurement Directory & Technical Taxonomy',
  description,
  categories,
}) => {
  return (
    <section className="py-20 bg-steel-dark/10 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <SlideIn from="bottom">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="font-mono text-xs uppercase tracking-widest text-amber-fire mb-3 block flex items-center justify-center gap-2">
              <Tag size={13} className="text-amber-fire" />
              {subtitle}
            </span>
            <h2 className="text-3xl md:text-4xl font-display uppercase tracking-tight mb-4 text-white-pure">
              {title}
            </h2>
            {description && (
              <p className="font-sans text-steel-gray text-sm md:text-base leading-relaxed font-light">
                {description}
              </p>
            )}
          </div>
        </SlideIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <SlideIn key={idx} from="bottom" delay={idx * 0.05}>
              <div className="h-full border border-white/5 bg-forge-black/60 p-6 flex flex-col justify-between hover:border-amber-fire/20 transition-all">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-amber-fire mb-2 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-fire inline-block" />
                    {cat.heading}
                  </h3>
                  {cat.description && (
                    <p className="font-sans text-steel-gray text-xs leading-relaxed mb-4 font-light">
                      {cat.description}
                    </p>
                  )}
                  <ul className="flex flex-wrap gap-2 pt-2">
                    {cat.keywords.map((kw, kIdx) => (
                      <li
                        key={kIdx}
                        className="font-mono text-[11px] leading-tight px-2.5 py-1 bg-steel-dark/40 border border-white/5 text-steel-gray rounded-sm hover:text-white-pure hover:border-amber-fire/40 transition-colors"
                      >
                        {kw}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SlideIn>
          ))}
        </div>
      </div>
    </section>
  );
};
