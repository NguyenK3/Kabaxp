import { Image, Tab, Tabs } from "@heroui/react";
import { ButtonCompany } from "@/components/clients/atoms/company/ButtonCompany";
import { Calendar, Plus } from "lucide-react";
import CStore from "@/assets/company/logo-company.png";
import CStore_1 from "@/assets/company/cstore_1.jpg";
import { CompanyIcons } from "@/components/clients/molecules/company/CompanyIcons";
import { ApplyCompany } from "@/components/clients/molecules/company/ApplyCompany";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ContactInfoCompany } from "@/components/clients/molecules/company/ContactInfoCompany";
import { HomeCompany } from "@/components/clients/organisms/company/HomeCompany";
import { AboutCompany } from "@/components/clients/molecules/company/AboutCompany";

interface HomeCompanyProps {
  nameCompany: string;
}

export const CompanyId = ({ nameCompany }: HomeCompanyProps) => {
  const nameTabs = ["Trang chủ", "Giới thiệu", "Tin tuyển dụng"];
  const company = {
    id: "1",
    name: "C-Store Việt Nam",
    yearFounded: 2020,
    summaryCompany:
      "C-Store là đơn vị phân phối và nhập khẩu mỹ phẩm uy tín hàng đầu tại Hàn Quốc. Đã và đang có mặt tại nhiều quốc gia trên thế giới. Với slogan “Trendy & Elegant” mang ý nghĩa làm đẹp chính là một cuộc hành trình không ngừng thay đổi theo thời gian. C-Store sẽ đồng hành cùng bạn trên mỗi chặng hành trình nuôi dưỡng sắc đẹp, để mỗi một thay đổi đều sẽ trở lên thật hoàn hảo.\n" +
      "Sứ mệnh: C-Store cung cấp và nhập khẩu các sản phẩm mỹ phẩm chính hãng Hàn Quốc 100%. Mang đến niềm vui và nâng tầm giá trị cuộc sống cho khách hàng cũng như toàn thể nhân viên làm việc tại C-Store.",
    scaleCompany: "50 - 100",
    industryCompany: "Thương mại điện tử",
    location: {
      address:
        "Tầng 3, Tòa nhà The Gold 6B Phạm Văn Đồng, Phường 2, Quận Gò Vấp",
      city: "Hồ Chí Minh",
      country: "Việt Nam",
      coordinates: { lat: 10.83307939228499, lng: 106.6899781147186 },
    },
    email: "hr@c-store.vn",
    phone: "0904878527",
    linkWebsite: "https://c-store.vn",
  };

  const [selected, setSelected] = useState(nameTabs[0]);

  return (
    <div>
      <div className={"bg-company h-64 w-full"}></div>
      <div
        className={
          "container mx-auto flex w-[75%] flex-row items-center justify-between"
        }
      >
        <div className={"flex flex-row items-center gap-3"}>
          <div>
            <Image
              src={CStore.src}
              // alt={nameCompany}
              className={"h-35 w-35 rounded-full border-2 border-gray-50"}
            />
          </div>
          <div className={"py-5 text-4xl font-bold uppercase"}>
            <h2>{nameCompany}</h2>
          </div>
        </div>
        <div>
          <ButtonCompany
            nameButton={"Theo dõi công ty"}
            iconPrevious={Plus}
          />
        </div>
      </div>
      <Tabs
        defaultSelectedKey={nameTabs[0]}
        aria-label={"Options"}
        variant={"underlined"}
        fullWidth={true}
        onSelectionChange={() => setSelected(selected)}
        classNames={{
          cursor: "bg-red-500 h-0.5", // màu và chiều cao underline
          tabList: "py-3 shadow-sm w-[75%] mx-auto", // đường kẻ phía dưới list tab
          tab: "text-pink-500 max-w-fit w-max hover:text-red-300 text-xl font-semibold",
          tabContent: "group-data-[selected=true]:text-red-500",
        }}
      >
        {nameTabs.map((tab) => (
          <Tab
            key={tab}
            title={tab}
          >
            <div className={"bg-white"}>
              {tab === nameTabs[0] && <HomeCompany company={company} />}
              {tab === nameTabs[1] && <AboutCompany />}
            </div>
          </Tab>
        ))}
      </Tabs>
    </div>
  );
};
