import TextDisplay from "@/components/clients/atoms/search/TextDisplay";
import { Image } from "@heroui/react";
import Link from "next/link";

interface AppDownloadLinksProps {
  qrCodeSrc: string;
  appStoreSrc: string;
  googlePlaySrc: string;
}

const AppDownloadLinks = ({
  qrCodeSrc,
  appStoreSrc,
  googlePlaySrc,
}: AppDownloadLinksProps) => {
  return (
    <div className="mb-6">
      <TextDisplay
        as="h3"
        className="mb-4 text-xl font-semibold"
      >
        Download the App Now
      </TextDisplay>
      <div className="flex flex-col items-center gap-4 md:flex-row md:justify-start">
        <Image
          src={qrCodeSrc || "/placeholder.svg"}
          // alt="QR Code"
          width={120}
          height={120}
          className="h-32 w-32 rounded-lg border-2 border-amber-50 bg-white p-2"
        />
        <div className="flex flex-col gap-3">
          <Link
            href="#"
            prefetch={false}
          >
            <Image
              src={appStoreSrc || "/placeholder.svg"}
              alt="Download on the App Store"
              width={150}
              height={50}
              className="h-12 w-auto"
            />
          </Link>
          <Link
            href="#"
            prefetch={false}
          >
            <Image
              src={googlePlaySrc || "/placeholder.svg"}
              alt="Get it on Google Play"
              width={150}
              height={50}
              className="h-12 w-auto"
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AppDownloadLinks;
