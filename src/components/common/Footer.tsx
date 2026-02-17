import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { companyInfo } from '../../data/company';

const LINKS = [
  { label: '회사소개', path: '/about' },
  { label: '서비스', path: '/services' },
  { label: '고객센터', path: '/support' },
  { label: '연락처', path: '/contact' },
];

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-primary-950 text-gray-400 overflow-hidden">
      {/* Decorative gradient orb */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-primary-800/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8 pt-16 pb-10">
        {/* Gradient top border */}
        <div className="absolute top-0 left-6 right-6 lg:left-8 lg:right-8 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* 브랜드 */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-400 to-primary-300 flex items-center justify-center shadow-lg shadow-primary-500/10">
                <span className="text-primary-950 text-xs font-bold leading-none">
                  In+
                </span>
              </div>
              <span className="text-[15px] font-bold text-white tracking-tight">
                인플러스
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-primary-300/60">
              장애인과 기업이 함께 성장하는
              <br />
              채용·정착·성장 통합 플랫폼
            </p>
          </div>

          {/* 바로가기 */}
          <div>
            <h3 className="text-sm font-semibold text-primary-200 mb-4">
              바로가기
            </h3>
            <ul className="space-y-2.5">
              {LINKS.map((l) => (
                <li key={l.path}>
                  <Link
                    to={l.path}
                    className="text-sm text-primary-300/70 hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 연락처 */}
          <div>
            <h3 className="text-sm font-semibold text-primary-200 mb-4">
              연락처
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`tel:${companyInfo.phone}`}
                  className="text-primary-300/70 hover:text-white transition-colors"
                >
                  {companyInfo.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="text-primary-300/70 hover:text-white transition-colors"
                >
                  {companyInfo.email}
                </a>
              </li>
              <li className="text-primary-300/50">{companyInfo.address}</li>
              <li className="text-primary-300/50">평일 09:00 – 18:00</li>
            </ul>
          </div>
        </div>

        {/* 하단 */}
        <div className="border-t border-primary-800/50 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-primary-300/40">
          <div className="space-y-1">
            <p>
              {companyInfo.name} | 대표자 {companyInfo.ceo} |
              사업자등록번호 {companyInfo.registration}
            </p>
            <p>직업소개사업 신고번호: {companyInfo.license}</p>
          </div>
          <div className="flex items-center gap-3">
            <span>© {year} InPlus Corp.</span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="p-2 rounded-lg bg-primary-800/50 hover:bg-primary-700/50 text-primary-300 transition-colors"
              aria-label="맨 위로"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
