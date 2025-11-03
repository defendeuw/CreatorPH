'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function DemoSignupPage() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo: just show success message
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-3xl font-bold mb-2">Ayos! Welcome to CreatorPH!</h1>
          <p className="text-gray-600 mb-6">
            Salamat sa pag-signup, <strong>{name}</strong>! Check your email ({email}) for next steps.
          </p>
          <p className="text-sm text-gray-500 mb-6">
            <strong>Note:</strong> This is a demo. In the real app, you'd be redirected to create your profile now!
          </p>
          <div className="space-y-3">
            <Link href="/creators" className="btn-primary w-full">
              Browse Other Creators
            </Link>
            <Link href="/" className="btn-secondary w-full">
              Back to Homepage
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <span className="font-accent font-bold text-xl text-gray-900">CreatorPH</span>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-16 max-w-md">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Gawa ng FREE Profile!</h1>
            <p className="text-gray-600">
              Join 500+ Filipino creators already on CreatorPH
            </p>
          </div>

          {/* Benefits */}
          <div className="bg-primary-50 rounded-lg p-4 mb-6">
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-accent-green">✓</span>
                <span>100% FREE forever</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent-green">✓</span>
                <span>3-minute setup</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent-green">✓</span>
                <span>No credit card required</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent-green">✓</span>
                <span>Get discovered by brands</span>
              </li>
            </ul>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Juan Dela Cruz"
                className="input-field"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                required
                placeholder="juan@example.com"
                className="input-field"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                required
                placeholder="Minimum 8 characters"
                className="input-field"
                minLength={8}
              />
              <p className="text-xs text-gray-500 mt-1">At least 8 characters</p>
            </div>

            <button type="submit" className="btn-primary w-full text-lg mt-6">
              Create My Profile - FREE! 🚀
            </button>
          </form>

          {/* Terms */}
          <p className="text-xs text-gray-500 text-center mt-4">
            By signing up, you agree to our{' '}
            <Link href="#" className="text-primary hover:underline">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="#" className="text-primary hover:underline">
              Privacy Policy
            </Link>
          </p>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              May account na?{' '}
              <Link href="#" className="text-primary font-semibold hover:underline">
                Log In
              </Link>
            </p>
          </div>
        </div>

        {/* Social Proof */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600 mb-4">Trusted by Filipino creators:</p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <div className="text-xs bg-white rounded-lg px-4 py-2 shadow-sm">
              <strong className="text-primary">500+</strong> creators
            </div>
            <div className="text-xs bg-white rounded-lg px-4 py-2 shadow-sm">
              <strong className="text-primary">50K+</strong> profile views
            </div>
            <div className="text-xs bg-white rounded-lg px-4 py-2 shadow-sm">
              <strong className="text-primary">100%</strong> FREE
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
