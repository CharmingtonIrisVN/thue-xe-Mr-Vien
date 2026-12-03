import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Info, PhoneCall, Send } from 'lucide-react';
import { COMPANY_SETTINGS, SERVICE_FORM_OPTIONS, TRANSLATIONS } from '../data/siteData';
import type { ConsultationRequestPreview, Lang, PageSlug } from '../types/site';

interface ConsultationFormProps {
  lang: Lang;
  defaultService?: string;
  onNavigate: (slug: PageSlug) => void;
  compact?: boolean;
  onPreviewCreated?: (preview: ConsultationRequestPreview) => void;
}

export function ConsultationForm({
  lang,
  defaultService = '',
  onNavigate,
  compact = false,
  onPreviewCreated,
}: ConsultationFormProps) {
  const t = TRANSLATIONS[lang];
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceGroup, setServiceGroup] = useState(defaultService);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preview, setPreview] = useState<ConsultationRequestPreview | null>(null);

  useEffect(() => {
    if (defaultService) {
      setServiceGroup(defaultService);
    }
  }, [defaultService]);

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    const trimmedName = fullName.trim();
    const cleanedPhone = phone.replace(/[\s.-]/g, '').trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      nextErrors.fullName =
        lang === 'vi' ? 'Vui lòng nhập họ và tên hợp lệ.' : 'Please enter your full name.';
    }

    if (!/^(\+84|0)[0-9]{8,10}$/.test(cleanedPhone) && !/^[0-9]{9,12}$/.test(cleanedPhone)) {
      nextErrors.phone =
        lang === 'vi'
          ? 'Số điện thoại chưa đúng định dạng (ví dụ: 0902579445).'
          : 'Please enter a valid phone number.';
    }

    if (trimmedEmail.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email =
        lang === 'vi' ? 'Địa chỉ Email chưa đúng định dạng.' : 'Please enter a valid email address.';
    }

    if (!serviceGroup) {
      nextErrors.serviceGroup =
        lang === 'vi' ? 'Vui lòng chọn nhóm dịch vụ cần tư vấn.' : 'Please choose a service group.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const entry: ConsultationRequestPreview = {
      id: `REQ-${Date.now().toString().slice(-6)}`,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      serviceGroup,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleString('vi-VN'),
      mode: 'demo-preview',
    };

    setPreview(entry);
    if (onPreviewCreated) {
      onPreviewCreated(entry);
    }
  };

  if (preview) {
    return (
      <div className="rounded-xl border border-[#0284C7]/30 bg-[#F0F9FF] p-6 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h4 className="text-base font-bold text-[#062443]">
              {lang === 'vi'
                ? 'Bản xem trước yêu cầu tư vấn (Chế độ Demo)'
                : 'Consultation Request Preview (Demo Mode)'}
            </h4>
            <p className="text-sm text-[#1E293B] mt-1 leading-relaxed">
              {lang === 'vi'
                ? 'Đây là bản xem trước mô phỏng trên giao diện Demo chưa kết nối máy chủ doanh nghiệp, dữ liệu chưa được gửi đi và không lưu thông tin cá nhân vào trình duyệt.'
                : 'This is a simulated preview in the frontend demo without a connected backend. No personal data was transmitted or stored in browser storage.'}
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white rounded-lg border border-slate-200 p-4 text-sm">
          <div>
            <dt className="text-xs text-slate-500">{t.fieldName}</dt>
            <dd className="font-semibold text-[#062443]">{preview.fullName}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">{t.fieldPhone}</dt>
            <dd className="font-semibold text-[#062443] tabular-nums">{preview.phone}</dd>
          </div>
          {preview.email && (
            <div>
              <dt className="text-xs text-slate-500">{t.fieldEmail}</dt>
              <dd className="font-medium text-[#1E293B]">{preview.email}</dd>
            </div>
          )}
          <div>
            <dt className="text-xs text-slate-500">{t.fieldService}</dt>
            <dd className="font-semibold text-[#0284C7]">{preview.serviceGroup}</dd>
          </div>
          {preview.notes && (
            <div className="sm:col-span-2">
              <dt className="text-xs text-slate-500">{t.fieldNotes}</dt>
              <dd className="text-[#1E293B] whitespace-pre-line">{preview.notes}</dd>
            </div>
          )}
        </dl>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={COMPANY_SETTINGS.hotlineHref}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#DC2626] hover:bg-[#991B1B] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <PhoneCall className="w-4 h-4" aria-hidden="true" />
            <span>{t.ctaCallNow}</span>
          </a>
          <a
            href={COMPANY_SETTINGS.zaloHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0284C7] hover:bg-[#062443] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t.ctaZalo}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setPreview(null);
              setFullName('');
              setPhone('');
              setEmail('');
              setNotes('');
            }}
            className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-[#1E293B] transition-colors whitespace-nowrap shrink-0"
          >
            {lang === 'vi' ? 'Nhập yêu cầu khác' : 'Reset Form'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className={compact ? 'space-y-3' : 'grid grid-cols-1 md:grid-cols-2 gap-4'}>
        <div>
          <label className="block text-sm font-semibold text-[#062443] mb-1.5">
            {t.fieldName} <span className="text-[#DC2626]">*</span>
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={t.fieldNamePh}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
          />
          {errors.fullName && <p className="mt-1 text-xs text-[#DC2626]">{errors.fullName}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#062443] mb-1.5">
            {t.fieldPhone} <span className="text-[#DC2626]">*</span>
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.fieldPhonePh}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
          />
          {errors.phone && <p className="mt-1 text-xs text-[#DC2626]">{errors.phone}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#062443] mb-1.5">
            {t.fieldEmail}
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.fieldEmailPh}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
          />
          {errors.email && <p className="mt-1 text-xs text-[#DC2626]">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#062443] mb-1.5">
            {t.fieldService} <span className="text-[#DC2626]">*</span>
          </label>
          <select
            required
            value={serviceGroup}
            onChange={(e) => setServiceGroup(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1E293B] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
          >
            <option value="">{t.fieldServicePh}</option>
            {SERVICE_FORM_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.serviceGroup && (
            <p className="mt-1 text-xs text-[#DC2626]">{errors.serviceGroup}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-[#062443] mb-1.5">
          {t.fieldNotes}
        </label>
        <textarea
          rows={compact ? 3 : 4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={t.fieldNotesPh}
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#DC2626] hover:bg-[#991B1B] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors cursor-pointer whitespace-nowrap"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        <span>{t.submitBtn}</span>
      </button>

      <div className="flex items-start gap-2 text-xs text-slate-500 leading-relaxed">
        <Info className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          {lang === 'vi'
            ? 'Thông tin chỉ phục vụ tư vấn lịch trình và báo giá trực tiếp. Xem thêm '
            : 'Information is used solely for itinerary consultation and direct quoting. Read our '}
          <button
            type="button"
            onClick={() => onNavigate('/chinh-sach-bao-mat/')}
            className="text-[#0284C7] underline hover:text-[#062443] cursor-pointer"
          >
            {lang === 'vi' ? 'Chính sách bảo mật' : 'Privacy Policy'}
          </button>
          .
        </p>
      </div>
    </form>
  );
}
