import {
  CircleChevronRight,
  PartyPopper,
  ShieldCheck,
  Siren,
} from "lucide-react";
import { ButtonCompany } from "@/components/clients/atoms/company/ButtonCompany";

export const JobCard = () => {
  const dataApply = [
    {
      name:
        "Marketing Team Leader - Yêu Cầu 2 Năm Kinh Nghiệm -Lương\n" +
        "                18-23tr( Deal Theo Năng Lực)",
      experience: 2,
      salary: "18 - 23",
      location: "Hồ Chí Minh",
      timePosted: 1,
      daysLeft: 20,
      isFeatured: true,
    },
    {
      name: "Frontend Developer",
      experience: 1,
      salary: "15 - 20",
      location: "Hà Nội",
      timePosted: 2,
      daysLeft: 15,
      isFeatured: false,
    },
    {
      name: "Backend Developer",
      experience: 3,
      salary: "20 - 30",
      location: "Đà Nẵng",
      timePosted: 3,
      daysLeft: 10,
      isFeatured: true,
    },
    {
      name: "UI/UX Designer",
      experience: 1,
      salary: "12 - 18",
      location: "Cần Thơ",
      timePosted: 4,
      daysLeft: 5,
      isFeatured: false,
    },
    {
      name: "Data Analyst",
      experience: 2,
      salary: "22 - 28",
      location: "Hải Phòng",
      timePosted: 5,
      daysLeft: 12,
      isFeatured: true,
    },
    {
      name: "Product Manager",
      experience: 4,
      salary: "25 - 35",
      location: "Nha Trang",
      timePosted: 6,
      daysLeft: 8,
      isFeatured: false,
    },
  ];

  return (
    <div className={"rounded-xl px-5 py-2"}>
      <h6 className={"italic text-gray-400"}>
        Hiện tại đang tuyển dụng <span className={"font-bold"}>4</span> vị trí
      </h6>
      <div className={""}>
        {dataApply.map((job, index) => (
          <div
            key={index}
            className={
              "m-5 flex flex-col justify-between gap-3 rounded-xl bg-[#F2FBF6] px-5 py-2 shadow-md hover:bg-gray-100"
            }
          >
            <div className={"flex items-start justify-between gap-3"}>
              <h3 className={"flex-1 align-middle text-xl font-bold"}>
                {job.name}{" "}
                <ShieldCheck className={"inline-block h-5 w-5 align-middle"} />
              </h3>

              <p
                className={
                  "shrink-0 whitespace-nowrap text-sm italic text-gray-400"
                }
              >
                Còn <span className={"font-bold"}>{job.daysLeft}</span> ngày để
                ứng tuyển
              </p>
            </div>

            <div className={"mb-2 flex items-center gap-3"}>
              {job.isFeatured ? (
                <div className="w-fit flex-row items-center rounded-2xl border-2 bg-gradient-to-br from-orange-600 via-orange-400 to-orange-300 px-4 pb-1.5 pt-1 text-sm font-semibold text-white">
                  <PartyPopper className="inline-block h-4 w-4 pb-0.5 align-middle" />
                  <span className="ml-1 align-middle text-sm">Nổi bật</span>
                </div>
              ) : (
                <div className="invisible">
                  <div className="w-fit flex-row items-center rounded-2xl border-2 px-4 pb-1.5 pt-1 text-sm font-semibold">
                    <PartyPopper className="inline-block h-4 w-4 pb-0.5 align-middle" />
                    <span className="ml-1 align-middle text-sm">Nổi bật</span>
                  </div>
                </div>
              )}
            </div>

            <div>
              <div className={"flex flex-row gap-2 text-sm text-gray-400"}>
                <div className={"w-fit rounded-xl bg-[#EDEEF0] px-3 py-2"}>
                  {job.salary} triệu
                </div>
                <div className={"w-fit rounded-xl bg-[#EDEEF0] px-3 py-2"}>
                  {job.location}
                </div>
                <div className={"w-fit rounded-xl bg-[#EDEEF0] px-3 py-2"}>
                  {job.timePosted} giờ trước
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
