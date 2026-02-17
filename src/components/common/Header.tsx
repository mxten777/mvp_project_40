import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Clock } from 'lucide-react';

const NAV = [
  { path: '/', label: '홈' },
  { path: '/about', label: '회사소개' },
  { path: '/services', label: '서비스' },
  { path: '/support', label: '고객센터' },
  { path: '/contact', label: '연락처' },
] as const;

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 border-b ${
        scrolled
          ? 'bg-slate-900/85 backdrop-blur-md border-white/[0.06]'
          : 'bg-slate-900/70 backdrop-blur-md border-white/[0.04]'
      }`}
    >
      {/* ── 상단 유틸 바 ── */}
      <div className="hidden lg:block border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 flex justify-end items-center h-9 gap-5 text-[13px] text-white/40">
          <a
            href="tel:02-3452-4030"
            className="flex items-center gap-1.5 hover:text-white/80 transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            02-3452-4030
          </a>
          <span className="w-px h-3 bg-white/10" />
          <a
            href="mailto:inplus378@in-plus.kr"
            className="flex items-center gap-1.5 hover:text-white/80 transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            inplus378@in-plus.kr
          </a>
          <span className="w-px h-3 bg-white/10" />
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            평일 09:00 – 18:00
          </span>
        </div>
      </div>

      {/* ── 메인 네비게이션 ── */}
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* 로고 */}
          <Link to="/" className="flex items-center gap-2.5" aria-label="홈">
            <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center">
              <span className="text-white text-sm font-bold leading-none">
                In+
              </span>
            </div>
            <span className="text-[17px] font-bold text-white tracking-tight">
              인플러스
            </span>
          </Link>

          {/* 데스크탑 네비 */}
          <nav className="hidden md:flex items-center gap-0.5">
            {NAV.map(({ path, label }) => {
              const active = pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  className={`relative px-4 py-2 text-[15px] font-medium transition-colors rounded-lg ${
                    active
                      ? 'text-white'
                      : 'text-white/60 hover:text-white hover:bg-white/[0.05]'
                  }`}
                  aria-current={active ? 'page' : undefined}
                >
                  {label}
                  {active && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full bg-gradient-to-r from-primary-400 to-primary-300" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA */}
          <Link
            to="/contact"
            className="hidden md:inline-flex items-center px-5 py-2 bg-gradient-to-r from-primary-500 to-primary-400 text-white text-sm font-semibold rounded-lg shadow-lg shadow-primary-500/15 hover:shadow-primary-400/25 hover:from-primary-400 hover:to-primary-300 transition-all duration-200"
          >
            상담 신청
          </Link>

          {/* 모바일 토글 */}
          <button
            className="md:hidden p-2 -mr-2 rounded-lg hover:bg-white/[0.06] transition-colors"
            onClick={() => setOpen(!open)}
            aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={open}
          >
            {open ? (
              <X className="w-5 h-5 text-white/80" />
            ) : (
              <Menu className="w-5 h-5 text-white/80" />
            )}
          </button>
        </div>
      </div>

      {/* ── 모바일 메뉴 ── */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open
            ? 'max-h-[400px] border-t border-white/[0.06]'
            : 'max-h-0'
        }`}
      >
        <div className="px-6 py-4 space-y-1 bg-slate-900/95 backdrop-blur-md">
          {NAV.map(({ path, label }) => {
            const active = pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`block px-4 py-3 rounded-lg text-[15px] font-medium transition-colors ${
                  active
                    ? 'text-white bg-white/[0.08]'
                    : 'text-white/60 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {label}
              </Link>
            );
          })}
          <div className="pt-2">
            <Link
              to="/contact"
              className="block w-full text-center px-4 py-3 bg-gradient-to-r from-primary-500 to-primary-400 text-white rounded-lg text-[15px] font-semibold shadow-lg shadow-primary-500/15 transition-all"
            >
              상담 신청
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
