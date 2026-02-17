import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Check } from 'lucide-react';
import PageHead from '../components/common/PageHead';
import Section from '../components/common/Section';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { companyInfo } from '../data/company';
import { submitContact } from '../lib/firebase';
import type { ContactFormData } from '../types';

const INIT: ContactFormData = {
  name: '',
  phone: '',
  email: '',
  company: '',
  type: 'company',
  message: '',
  privacyAgreed: false,
};

const CONTACT_INFO = [
  { icon: MapPin, label: '주소', value: '', color: { bg: 'bg-primary-100', text: 'text-primary-600' } },
  { icon: Phone, label: '전화', value: '', href: '', color: { bg: 'bg-accent-100', text: 'text-accent-600' } },
  { icon: Mail, label: '이메일', value: '', href: '', color: { bg: 'bg-success-100', text: 'text-success-600' } },
  { icon: Clock, label: '운영시간', value: '평일 09:00 – 18:00', color: { bg: 'bg-purple-100', text: 'text-purple-600' } },
] as const;

const Contact: React.FC = () => {
  const [form, setForm] = useState<ContactFormData>(INIT);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; msg: string } | null>(null);

  // Fill dynamic values
  const contacts = CONTACT_INFO.map((c, i) => {
    if (i === 0) return { ...c, value: companyInfo.address };
    if (i === 1) return { ...c, value: companyInfo.phone, href: `tel:${companyInfo.phone}` };
    if (i === 2) return { ...c, value: companyInfo.email, href: `mailto:${companyInfo.email}` };
    return c;
  });

  const set = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;
    setForm((p) => ({
      ...p,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.privacyAgreed) {
      setResult({ ok: false, msg: '개인정보 수집·이용에 동의해 주세요.' });
      return;
    }
    setBusy(true);
    setResult(null);
    try {
      const { privacyAgreed: _, ...data } = form;
      await submitContact(data);
      setResult({
        ok: true,
        msg: '상담 신청이 접수되었습니다. 영업일 24시간 이내에 연락드리겠습니다.',
      });
      setForm(INIT);
    } catch {
      setResult({
        ok: false,
        msg: '접수 중 오류가 발생했습니다. 전화 또는 이메일로 직접 문의해 주세요.',
      });
    } finally {
      setBusy(false);
    }
  };

  const input =
    'w-full px-4 py-3.5 border border-gray-200 rounded-xl bg-white text-gray-900 text-sm placeholder-gray-400 focus:ring-2 focus:ring-primary-400 focus:border-primary-400 outline-none transition-all';

  return (
    <>
      <PageHead
        title="연락처"
        description="인플러스에 상담을 신청하세요. 전화 02-3452-4030, 이메일 inplus378@in-plus.kr."
      />

      {/* 헤더 */}
      <section className="relative pt-40 lg:pt-48 pb-20 overflow-hidden bg-gradient-to-b from-primary-950 via-primary-950/95 to-primary-900/90">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-accent-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-primary-300/70 mb-4">
            <span className="w-6 h-px bg-primary-400/50" />
            CONTACT
          </span>
          <h1 className="text-display-xs md:text-display-sm font-bold text-white tracking-tight">
            연락처
          </h1>
          <p className="mt-4 text-lg text-primary-200/70">
            인플러스와 함께 새로운 시작을 준비하세요
          </p>
        </div>
      </section>

      {/* 연락 정보 */}
      <Section>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {contacts.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.label} className="text-center group">
                <div className={`w-14 h-14 rounded-2xl ${c.color.bg} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-6 h-6 ${c.color.text}`} />
                </div>
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">{c.label}</p>
                {'href' in c && c.href ? (
                  <a
                    href={c.href as string}
                    className="text-sm font-semibold text-gray-900 hover:text-primary-600 transition-colors"
                  >
                    {c.value}
                  </a>
                ) : (
                  <p className="text-sm font-semibold text-gray-900">
                    {c.value}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </Section>

      {/* 폼 + 지도 */}
      <Section background="light">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* 폼 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight mb-2">
              상담 신청
            </h2>
            <p className="text-sm text-gray-500 mb-8">
              아래 양식을 작성해 주시면 전문 매니저가 연락드립니다.
            </p>
            <Card padding="lg">
              <form onSubmit={submit} className="space-y-5">
                <div>
                  <label htmlFor="type" className="block text-sm font-semibold text-gray-700 mb-1.5">
                    문의 유형
                  </label>
                  <select
                    id="type"
                    name="type"
                    value={form.type}
                    onChange={set}
                    className={input}
                  >
                    <option value="company">기업 고객</option>
                    <option value="individual">구직자(장애인)</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1.5">
                      이름 <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      value={form.name}
                      onChange={set}
                      placeholder="홍길동"
                      className={input}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1.5">
                      연락처 <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={set}
                      placeholder="010-1234-5678"
                      className={input}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1.5">
                      이메일
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={set}
                      placeholder="email@example.com"
                      className={input}
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-1.5">
                      {form.type === 'company' ? '회사명' : '소속 (선택)'}
                    </label>
                    <input
                      id="company"
                      name="company"
                      value={form.company}
                      onChange={set}
                      placeholder={form.type === 'company' ? '(주)인플러스' : '소속기관명'}
                      className={input}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1.5">
                    문의 내용 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={set}
                    placeholder="문의하실 내용을 적어주세요"
                    className={input}
                  />
                </div>

                {/* 개인정보 동의 */}
                <div className="flex items-start gap-3 p-4 bg-primary-50/50 rounded-xl border border-primary-100">
                  <input
                    id="privacyAgreed"
                    name="privacyAgreed"
                    type="checkbox"
                    checked={form.privacyAgreed}
                    onChange={set}
                    className="mt-1 w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <label
                    htmlFor="privacyAgreed"
                    className="text-sm text-gray-500 leading-relaxed cursor-pointer"
                  >
                    <span className="font-semibold text-gray-900">
                      [필수] 개인정보 수집·이용 동의
                    </span>
                    <br />
                    수집 항목: 이름, 연락처, 이메일 / 목적: 상담 처리 및 회신 / 보유: 상담 완료 후 1년
                  </label>
                </div>

                {result && (
                  <div
                    className={`flex items-start gap-2 p-4 rounded-xl text-sm font-medium ${
                      result.ok
                        ? 'bg-success-50 text-success-600 border border-success-100'
                        : 'bg-red-50 text-red-600 border border-red-100'
                    }`}
                  >
                    {result.ok && <Check className="w-4 h-4 mt-0.5 flex-shrink-0" />}
                    <span>{result.msg}</span>
                  </div>
                )}

                <Button type="submit" fullWidth size="lg" disabled={busy}>
                  {busy ? (
                    '접수 중...'
                  ) : (
                    <>
                      상담 신청하기
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </div>

          {/* 지도 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight mb-2">
              오시는 길
            </h2>
            <p className="text-sm text-gray-500 mb-8">
              2호선 역삼역 3번 출구 도보 5분
            </p>
            <Card padding="none" className="overflow-hidden h-[540px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3165.3!2d127.036!3d37.497!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDI5JzQ5LjIiTiAxMjfCsDAyJzA5LjYiRQ!5e0!3m2!1sko!2skr!4v1700000000000!5m2!1sko!2skr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="인플러스 오시는 길"
              />
            </Card>
            <p className="mt-4 text-sm text-gray-500">
              <span className="font-semibold text-gray-900">
                {companyInfo.address}
              </span>
            </p>
          </div>
        </div>
      </Section>
    </>
  );
};

export default Contact;
