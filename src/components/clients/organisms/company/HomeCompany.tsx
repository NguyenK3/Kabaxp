import { CompanyIcons } from "@/components/clients/molecules/company/CompanyIcons";
import { Image } from "@heroui/react";
import CStore_1 from "@/assets/company/cstore_1.jpg";
import { AnimatePresence, motion } from "motion/react";
import { ApplyCompany } from "@/components/clients/molecules/company/ApplyCompany";
import { ContactInfoCompany } from "@/components/clients/molecules/company/ContactInfoCompany";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface CompanyProps {
  company: {
    id: string;
    name: string;
    summaryCompany: string;
    typeCompany: string;
    sizeCompany: string;
    industryCompany: string;
    location: {
      address: string;
      city: string;
      country: string;
      coordinates: { lat: number; lng: number };
    };
    emailCompany: string;
    link: string;
  };
}

export const HomeCompany = ({ company }: CompanyProps) => {
  const [isZoomed, setIsZoomed] = useState(false);
  return (
    <div>
      <div className={"container mx-auto flex w-3/4"}>
        <Card className="mt-5 w-1/3">
          <CardHeader>
            <CardTitle>Giới thiệu sơ lược</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg/8 italic">{company.summaryCompany}</p>
            <CompanyIcons
              industryCompany={company.industryCompany}
              sizeCompany={company.sizeCompany}
              typeCompany={company.typeCompany}
            />
            <div>
              <h3 className="pt-4 text-2xl font-bold">Hình ảnh công ty</h3>
              <div className="grid grid-cols-3 gap-4 pt-2">
                <Image
                  src={CStore_1.src}
                  alt={company.name}
                  // className={"mt-2 w-full rounded-lg object-cover"}
                  classNames={{
                    wrapper:
                      "cursor-zoom-in mt-2 w-full rounded-lg object-cover",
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
          </CardContent>
        </Card>
        <div className={"w-full"}>
          <Card className="container mx-auto mt-5 w-11/12">
            <CardContent>
              <ApplyCompany />
            </CardContent>
          </Card>
        </div>
      </div>
      <div>
        <ContactInfoCompany
          address={company.location.address}
          city={company.location.city}
          companyName={company.name}
          country={company.location.country}
          emailCompany={company.emailCompany}
          websiteLink={company.link}
        />
      </div>
    </div>
  );
};
