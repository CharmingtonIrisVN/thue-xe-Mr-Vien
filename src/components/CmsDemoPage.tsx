import { useState } from 'react';
import {
  Building2,
  FileText,
  Inbox,
  Layout,
  Plus,
  Search,
  ShieldAlert,
} from 'lucide-react';
import {
  ARTICLES,
  BANNERS,
  COMPANY_SETTINGS,
  PRICING_ROWS,
  SEO_TAGS,
  SERVICES,
  TOURS,
  VEHICLES,
} from '../data/siteData';
import type { PageSlug, SeoTagItem } from '../types/site';

interface CmsDemoPageProps {
  onNavigate: (slug: PageSlug) => void;
}

export function CmsDemoPage({ onNavigate }: CmsDemoPageProps) {
  const [activeTab, setActiveTab] = useState<
    'company' | 'ui' | 'content' | 'inquiries' | 'seo'
  >('company');
  const [tags, setTags] = useState<SeoTagItem[]>(SEO_TAGS);
  const [newTagName, setNewTagName] = useState('');
  const [newTagKeyword, setNewTagKeyword] = useState('');

  const simulatedInquiries = [
    {
      id: 'DEMO-01',
      fullName: 'Khách hàng mẫu 01 (Dữ liệu mô phỏng)',
      phone: '090x xxx xxx',
      email: 'mau01@example.invalid',
      serviceGroup: 'Xe điện cổ điển',
      notes: 'Tham khảo lịch trình dạo biển buổi chiều cho gia đình',
      receivedAt: 'Dữ liệu mô phỏng CMS',
    },
    {
      id: 'DEMO-02',
      fullName: 'Khách hàng mẫu 02 (Dữ liệu mô phỏng)',
      phone: '091x xxx xxx',
      email: '',
      serviceGroup: 'Xe du lịch 16 chỗ',
      notes: 'Đưa đón đoàn công tác tuyến sân bay Tân Sơn Nhất – Vũng Tàu',
      receivedAt: 'Dữ liệu mô phỏng CMS',
    },
  ];

  const handleAddDemoTag = () => {
    if (!newTagName.trim() || !newTagKeyword.trim()) return;
    const slug = newTagName
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    setTags((prev) => [
      {
        slug: slug || `tag-${prev.length + 1}`,
        nameVi: newTagName.trim(),
        groupVi: 'Dịch vụ',
        primaryKeyword: newTagKeyword.trim(),
        secondaryKeywords: [],
        targetRoute: '/dich-vu/',
        seoTitle: `${newTagName.trim()} | Xe Điện Du Lịch Vũng Tàu`,
        metaDescription: `Thông tin dịch vụ ${newTagName.trim()} tại Vũng Tàu.`,
        indexStatus: 'index',
      },
      ...prev,
    ]);
    setNewTagName('');
    setNewTagKeyword('');
  };

  return (
    <div className="bg-[#F0F9FF] min-h-[75vh] py-10">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 space-y-6">
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3 text-sm text-amber-950">
          <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-bold">Giao diện mô phỏng CMS Quản trị nội dung website</p>
            <p className="text-xs text-amber-900 mt-0.5">
              Đây là giao diện cấu trúc quản trị cơ bản (không phải phần mềm điều phối đội xe hay
              chứa dữ liệu khách hàng thực). Chỉ được xem là hệ thống vận hành thực tế khi kết nối
              Backend, xác thực và phân quyền người dùng.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#062443]">
              CMS Quản Trị Nội Dung Website (Demo)
            </h1>
            <p className="text-xs text-slate-600 mt-1">
              5 phân hệ quản trị: Thông tin doanh nghiệp · Giao diện · Nội dung · Yêu cầu tư vấn · SEO
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="px-4 py-2 rounded-lg bg-[#062443] text-white text-xs font-semibold cursor-pointer"
          >
            Xem Website Khách Hàng
          </button>
        </div>

        {/* CMS Navigation Tabs */}
        <div className="flex flex-wrap gap-2 bg-white p-2 rounded-xl border border-slate-200">
          {(
            [
              { id: 'company', label: '21.1 Thông tin doanh nghiệp', icon: Building2 },
              { id: 'ui', label: '21.2 Giao diện & Banner', icon: Layout },
              { id: 'content', label: '21.3 Nội dung & Đội xe', icon: FileText },
              { id: 'inquiries', label: '21.4 Yêu cầu tư vấn (5 trường)', icon: Inbox },
              { id: 'seo', label: '21.5 Quản lý SEO & Tags', icon: Search },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  activeTab === t.id
                    ? 'bg-[#0284C7] text-white'
                    : 'text-[#062443] hover:bg-[#F0F9FF]'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Panel Content */}
        <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
          {activeTab === 'company' && (
            <div className="space-y-4">
              <h2 className="font-display text-lg font-bold text-[#062443]">
                Cấu hình thông tin thương hiệu chung
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs text-slate-500">Tên thương hiệu</p>
                  <p className="font-bold text-[#062443] mt-1">{COMPANY_SETTINGS.brandNameVi}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs text-slate-500">Tên tiếng Anh</p>
                  <p className="font-bold text-[#062443] mt-1">{COMPANY_SETTINGS.brandNameEn}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs text-slate-500">Hotline &amp; Zalo</p>
                  <p className="font-bold text-[#DC2626] mt-1 tabular-nums">
                    {COMPANY_SETTINGS.hotlineDisplay}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs text-slate-500">Địa chỉ &amp; MST</p>
                  <p className="text-[#1E293B] mt-1">{COMPANY_SETTINGS.address}</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'ui' && (
            <div className="space-y-4">
              <h2 className="font-display text-lg font-bold text-[#062443]">
                Quản lý Banner Slideshow &amp; Popup
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500">
                      <th className="py-2.5 px-3">ID</th>
                      <th className="py-2.5 px-3">Tiêu đề Banner</th>
                      <th className="py-2.5 px-3">Tệp ảnh dự kiến</th>
                      <th className="py-2.5 px-3">Nhóm dịch vụ liên kết</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {BANNERS.map((b) => (
                      <tr key={b.id}>
                        <td className="py-2.5 px-3 font-mono text-xs">{b.id}</td>
                        <td className="py-2.5 px-3 font-semibold text-[#062443]">{b.titleVi}</td>
                        <td className="py-2.5 px-3 text-xs text-slate-600">{b.expectedRealFile}</td>
                        <td className="py-2.5 px-3 text-xs text-[#0284C7]">{b.primaryServiceGroup}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'content' && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Dòng xe giới thiệu', count: VEHICLES.length },
                { label: 'Nhóm dịch vụ', count: SERVICES.length },
                { label: 'Lịch trình tham khảo', count: TOURS.length },
                { label: 'Dòng bảng giá', count: PRICING_ROWS.length },
                { label: 'Bài viết Cẩm nang', count: ARTICLES.length },
                { label: 'Tags SEO', count: tags.length },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl bg-[#F0F9FF] border border-sky-200 p-4"
                >
                  <p className="text-2xl font-extrabold text-[#062443] tabular-nums">{stat.count}</p>
                  <p className="text-xs text-slate-600 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'inquiries' && (
            <div className="space-y-4">
              <h2 className="font-display text-lg font-bold text-[#062443]">
                Danh sách tiếp nhận tư vấn (Dữ liệu mô phỏng – Chuẩn 5 trường)
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse min-w-[700px]">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500">
                      <th className="py-2.5 px-3">Mã</th>
                      <th className="py-2.5 px-3">Họ và tên</th>
                      <th className="py-2.5 px-3">Số điện thoại</th>
                      <th className="py-2.5 px-3">Email</th>
                      <th className="py-2.5 px-3">Nhóm dịch vụ</th>
                      <th className="py-2.5 px-3">Ghi chú thêm</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {simulatedInquiries.map((row) => (
                      <tr key={row.id}>
                        <td className="py-3 px-3 text-xs font-mono">{row.id}</td>
                        <td className="py-3 px-3 font-semibold">{row.fullName}</td>
                        <td className="py-3 px-3 tabular-nums">{row.phone}</td>
                        <td className="py-3 px-3 text-xs text-slate-500">{row.email || '—'}</td>
                        <td className="py-3 px-3 text-xs font-semibold text-[#0284C7]">
                          {row.serviceGroup}
                        </td>
                        <td className="py-3 px-3 text-xs text-slate-600">{row.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'seo' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-end gap-3 bg-[#F0F9FF] p-4 rounded-xl border border-sky-200">
                <div className="flex-1 min-w-[180px]">
                  <label className="block text-xs font-semibold text-[#062443] mb-1">
                    Tên Tag SEO mới
                  </label>
                  <input
                    type="text"
                    value={newTagName}
                    onChange={(e) => setNewTagName(e.target.value)}
                    placeholder="Ví dụ: Thuê xe điện Bãi Sau"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div className="flex-1 min-w-[180px]">
                  <label className="block text-xs font-semibold text-[#062443] mb-1">
                    Từ khóa chính
                  </label>
                  <input
                    type="text"
                    value={newTagKeyword}
                    onChange={(e) => setNewTagKeyword(e.target.value)}
                    placeholder="Ví dụ: thue xe dien bai sau"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAddDemoTag}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#0284C7] hover:bg-[#062443] text-white text-xs font-bold cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Thêm Tag (Demo)</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse min-w-[700px]">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500">
                      <th className="py-2.5 px-3">Tên Tag</th>
                      <th className="py-2.5 px-3">Nhóm</th>
                      <th className="py-2.5 px-3">Từ khóa chính</th>
                      <th className="py-2.5 px-3">Trang đích SEO</th>
                      <th className="py-2.5 px-3">Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {tags.map((tg) => (
                      <tr key={tg.slug}>
                        <td className="py-2.5 px-3 font-semibold text-[#062443]">{tg.nameVi}</td>
                        <td className="py-2.5 px-3 text-xs text-slate-600">{tg.groupVi}</td>
                        <td className="py-2.5 px-3 text-xs">{tg.primaryKeyword}</td>
                        <td className="py-2.5 px-3 text-xs text-[#0284C7] font-mono">
                          {tg.targetRoute}
                        </td>
                        <td className="py-2.5 px-3 text-xs font-semibold text-[#059669]">
                          {tg.indexStatus}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
