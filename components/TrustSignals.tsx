'use client';

import React from 'react';
import { CheckCircle, Users, Star, Lock } from 'lucide-react';

interface TrustSignalsProps {
  users?: string;
  rating?: number;
  reviews?: string;
  features?: string[];
  className?: string;
}

export default function TrustSignals({
  users = '1M+',
  rating = 4.9,
  reviews = '12.5K+',
  features = ['100% Free', 'No Signup', 'No Watermark', 'SSL Encrypted'],
  className = '',
}: TrustSignalsProps) {
  return (
    <div className={`grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 my-6 md:my-8 ${className}`}>
      {/* Users Badge */}
      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-3 md:p-4 border border-blue-200 hover:shadow-md transition">
        <div className="flex items-center gap-2 mb-2">
          <Users className="w-4 md:w-5 h-4 md:h-5 text-blue-600" />
          <span className="text-xs font-semibold text-blue-600">TRUSTED</span>
        </div>
        <div className="text-lg md:text-xl font-bold text-blue-900">{users}</div>
        <div className="text-xs text-blue-700">Active Users</div>
      </div>

      {/* Rating Badge */}
      <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-lg p-3 md:p-4 border border-yellow-200 hover:shadow-md transition">
        <div className="flex items-center gap-2 mb-2">
          <Star className="w-4 md:w-5 h-4 md:h-5 text-yellow-600 fill-yellow-600" />
          <span className="text-xs font-semibold text-yellow-600">RATING</span>
        </div>
        <div className="text-lg md:text-xl font-bold text-yellow-900">{rating}/5</div>
        <div className="text-xs text-yellow-700">{reviews} Reviews</div>
      </div>

      {/* Security Badge */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-3 md:p-4 border border-green-200 hover:shadow-md transition">
        <div className="flex items-center gap-2 mb-2">
          <Lock className="w-4 md:w-5 h-4 md:h-5 text-green-600" />
          <span className="text-xs font-semibold text-green-600">SECURE</span>
        </div>
        <div className="text-lg md:text-xl font-bold text-green-900">256-bit</div>
        <div className="text-xs text-green-700">SSL Encrypted</div>
      </div>

      {/* Feature Badge */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-3 md:p-4 border border-purple-200 hover:shadow-md transition">
        <div className="flex items-center gap-2 mb-2">
          <CheckCircle className="w-4 md:w-5 h-4 md:h-5 text-purple-600" />
          <span className="text-xs font-semibold text-purple-600">INSTANT</span>
        </div>
        <div className="text-lg md:text-xl font-bold text-purple-900">Results</div>
        <div className="text-xs text-purple-700">In Seconds</div>
      </div>

      {/* Feature Pills */}
      <div className="col-span-2 md:col-span-4 flex flex-wrap gap-2 pt-2">
        {features.map((feature) => (
          <div
            key={feature}
            className="inline-flex items-center gap-1.5 bg-gray-100 rounded-full px-3 py-1.5 text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-200 transition"
          >
            <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-green-600" />
            <span>{feature}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
