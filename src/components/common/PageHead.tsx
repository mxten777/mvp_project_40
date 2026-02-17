import React, { useEffect } from 'react';

interface PageHeadProps {
  title: string;
  description?: string;
  keywords?: string;
}

const BASE = '인플러스 — 장애인과 기업이 함께 성장하는 플랫폼';

const PageHead: React.FC<PageHeadProps> = ({ title, description, keywords }) => {
  useEffect(() => {
    const full = title ? `${title} | ${BASE}` : BASE;
    document.title = full;

    const setMeta = (name: string, content?: string) => {
      if (!content) return;
      let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.name = name;
        document.head.appendChild(el);
      }
      el.content = content;
    };

    const setOg = (prop: string, content?: string) => {
      if (!content) return;
      let el = document.querySelector(`meta[property="${prop}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('property', prop);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    setMeta('description', description);
    setMeta('keywords', keywords);
    setOg('og:title', full);
    setOg('og:description', description);
  }, [title, description, keywords]);

  return null;
};

export default PageHead;
