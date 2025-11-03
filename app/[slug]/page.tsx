'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { mockCreators } from '../data/mockData';
import { notFound } from 'next/navigation';
import TierBadge from '../components/TierBadge';
import BlogSection from '../components/BlogSection';
import VideoGallery from '../components/VideoGallery';

const socialPlatforms: Record<string, { name: string; color: string; icon: string }> = {
  youtube: { name: 'YouTube', color: 'bg-red-600 hover:bg-red-700', icon: '▶️' },
  instagram: { name: 'Instagram', color: 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600', icon: '📷' },
  tiktok: { name: 'TikTok', color: 'bg-black hover:bg-gray-800', icon: '🎵' },
  facebook: { name: 'Facebook', color: 'bg-blue-600 hover:bg-blue-700', icon: '👍' },
};

export default function ProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const creator = mockCreators.find(c => c.slug === resolvedParams.slug);
  const [copied, setCopied] = useState(false);

  if (!creator) {
    notFound();
  }

  // Use custom theme or default
  const theme = creator.theme || {
    primary: creator.themeColor,
    secondary: creator.themeColor,
    accent: creator.themeColor,
    buttonStyle: 'rounded' as const,
    layout: 'classic' as const,
  };

  const buttonClass = 
    theme.buttonStyle === 'pill' ? 'rounded-full' :
    theme.buttonStyle === 'sharp' ? 'rounded-none' :
    'rounded-lg';

  const copyToClipboard = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareWhatsApp = () => {
    const text = `Check out ${creator.name}'s profile on CreatorPH!`;
    const url = window.location.href;
    window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
  };

  const shareFacebook = () => {
    const url = window.location.href;
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">C</span>
              </div>
              <span className="font-accent font-bold text-xl text-gray-900">CreatorPH</span>
            </Link>
            <Link href="/demo-signup" className="btn-primary text-sm px-4 py-2">
              Gawa ng Profile
            </Link>
          </div>
        </div>
      </header>

      {/* Profile Container */}
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Banner */}
          <div
            className="h-48 bg-cover bg-center"
            style={{
              backgroundImage: `url(${creator.bannerImage})`,
              backgroundColor: creator.themeColor,
            }}
          />

          {/* Profile Content */}
          <div className="px-6 pb-8">
            {/* Profile Image */}
            <div className="flex justify-center -mt-16 mb-4">
              <img
                src={creator.profileImage}
                alt={creator.name}
                className="w-32 h-32 rounded-full border-4 border-white shadow-lg"
              />
            </div>

            {/* Name & Featured Badge */}
            <div className="text-center mb-2">
              <div className="flex flex-col items-center gap-3 mb-1">
                <h1 className="text-3xl font-bold">{creator.name}</h1>
                <TierBadge 
                  tier={creator.tier} 
                  tierLocation={creator.tierLocation}
                  badgeIcon={creator.badgeIcon}
                  size="md"
                />
              </div>
              <p className="text-xl text-gray-600">{creator.tagline}</p>
            </div>

            {/* Stats */}
            <div className="flex items-center justify-center gap-6 mb-6 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <span>👁️</span>
                <strong>{creator.stats.profileViews.toLocaleString()}</strong> views
              </span>
              <span className="flex items-center gap-1">
                <span>👥</span>
                <strong>{creator.stats.totalFollowers.toLocaleString()}</strong> followers
              </span>
            </div>

            {/* Bio */}
            <div className="mb-8 text-center max-w-xl mx-auto">
              <p className="text-gray-700 leading-relaxed">{creator.bio}</p>
            </div>

            {/* Social Links */}
            <div className="space-y-3 mb-8">
              {creator.socialLinks.map((link, index) => {
                const platform = socialPlatforms[link.platform];
                return (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block w-full ${platform.color} text-white font-semibold py-4 px-6 ${buttonClass} transition-all duration-200 active:scale-95 touch-manipulation min-h-[56px] flex items-center justify-between group`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-2xl">{platform.icon}</span>
                      <span>{platform.name}</span>
                    </span>
                    <span className="text-sm opacity-80">
                      {(link.followers / 1000).toFixed(link.followers >= 1000 ? 0 : 1)}K followers →
                    </span>
                  </a>
                );
              })}
            </div>

            {/* Contact Buttons */}
            <div className="space-y-3 mb-8">
              <h3 className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                Contact Me
              </h3>
              {creator.contactInfo.whatsapp && (
                <a
                  href={`https://wa.me/${creator.contactInfo.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full bg-accent-green hover:bg-accent-green/90 text-white font-semibold py-4 px-6 ${buttonClass} transition-all duration-200 active:scale-95 touch-manipulation min-h-[56px] flex items-center justify-center gap-2`}
                >
                  <span className="text-2xl">💬</span>
                  <span>Message on WhatsApp</span>
                </a>
              )}
              {creator.contactInfo.email && (
                <a
                  href={`mailto:${creator.contactInfo.email}`}
                  className={`block w-full bg-gray-700 hover:bg-gray-800 text-white font-semibold py-4 px-6 ${buttonClass} transition-all duration-200 active:scale-95 touch-manipulation min-h-[56px] flex items-center justify-center gap-2`}
                  style={{ backgroundColor: theme.secondary }}
                >
                  <span className="text-2xl">📧</span>
                  <span>Send Email</span>
                </a>
              )}
              {creator.contactInfo.messenger && (
                <a
                  href={`https://m.me/${creator.contactInfo.messenger}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 ${buttonClass} transition-all duration-200 active:scale-95 touch-manipulation min-h-[56px] flex items-center justify-center gap-2`}
                >
                  <span className="text-2xl">💬</span>
                  <span>Message on Messenger</span>
                </a>
              )}
            </div>

            {/* Share Section */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                I-share ang Profile
              </h3>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={copyToClipboard}
                  className="btn-secondary text-sm py-3 flex flex-col items-center gap-1"
                >
                  <span className="text-xl">{copied ? '✓' : '🔗'}</span>
                  <span className="text-xs">{copied ? 'Copied!' : 'Copy Link'}</span>
                </button>
                <button
                  onClick={shareWhatsApp}
                  className="bg-accent-green hover:bg-accent-green/90 text-white text-sm py-3 rounded-lg transition-all duration-200 active:scale-95 flex flex-col items-center gap-1"
                >
                  <span className="text-xl">💬</span>
                  <span className="text-xs">WhatsApp</span>
                </button>
                <button
                  onClick={shareFacebook}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-sm py-3 rounded-lg transition-all duration-200 active:scale-95 flex flex-col items-center gap-1"
                >
                  <span className="text-xl">👍</span>
                  <span className="text-xs">Facebook</span>
                </button>
              </div>
            </div>

            {/* Powered By */}
            <div className="mt-8 text-center">
              <Link href="/" className="text-sm text-gray-500 hover:text-primary">
                Powered by <span className="font-semibold">CreatorPH</span> 🚀
              </Link>
            </div>
          </div>
        </div>

        {/* Blog Section */}
        {creator.blogPosts && creator.blogPosts.length > 0 && (
          <div className="mt-8">
            <BlogSection posts={creator.blogPosts} creatorSlug={creator.slug} />
          </div>
        )}

        {/* Video Gallery */}
        {creator.videos && creator.videos.length > 0 && (
          <div className="mt-8">
            <VideoGallery videos={creator.videos} />
          </div>
        )}

        {/* CTA Banner */}
        <div className="mt-8 bg-gradient-to-r from-primary to-accent-purple text-white rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-2">Gusto mo rin ng ganito?</h3>
          <p className="mb-4 opacity-90">Create your FREE profile in 3 minutes!</p>
          <Link href="/demo-signup" className="btn-secondary inline-flex bg-white text-primary hover:bg-gray-100">
            Gawa ng Profile Ngayon! 🚀
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">&copy; 2025 CreatorPH. Made with ❤️ for Filipino creators.</p>
        </div>
      </footer>
    </div>
  );
}
