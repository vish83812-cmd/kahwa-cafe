import React from 'react';
import { INSTAGRAM_POSTS, CAFE_INFO } from '../data/cafeData';
import { Instagram, Heart, MessageCircle, ExternalLink, Sparkles } from 'lucide-react';

export const InstagramFeed: React.FC = () => {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#0b0806] border-t border-b border-[#281a12]/80">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#d4af37] mb-2">
              <Instagram className="w-4 h-4 text-[#d4af37]" />
              <span>@kahwa.raw.cafe on Instagram</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury font-bold text-[#f2e6db]">
              Follow Our Edmonton Coffee Journey
            </h2>
          </div>

          <a
            href={CAFE_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full border border-[#d4af37] text-xs font-bold uppercase tracking-wider text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0b0806] transition-all flex items-center gap-2 shadow-lg"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow @kahwa.raw.cafe</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Grid of Instagram Posts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INSTAGRAM_POSTS.map(post => (
            <a
              key={post.id}
              href={CAFE_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative h-80 rounded-3xl overflow-hidden glass-card border border-[#281a12] hover:border-[#d4af37]/60 transition-all duration-300 block"
            >
              <img
                src={post.image}
                alt="Kahwa Raw Cafe Instagram Post"
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />

              {/* Hover Dark Overlay with Likes & Caption */}
              <div className="absolute inset-0 bg-[#0b0806]/85 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs font-semibold text-[#d4af37]">
                  <span className="flex items-center gap-1">
                    <Instagram className="w-4 h-4" /> @kahwa.raw.cafe
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>

                <p className="text-xs text-[#e8dfd8] leading-relaxed line-clamp-4 font-sans-clean">
                  {post.caption}
                </p>

                <div className="flex items-center gap-4 text-xs font-semibold text-[#d4af37]">
                  <span className="flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 fill-current" /> {post.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-3.5 h-3.5" /> {post.comments}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
