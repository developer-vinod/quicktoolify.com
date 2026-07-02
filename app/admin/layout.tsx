    'use client';

    import { useState, useEffect } from 'react';
    import { usePathname, useRouter } from 'next/navigation';

    const ALLOWED_EMAIL = 'vinodgoswami3063@gmail.com'; // UPDATE THIS EMAIL
    const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || ''; // ENSURE THIS IS SET IN .env

    declare global {
      interface Window {
        google: any;
        handleGoogleSignIn: (response: any) => void;
      }
    }

    function parseJwt(token: string) {
      try {
        return JSON.parse(atob(token.split('.')[1]));
      } catch {
        return null;
      }
    }

    export default function AdminLayout({ children }: { children: React.ReactNode }) {
      const [authed, setAuthed] = useState(false);
      const [checking, setChecking] = useState(true);
      const [error, setError] = useState('');
      const router = useRouter();

      useEffect(() => {
        const stored = sessionStorage.getItem('admin_authed');
        const storedEmail = sessionStorage.getItem('admin_email');
        if (stored === '1' && storedEmail === ALLOWED_EMAIL) {
          setAuthed(true);
          setChecking(false);
          return;
        }
        setChecking(false);

        const script = document.createElement('script');
        script.src = 'https://accounts.google.com/gsi/client';
        script.async = true;
        script.defer = true;
        script.onload = () => {
          if (!window.google) return;
          window.google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            callback: (response: any) => {
              const payload = parseJwt(response.credential);
              if (!payload) {
                setError('Invalid token');
                return;
              }
              if (payload.email !== ALLOWED_EMAIL) {
                setError(`Access denied. Only ${ALLOWED_EMAIL} is allowed.`);
                return;
              }
              sessionStorage.setItem('admin_authed', '1');
              sessionStorage.setItem('admin_email', payload.email);
              setAuthed(true);
              setError('');
            },
            auto_select: false,
            cancel_on_tap_outside: false,
          });
          window.google.accounts.id.renderButton(
            document.getElementById('google-signin-btn'),
            {
              theme: 'filled_blue',
              size: 'large',
              text: 'signin_with',
              shape: 'rectangular',
              width: 280,
            },
          );
        };
        document.head.appendChild(script);
      }, []);

      function handleLogout() {
        sessionStorage.removeItem('admin_authed');
        sessionStorage.removeItem('admin_email');
        setAuthed(false);
        if (window.google) {
          window.google.accounts.id.disableAutoSelect();
        }
      }

      if (checking) {
        return (
          <div className="min-h-screen bg-gray-950 flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        );
      }

      if (!authed) {
        return (
          <>
            {/* Block all crawlers */}
            <meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />

            <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
              <div className="bg-gray-900 rounded-2xl p-8 w-full max-w-sm border border-gray-800 shadow-2xl">
                {/* Logo */}
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">≡ƒöÉ</span>
                  </div>
                  <h1 className="text-white text-2xl font-black mb-1">Admin Access</h1>
                  <p className="text-gray-500 text-sm">Quicktoolify Dashboard</p>
                </div>

                {/* Google Sign In Button */}
                <div className="flex justify-center mb-4">
                  <div id="google-signin-btn" />
                </div>

                {/* Error */}
                {error && (
                  <div className="mt-4 bg-red-900/30 border border-red-700 rounded-xl p-3">
                    <p className="text-red-400 text-sm text-center">{error}</p>
                  </div>
                )}

                <p className="text-gray-600 text-xs text-center mt-6">
                  Only authorized accounts can access this area.
                </p>
              </div>
            </div>
          </>
        );
      }

      return (
        <>
          {/* Block all crawlers on admin pages */}
          <meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />

          {/* Admin top bar */}
          <div className="bg-gray-900 border-b border-gray-800 px-4 py-2 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-green-400 text-sm font-bold">≡ƒöÉ Admin</span>
              <span className="text-gray-500 text-xs">|</span>
              <span className="text-gray-400 text-xs">{ALLOWED_EMAIL}</span>
            </div>
            <div className="flex items-center gap-3">
              <a href="/" className="text-gray-400 hover:text-white text-xs transition-colors">Site</a>
              <button
                onClick={handleLogout}
                className="text-xs bg-red-900/50 hover:bg-red-900 text-red-400 hover:text-red-300 px-3 py-1.5 rounded-lg transition-colors border border-red-800"
              >
                Logout
              </button>
            </div>
          </div>

          {children}
        </>
      );
    }
  