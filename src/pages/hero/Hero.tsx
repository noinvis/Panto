import { Search } from "lucide-react";
import { memo } from "react";
import { useTranslation } from "react-i18next";

const Hero = () => {
  const { t } = useTranslation();
  return (
    <div className="header">
      <div className="flex flex-col pt-[60px] container">
        <p className="text-center text-[65px] text-white pb-[14px] max-[700px]:text-[35px] max-[460px]:text-[26px]">
          {t("hero.title")}
        </p>
        <p className="text-center text-[24px] w-[620px] mx-auto text-[#999] pb-[45px] max-[510px]:pb-[24px] max-[650px]:w-full max-[510px]:text-[18px] max-[460px]:text-4">
          {t("hero.desc")}
        </p>
        <div className="w-[345px] max-[400px]:w-full bg-white flex items-center gap-2 py-[8px] px-2 rounded-[42px] mx-auto">
          <input
            id="search"
            className="indent-4 w-full outline-0"
            type="text"
            placeholder={t("hero.input")}
          />
          <label
            htmlFor="search"
            className="p-[11px] max-[400px]:p-[5px] bg-[#E58411] text-white rounded-full cursor-pointer"
          >
            <Search className="max-[400px]:size-[18px]" />
          </label>
        </div>
      </div>
    </div>
  );
};

export default memo(Hero);
