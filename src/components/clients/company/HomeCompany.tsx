import { CompanyIcons } from "@/components/clients/company/CompanyIcons";
import { AnimatePresence, motion } from "motion/react";
import { ApplyCompany } from "@/components/clients/company/ApplyCompany";
import { ContactInfoCompany } from "@/components/clients/company/ContactInfoCompany";
import { useState } from "react";
import { CompanyUI } from "@/components/clients/company/company";

interface CompanyProps {
  company: CompanyUI;
}

export const HomeCompany = ({ company }: CompanyProps) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const [index, setIndex] = useState(0);
  const safeImages = company.imageUrl?.length
    ? company.imageUrl
    : Array.from({ length: 6 }, (_, i) => `/placeholder.svg?idx=${i + 1}`);

  const openAt = (i: number) => {
    setIndex(i);
    setIsZoomed(true);
  };

  return (
    <div>
      <div className={"container mx-auto flex w-3/4"}>
        <div
          className={
            "mt-5 w-1/3 rounded-2xl border-2 border-gray-50 bg-white shadow-md"
          }
        >
          <h2 className={"fonts-bold p-4 text-2xl"}>Giới thiệu sơ lược</h2>
          <p className={"px-5 text-lg/8 italic"}>{company.summaryCompany}</p>
          <CompanyIcons
            industryCompany={company.industryCompany}
            scaleCompany={company.scaleCompany}
            yearFounded={company.yearFounded}
          />
          <div>
            <h3 className={"fonts-bold p-4 text-2xl"}>Hình ảnh công ty</h3>
            <div className={"grid grid-cols-3 gap-4 px-4"}>
              <AnimatePresence>
                {isZoomed && (
                  <motion.div
                    className="fixed inset-0 z-50 flex max-h-[80vh] w-full items-center justify-center bg-black/70"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsZoomed(false)}
                  >
                    <motion.div
                      initial={{ scale: 0.95 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0.95 }}
                    >
                      <img
                        src={safeImages[index]} // 👈 lấy ảnh từ BE đang chọn
                        alt={`${company.name} - Ảnh ${index + 1}`}
                        className="max-h-[80vh] w-full cursor-zoom-out object-contain"
                      />
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
              {safeImages.map((src, i) => (
                <button
                  key={src + i}
                  onClick={() => openAt(i)}
                  className="group relative aspect-square overflow-hidden rounded-lg"
                  aria-label={`Xem ảnh ${i + 1}`}
                >
                  <img
                    src={src}
                    alt={`${company.name} - Thumbnail ${i + 1}`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 hidden items-center justify-center bg-black/30 text-white group-hover:flex">
                    Xem ảnh
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className={"w-full"}>
          <div
            className={
              "container mx-auto mt-5 w-11/12 rounded-2xl border-2 border-gray-100 shadow-md"
            }
          >
            <ApplyCompany
              companyId={Number(company.id)}
              companyName={company.name}
            />
          </div>
        </div>
      </div>
      <div>
        <ContactInfoCompany
          address={company.location}
          companyName={company.name}
          email={company.email}
          websiteLink={company.linkWebsite}
        />
      </div>
    </div>
  );
};
