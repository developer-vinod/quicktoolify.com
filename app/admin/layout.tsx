    'use client';

    import { useState, useEffect } from 'react';
    import { usePathname, useRouter } from 'next/navigation';

    const ALLOWED_EMAIL = 'vinodgoswami3063@gmail.com'; // UPDATE THIS EMAIL

    export default function AdminLayout({ children }: { children: React.ReactNode }) {
      const [authed, setAuthed] = useState(false);
      const [checking, setChecking] = useState(true);
      const [accessCode, setAccessCode] = useState('');
      const [error, setError] = useState('');
      const [loading, setLoading] = useState(false);
      const router = useRouter();

      useEffect(() => {
        const stored = sessionStorage.getItem('admin_authed');
        if (stored === '1') {
          setAuthed(true);
        }
        setChecking(false);
      }, []);

      async function handleLogin(e: React.FormEvent) {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
          const res = await fetch('/api/admin/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code: accessCode }),
          });
          const data = await res.json();
          if (data.success) {
            sessionStorage.setItem('admin_authed', '1');
            setAuthed(true);
          } else {
            setError('Invalid access code');
          }
        } catch (err) {
          setError('Something went wrong');
        } finally {
          setLoading(false);
        }
      }

      function handleLogout() {
        sessionStorage.removeItem('admin_authed');
        setAuthed(false);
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

                {/* Access Code Form */}
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label htmlFor="access-code" className="block text-sm font-medium text-gray-400 mb-1">Access Code</label>
                    <input
                      id="access-code"
                      type="password"
                      value={accessCode}
                      onChange={(e) => setAccessCode(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
                      placeholder="Enter your access code"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading || !accessCode.trim()}
                    className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-900 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-colors"
                  >
                    {loading ? 'Logging in...' : 'Login'}
                  </button>
                </form>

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
  