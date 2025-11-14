import { useEffect, useMemo, useState } from "react";
import { SectionHeading } from "@/components/clients/company/SectionHeading";
import { Building2, Mail, MapPin, Phone } from "lucide-react";

interface ContactInfoSectionProps {
  companyName: string;
  email?: string;
  phone?: string;
  address?: string[] | null; // 🟢 dùng address (string)
  websiteLink?: string;
}

export const ContactInfoCompany = ({
  companyName,
  email,
  phone,
  address,
  websiteLink,
}: ContactInfoSectionProps) => {
  // chọn địa chỉ đang xem trên map (mặc định: địa chỉ đầu tiên)
  const [activeIdx, setActiveIdx] = useState(0);
  // Tạo iframe URL từ address (không cần API key)
  const mapSrc = useMemo(() => {
    const addr = address?.[activeIdx] || "";
    return addr
      ? `https://www.google.com/maps?q=${encodeURIComponent(addr)}&z=15&output=embed`
      : "";
  }, [address, activeIdx]);

  useEffect(() => {
    if (!address?.length) {
      setActiveIdx(0);
      return;
    }
    if (activeIdx > address.length - 1) setActiveIdx(0);
  }, [address, activeIdx]);

  return (
    <div className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Thông tin liên hệ"
          subtitle="Chúng tôi luôn sẵn lòng hỗ trợ bạn"
          className="animate-fade-in-up"
        />

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Cột trái: Thông tin */}
          <div className="animate-fade-in-up space-y-6 delay-200">
            <h3 className="text-2xl font-bold text-gray-900">{companyName}</h3>
            <div className="space-y-4 text-gray-700">
              {!!email && (
                <div className="flex items-center space-x-4">
                  <Mail className="h-6 w-6 flex-shrink-0 text-red-600" />
                  <span className="break-words text-lg">{email}</span>
                </div>
              )}

              {!!phone && (
                <div className="flex items-center space-x-4">
                  <Phone className="h-6 w-6 flex-shrink-0 text-red-600" />
                  <span className="break-words text-lg">{phone}</span>
                </div>
              )}

              {/* Địa chỉ: hiển thị mỗi địa chỉ trên 1 dòng */}
              <div className="flex items-start space-x-4">
                <MapPin className="mt-1 h-6 w-6 flex-shrink-0 text-red-600" />
                <div className="space-y-1 text-lg">
                  {(address ?? []).map((line, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveIdx(i)}
                      className={`block break-words rounded-md px-2 py-1 text-left transition ${i === activeIdx ? "bg-red-50 ring-1 ring-red-200" : "hover:bg-gray-50"}`}
                      title={line}
                    >
                      <span className="mr-2 font-medium">Cơ sở {i + 1}:</span>
                      <span className="whitespace-pre-line">{line}</span>
                    </button>
                  ))}
                </div>
              </div>

              {!!websiteLink && (
                <div className="flex items-center space-x-4">
                  <Building2 className="h-6 w-6 flex-shrink-0 text-red-600" />
                  <span className="text-lg">
                    Website:{" "}
                    <a
                      href={websiteLink}
                      className="break-words text-blue-600 hover:underline"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {websiteLink}
                    </a>
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Cột phải: Bản đồ */}
          <div className="animate-fade-in-up flex h-80 items-center justify-center overflow-hidden rounded-lg bg-gray-200 shadow-lg delay-300">
            {mapSrc ? (
              <iframe
                src={mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${companyName} Location`}
              />
            ) : (
              <div className="text-sm text-gray-500">
                Không có địa chỉ để hiển thị bản đồ
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
