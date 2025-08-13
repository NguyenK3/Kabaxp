import { SectionHeading } from "@/components/clients/atoms/company/SectionHeading";
import { Building2, Mail, MapPin } from "lucide-react";

interface ContactInfoSectionProps {
  companyName: string;
  emailCompany: string;
  address: string;
  city: string;
  country: string;
  websiteLink: string;
}

export const ContactInfoCompany = ({
  companyName,
  emailCompany,
  address,
  city,
  country,
  websiteLink,
}: ContactInfoSectionProps) => {
  return (
    <div className="bg-background py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Thông tin liên hệ"
          subtitle="Chúng tôi luôn sẵn lòng hỗ trợ bạn"
          className="animate-fade-in-up"
        />
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="animate-fade-in-up space-y-6 delay-200">
            <h3 className="text-foreground text-2xl font-bold">
              {companyName}
            </h3>
            <div className="text-muted-foreground space-y-4">
              <div className="flex items-center space-x-4">
                <Mail className="text-primary h-6 w-6 flex-shrink-0" />
                <span className="text-lg">{emailCompany}</span>
              </div>
              <div className="flex items-start space-x-4">
                <MapPin className="text-primary mt-1 h-6 w-6 flex-shrink-0" />
                <span className="text-lg">
                  {address}, {city}, {country}
                </span>
              </div>
              <div className="flex items-center space-x-4">
                <Building2 className="text-primary h-6 w-6 flex-shrink-0" />
                <span className="text-lg">
                  Website:{" "}
                  <a
                    href={websiteLink}
                    className="text-primary hover:underline"
                  >
                    {websiteLink}
                  </a>
                </span>
              </div>
            </div>
          </div>
          <div className="bg-muted animate-fade-in-up flex h-80 items-center justify-center overflow-hidden rounded-lg shadow-lg delay-300">
            {/* Placeholder for Google Maps or similar embed */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.703071959099!2d106.6899781147186!3d10.83307939228499!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317529292a8d4dd1%3A0xf15f5aad773118ce!2sC-Store!5e0!3m2!1sen!2s!4v1678888888888!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="C-Store Location"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};
