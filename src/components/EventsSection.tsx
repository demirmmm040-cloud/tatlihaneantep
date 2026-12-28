import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowDownRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Edit3,
  MessageCircle,
  Phone,
  Users,
} from 'lucide-react';
import { BRAND_CONTACT, ORGANIZATION_TYPES } from '../data/tatlihaneData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface InquiryFormState {
  fullName: string;
  phone: string;
  eventType: string;
  guestCount: string;
  date: string;
  time: string;
  notes: string;
}

const INITIAL_FORM: InquiryFormState = {
  fullName: '',
  phone: '',
  eventType: ORGANIZATION_TYPES[0].title,
  guestCount: '',
  date: '',
  time: '',
  notes: '',
};

const formatDisplayDate = (isoDate: string): string => {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}.${parts[1]}.${parts[0]}`;
};

export const EventsSection: React.FC = () => {
  const [form, setForm] = useState<InquiryFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormState, string>>>({});
  const [isReviewing, setIsReviewing] = useState(false);
  const [copied, setCopied] = useState(false);

  const formContainerRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const todayIso = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }, []);

  const whatsappMessage = useMemo(() => {
    return [
      "Merhaba, Tatlıhane'de bir organizasyon gerçekleştirmek istiyorum.",
      '',
      `Ad Soyad: ${form.fullName.trim()}`,
      `Telefon: ${form.phone.trim()}`,
      `Organizasyon Türü: ${form.eventType}`,
      `Kişi Sayısı: ${form.guestCount.trim()}`,
      `Tarih: ${formatDisplayDate(form.date)}`,
      `Saat: ${form.time}`,
      `Özel İstekler: ${form.notes.trim() || 'Belirtilmedi'}`,
      '',
      'Detaylı bilgi almak istiyorum.',
    ].join('\n');
  }, [form]);

  const whatsappHref = useMemo(() => {
    const digitsOnly = BRAND_CONTACT.whatsappNumber.replace(/\D/g, '');
    return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(whatsappMessage)}`;
  }, [whatsappMessage]);

  const scrollToForm = (preselectedType?: string) => {
    if (preselectedType) {
      setForm((prev) => ({ ...prev, eventType: preselectedType }));
      setErrors((prev) => ({ ...prev, eventType: undefined }));
      setIsReviewing(false);
    }
    formContainerRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 550);
  };

  const handleFieldChange = (
    field: keyof InquiryFormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const nextErrors: Partial<Record<keyof InquiryFormState, string>> = {};

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Lütfen adınızı ve soyadınızı girin.';
    }
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Lütfen geçerli bir telefon numarası girin.';
    }
    if (!form.eventType) {
      nextErrors.eventType = 'Lütfen bir organizasyon türü seçin.';
    }
    const count = Number(form.guestCount);
    if (!form.guestCount.trim() || Number.isNaN(count) || count < 2) {
      nextErrors.guestCount = 'Lütfen en az 2 kişi olacak şekilde sayı girin.';
    }
    if (!form.date) {
      nextErrors.date = 'Lütfen tercih ettiğiniz tarihi seçin.';
    }
    if (!form.time) {
      nextErrors.time = 'Lütfen tercih ettiğiniz saati seçin.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setCopied(false);
    setIsReviewing(true);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="organizasyonlar"
      className="bg-[#EFE6D6]/80 border-y border-[#38251D]/10 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[680px]">
            <p className="text-[0.85rem] font-semibold tracking-[0.06em] text-[#9B7B45]">
              Özel Günler ve Grup Organizasyonları
            </p>
            <h2 className="mt-2.5 font-serif text-[clamp(2rem,3.5vw,3.1rem)] font-medium leading-[1.14] text-[#063B20]">
              Güzel Anlar Tatlı Birlikteliklerle Başlar
            </h2>
            <p className="mt-4 max-w-[580px] text-[1.02rem] leading-[1.72] text-[#38251D]/88">
              Sevdiklerinizle paylaşacağınız özel anlara Tatlıhane lezzetleri
              eşlik etsin. Özel günleriniz ve grup buluşmalarınız için bize
              ulaşın.
            </p>
          </div>

          <p className="text-[0.8rem] leading-[1.55] text-[#38251D]/65 md:max-w-[290px] md:text-right">
            Görseller temsili konsept fotoğraflarıdır. Uygunluk ve hizmet
            detayları işletme görüşmemizle netleşir.
          </p>
        </Reveal>

        {/* 6 Organization Type Visual Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {ORGANIZATION_TYPES.map((org, index) => (
            <Reveal key={org.id} delayMs={index * 60} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-[#38251D]/12 bg-[#FBF8F2] transition-all duration-300 hover:-translate-y-1 hover:border-[#C7A56B]/70 hover:shadow-[0_18px_36px_-22px_rgba(56,37,29,0.28)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#231610]">
                  <SafeImage
                    src={org.image}
                    alt={org.imageAlt}
                    fallbackTitle={org.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-[1.35rem] font-medium leading-[1.22] text-[#063B20]">
                    {org.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[0.93rem] leading-[1.64] text-[#38251D]/82">
                    {org.description}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#38251D]/10">
                    <button
                      type="button"
                      onClick={() => scrollToForm(org.title)}
                      className="inline-flex min-h-[42px] items-center gap-2 text-[0.9rem] font-semibold text-[#063B20] transition-colors hover:text-[#9B7B45] cursor-pointer focus:outline-none focus-visible:underline"
                    >
                      <span>Talep Oluştur</span>
                      <ArrowDownRight
                        className="h-4 w-4 text-[#9B7B45] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Interactive Organization Inquiry Form */}
        <div
          id="organizasyon-formu"
          ref={formContainerRef}
          className="mt-16 scroll-mt-24 overflow-hidden rounded-[6px] border border-[#38251D]/14 bg-[#FBF8F2] shadow-[0_22px_48px_-32px_rgba(4,41,22,0.28)] lg:grid lg:grid-cols-12"
        >
          {/* Left Editorial Summary Panel */}
          <div className="flex flex-col justify-between bg-[#063B20] p-7 text-[#F6F0E5] sm:p-10 lg:col-span-5">
            <div>
              <p className="text-[0.82rem] font-semibold tracking-[0.06em] text-[#C7A56B]">
                Ön Talep &amp; İletişim
              </p>
              <h3 className="mt-2.5 font-serif text-[1.95rem] font-medium leading-[1.18] text-[#F6F0E5]">
                Organizasyon Talebi Oluşturun
              </h3>
              <p className="mt-4 text-[0.96rem] leading-[1.72] text-[#F6F0E5]/82">
                Bilgilerinizi paylaştıktan sonra WhatsApp mesajınız otomatik
                olarak hazırlanır. Göndermeden önce tüm bilgileri kontrol
                edebilirsiniz.
              </p>

              <dl className="mt-8 divide-y divide-[#F6F0E5]/12 border-y border-[#F6F0E5]/12 text-[0.9rem]">
                <div className="flex items-start gap-3 py-3.5">
                  <Calendar
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A56B]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#F6F0E5]">
                      Uygunluk Kontrolü
                    </dt>
                    <dd className="mt-0.5 text-[#F6F0E5]/75">
                      Talebiniz kesin rezervasyon değildir; işletme onayımızla
                      kesinleşir.
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3 py-3.5">
                  <Users
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A56B]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#F6F0E5]">
                      Kişiye Özel Planlama
                    </dt>
                    <dd className="mt-0.5 text-[#F6F0E5]/75">
                      Kişi sayısı ve masa düzeni olanakları görüşme sırasında
                      birlikte netleştirilir.
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3 py-3.5">
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A56B]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#F6F0E5]">
                      Hızlı WhatsApp İletişimi
                    </dt>
                    <dd className="mt-0.5 text-[#F6F0E5]/75">
                      Hazırlanan mesaj doğrudan WhatsApp üzerinden ekibimize
                      ulaşır.
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 border-t border-[#F6F0E5]/15 pt-5 text-[0.88rem] text-[#F6F0E5]/82">
              <p className="text-[#D9BD8B]">Doğrudan bilgi almak isterseniz:</p>
              <a
                href={BRAND_CONTACT.phoneHref}
                className="mt-1.5 inline-flex items-center gap-2 font-semibold tabular-nums text-[#F6F0E5] transition-colors hover:text-[#D9BD8B]"
              >
                <Phone className="h-4 w-4 text-[#C7A56B]" aria-hidden="true" />
                <span>{BRAND_CONTACT.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Form / Pre-Send Review Panel */}
          <div className="p-7 sm:p-10 lg:col-span-7">
            {!isReviewing ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Ad Soyad */}
                  <div>
                    <label
                      htmlFor="org-full-name"
                      className="block text-[0.85rem] font-semibold text-[#231610]"
                    >
                      Ad Soyad <span className="text-[#9B7B45]">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="org-full-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) =>
                        handleFieldChange('fullName', e.target.value)
                      }
                      placeholder="Örn. Ayşe Yılmaz"
                      className={`mt-1.5 min-h-[48px] w-full rounded-sm border bg-[#F6F0E5]/60 px-4 py-2.5 text-[0.95rem] text-[#231610] placeholder:text-[#38251D]/40 transition-colors focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#063B20]/25 ${
                        errors.fullName
                          ? 'border-red-700'
                          : 'border-[#38251D]/20 focus:border-[#063B20]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-[0.8rem] text-red-800">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Telefon */}
                  <div>
                    <label
                      htmlFor="org-phone"
                      className="block text-[0.85rem] font-semibold text-[#231610]"
                    >
                      Telefon Numarası <span className="text-[#9B7B45]">*</span>
                    </label>
                    <input
                      id="org-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) =>
                        handleFieldChange('phone', e.target.value)
                      }
                      placeholder="05XX XXX XX XX"
                      className={`mt-1.5 min-h-[48px] w-full rounded-sm border bg-[#F6F0E5]/60 px-4 py-2.5 text-[0.95rem] text-[#231610] tabular-nums placeholder:text-[#38251D]/40 transition-colors focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#063B20]/25 ${
                        errors.phone
                          ? 'border-red-700'
                          : 'border-[#38251D]/20 focus:border-[#063B20]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-[0.8rem] text-red-800">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Organizasyon Türü */}
                  <div>
                    <label
                      htmlFor="org-type"
                      className="block text-[0.85rem] font-semibold text-[#231610]"
                    >
                      Organizasyon Türü <span className="text-[#9B7B45]">*</span>
                    </label>
                    <select
                      id="org-type"
                      required
                      value={form.eventType}
                      onChange={(e) =>
                        handleFieldChange('eventType', e.target.value)
                      }
                      className={`mt-1.5 min-h-[48px] w-full rounded-sm border bg-[#F6F0E5]/60 px-4 py-2.5 text-[0.95rem] text-[#231610] transition-colors focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#063B20]/25 ${
                        errors.eventType
                          ? 'border-red-700'
                          : 'border-[#38251D]/20 focus:border-[#063B20]'
                      }`}
                    >
                      {ORGANIZATION_TYPES.map((org) => (
                        <option key={org.id} value={org.title}>
                          {org.title}
                        </option>
                      ))}
                    </select>
                    {errors.eventType && (
                      <p className="mt-1.5 text-[0.8rem] text-red-800">
                        {errors.eventType}
                      </p>
                    )}
                  </div>

                  {/* Katılımcı Sayısı */}
                  <div>
                    <label
                      htmlFor="org-guests"
                      className="block text-[0.85rem] font-semibold text-[#231610]"
                    >
                      Katılımcı Sayısı <span className="text-[#9B7B45]">*</span>
                    </label>
                    <input
                      id="org-guests"
                      type="number"
                      min={2}
                      max={100}
                      required
                      value={form.guestCount}
                      onChange={(e) =>
                        handleFieldChange('guestCount', e.target.value)
                      }
                      placeholder="Örn. 8"
                      className={`mt-1.5 min-h-[48px] w-full rounded-sm border bg-[#F6F0E5]/60 px-4 py-2.5 text-[0.95rem] text-[#231610] tabular-nums placeholder:text-[#38251D]/40 transition-colors focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#063B20]/25 ${
                        errors.guestCount
                          ? 'border-red-700'
                          : 'border-[#38251D]/20 focus:border-[#063B20]'
                      }`}
                    />
                    {errors.guestCount && (
                      <p className="mt-1.5 text-[0.8rem] text-red-800">
                        {errors.guestCount}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Organizasyon Tarihi */}
                  <div>
                    <label
                      htmlFor="org-date"
                      className="flex items-center gap-1.5 text-[0.85rem] font-semibold text-[#231610]"
                    >
                      <Calendar
                        className="h-3.5 w-3.5 text-[#9B7B45]"
                        aria-hidden="true"
                      />
                      <span>
                        Organizasyon Tarihi{' '}
                        <span className="text-[#9B7B45]">*</span>
                      </span>
                    </label>
                    <input
                      id="org-date"
                      type="date"
                      min={todayIso}
                      required
                      value={form.date}
                      onChange={(e) =>
                        handleFieldChange('date', e.target.value)
                      }
                      className={`mt-1.5 min-h-[48px] w-full rounded-sm border bg-[#F6F0E5]/60 px-4 py-2.5 text-[0.95rem] text-[#231610] tabular-nums transition-colors focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#063B20]/25 ${
                        errors.date
                          ? 'border-red-700'
                          : 'border-[#38251D]/20 focus:border-[#063B20]'
                      }`}
                    />
                    {errors.date && (
                      <p className="mt-1.5 text-[0.8rem] text-red-800">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  {/* Tercih Edilen Saat */}
                  <div>
                    <label
                      htmlFor="org-time"
                      className="flex items-center gap-1.5 text-[0.85rem] font-semibold text-[#231610]"
                    >
                      <Clock
                        className="h-3.5 w-3.5 text-[#9B7B45]"
                        aria-hidden="true"
                      />
                      <span>
                        Tercih Edilen Saat{' '}
                        <span className="text-[#9B7B45]">*</span>
                      </span>
                    </label>
                    <input
                      id="org-time"
                      type="time"
                      required
                      value={form.time}
                      onChange={(e) =>
                        handleFieldChange('time', e.target.value)
                      }
                      className={`mt-1.5 min-h-[48px] w-full rounded-sm border bg-[#F6F0E5]/60 px-4 py-2.5 text-[0.95rem] text-[#231610] tabular-nums transition-colors focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#063B20]/25 ${
                        errors.time
                          ? 'border-red-700'
                          : 'border-[#38251D]/20 focus:border-[#063B20]'
                      }`}
                    />
                    {errors.time && (
                      <p className="mt-1.5 text-[0.8rem] text-red-800">
                        {errors.time}
                      </p>
                    )}
                  </div>
                </div>

                {/* Özel İstekler / Açıklama */}
                <div>
                  <label
                    htmlFor="org-notes"
                    className="block text-[0.85rem] font-semibold text-[#231610]"
                  >
                    Özel İstekler / Açıklama{' '}
                    <span className="font-normal text-[#38251D]/55">
                      (İsteğe bağlı)
                    </span>
                  </label>
                  <textarea
                    id="org-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => handleFieldChange('notes', e.target.value)}
                    placeholder="Varsa masa tercihiniz, tatlı notunuz veya sormak istediklerinizi yazabilirsiniz..."
                    className="mt-1.5 w-full resize-y rounded-sm border border-[#38251D]/20 bg-[#F6F0E5]/60 px-4 py-3 text-[0.95rem] text-[#231610] placeholder:text-[#38251D]/40 transition-colors focus:border-[#063B20] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#063B20]/25"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#063B20] px-7 py-3.5 text-[0.96rem] font-semibold text-[#F6F0E5] transition-colors duration-200 hover:bg-[#0C502D] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A56B]"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-[#C7A56B]"
                      aria-hidden="true"
                    />
                    <span>Organizasyon Talebimi Gönder</span>
                  </button>
                  <p className="mt-3 text-center text-[0.8rem] text-[#38251D]/65">
                    Bu talep kesin rezervasyon değildir; uygunluk ve onay
                    bilgisi işletmemiz tarafından paylaşılır.
                  </p>
                </div>
              </form>
            ) : (
              /* Pre-Send Verification & WhatsApp Handoff View */
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-[#063B20]">
                    <CheckCircle2
                      className="h-6 w-6 shrink-0 text-[#063B20]"
                      aria-hidden="true"
                    />
                    <h4 className="font-serif text-[1.6rem] font-medium leading-tight">
                      Talebiniz Gönderime Hazır
                    </h4>
                  </div>

                  <p className="mt-2.5 text-[0.95rem] leading-[1.65] text-[#38251D]/85">
                    Aşağıdaki bilgilerinizi kontrol ettikten sonra WhatsApp
                    üzerinden mesajınızı doğrudan iletebilirsiniz.
                  </p>

                  <pre className="mt-5 whitespace-pre-wrap rounded-[4px] border border-[#38251D]/15 bg-[#F6F0E5] p-5 font-sans text-[0.9rem] leading-[1.65] text-[#231610]">
                    {whatsappMessage}
                  </pre>

                  <p className="mt-4 rounded-[4px] border border-[#C7A56B]/50 bg-[#EFE6D6]/70 px-4 py-3 text-[0.84rem] leading-[1.55] text-[#38251D]">
                    <strong>Önemli Bilgi:</strong> Bu işlem kesin rezervasyon
                    oluşturmaz. Talebiniz, işletmemizin uygunluk kontrolü ve
                    onayından sonra kesinleşir.
                  </p>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] flex-1 items-center justify-center gap-2.5 rounded-sm bg-[#063B20] px-6 py-3 text-[0.94rem] font-semibold text-[#F6F0E5] transition-colors hover:bg-[#0C502D] whitespace-nowrap"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-[#C7A56B]"
                      aria-hidden="true"
                    />
                    <span>WhatsApp’ta Mesajı Aç</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm border border-[#38251D]/25 bg-[#FBF8F2] px-5 py-3 text-[0.9rem] font-medium text-[#231610] transition-colors hover:border-[#063B20] hover:text-[#063B20] cursor-pointer whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-4 w-4 text-[#063B20]"
                          aria-hidden="true"
                        />
                        <span>Kopyalandı</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Mesajı Kopyala</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsReviewing(false)}
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm border border-transparent px-4 py-3 text-[0.9rem] font-medium text-[#38251D]/80 transition-colors hover:text-[#063B20] cursor-pointer whitespace-nowrap"
                  >
                    <Edit3 className="h-4 w-4" aria-hidden="true" />
                    <span>Bilgileri Düzenle</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Closing Statement */}
        <Reveal className="mt-16 border-t border-[#38251D]/12 pt-14 text-center sm:mt-20">
          <p className="mx-auto max-w-[700px] font-serif text-[clamp(1.6rem,2.9vw,2.35rem)] font-medium italic leading-[1.28] text-[#063B20]">
            “Sizin için güzel bir masa, sevdiklerinizle unutulmaz anlar...”
          </p>
          <button
            type="button"
            onClick={() => scrollToForm()}
            className="mt-8 inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm bg-[#C7A56B] px-8 py-3.5 text-[0.95rem] font-semibold text-[#042916] transition-colors duration-200 hover:bg-[#D9BD8B] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#063B20] whitespace-nowrap"
          >
            <span>Hemen Organizasyon Talebi Oluştur</span>
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </Reveal>
      </div>
    </section>
  );
};
