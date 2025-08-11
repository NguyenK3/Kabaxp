import { CompanyIcons } from "@/components/clients/molecules/company/CompanyIcons";
import { Image } from "@heroui/react";
import CStore_1 from "@/assets/company/cstore_1.jpg";
import { AnimatePresence, motion } from "motion/react";
import { ApplyCompany } from "@/components/clients/molecules/company/ApplyCompany";
import { ContactInfoCompany } from "@/components/clients/molecules/company/ContactInfoCompany";
import { useState } from "react";

interface CompanyProps {
  company: {
    id: string;
    name: string;
    yearFounded: number;
    summaryCompany: string;
    scaleCompany: string;
    industryCompany: string;
    location: {
      address: string;
      city: string;
      country: string;
      coordinates: { lat: number; lng: number };
    };
    email: string;
    phone: string;
    linkWebsite: string;
  };
}

export const HomeCompany = ({ company }: CompanyProps) => {
  const [isZoomed, setIsZoomed] = useState(false);
  return (
    <div>
      <div className={"container mx-auto flex w-3/4"}>
        <div
          className={
            "mt-5 w-1/3 rounded-2xl border-2 border-gray-50 bg-white shadow-md"
          }
        >
          <h2 className={"p-4 text-2xl font-bold"}>Giới thiệu sơ lược</h2>
          <p className={"px-5 text-lg/8 italic"}>{company.summaryCompany}</p>
          <CompanyIcons
            industryCompany={company.industryCompany}
            scaleCompany={company.scaleCompany}
            yearFounded={company.yearFounded}
          />
          <div>
            <h3 className={"p-4 text-2xl font-bold"}>Hình ảnh công ty</h3>
            <div className={"grid grid-cols-3 gap-4 px-4"}>
              <Image
                src={CStore_1.src}
                alt={company.name}
                // className={"mt-2 w-full rounded-lg object-cover"}
                classNames={{
                  wrapper: "cursor-zoom-in mt-2 w-full rounded-lg object-cover",
                }}
                onClick={() => setIsZoomed(true)}
              />
              <AnimatePresence>
                {isZoomed && (
                  <motion.div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsZoomed(false)}
                  >
                    <motion.div
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0.8 }}
                    >
                      <Image
                        src={CStore_1.src}
                        alt={company.name}
                        width={800}
                        height={600}
                        removeWrapper
                        classNames={{ img: "cursor-zoom-out" }}
                      />
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
              <Image
                src={CStore_1.src}
                alt={company.name}
                className={"mt-2 w-full rounded-lg object-cover"}
              />
              <Image
                src={CStore_1.src}
                alt={company.name}
                className={"mt-2 w-full rounded-lg object-cover"}
              />
              <Image
                src={CStore_1.src}
                alt={company.name}
                className={"mt-2 w-full rounded-lg object-cover"}
              />
              <Image
                src={CStore_1.src}
                alt={company.name}
                className={"mt-2 w-full rounded-lg object-cover"}
              />
              <Image
                src={CStore_1.src}
                alt={company.name}
                className={"mt-2 w-full rounded-lg object-cover"}
              />
              <Image
                src={CStore_1.src}
                alt={company.name}
                className={"mt-2 w-full rounded-lg object-cover"}
              />
              <Image
                src={CStore_1.src}
                alt={company.name}
                className={"mt-2 w-full rounded-lg object-cover"}
              />
              <Image
                src={CStore_1.src}
                alt={company.name}
                className={"mt-2 w-full rounded-lg object-cover"}
              />
            </div>
          </div>
        </div>
        <div className={"w-full"}>
          <div
            className={
              "container mx-auto mt-5 w-11/12 rounded-2xl border-2 border-gray-100 shadow-md"
            }
          >
            <ApplyCompany />
          </div>
        </div>
      </div>
      <div>
        <ContactInfoCompany
          address={company.location.address}
          city={company.location.city}
          companyName={company.name}
          country={company.location.country}
          email={company.email}
          phone={company.phone}
          websiteLink={company.linkWebsite}
        />
      </div>
    </div>
  );
};
