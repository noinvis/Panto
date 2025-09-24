import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from '../../app/i18n';
import { CircleUserRound } from 'lucide-react';

const Header = () => {
  const { t } = useTranslation();

  return (
    <nav className="sticky top-0 left-0 z-50 bg-white h-[90px] shadow-md">
      <div className="container flex justify-between items-center h-full">
        <div className="cursor-pointer">
          <a href="#">
            <p className="text-[28px] font-medium">Panto</p>
          </a>
        </div>

        <ul className="flex items-center gap-[65px] max-[830px]:hidden">
          <li className="text-[18px] font-medium hover:underline">
            <a href="#Furniture">{t("header.links.furniture")}</a>
          </li>
          <li className="text-[18px] font-medium hover:underline">
            <a href="#Shop">{t("header.links.shop")}</a>
          </li>
          <li className="text-[18px] font-medium hover:underline">
            <a href="#About Us">{t("header.links.aboutus")}</a>
          </li>
          <li className="text-[18px] font-medium hover:underline">
            <a href="#Contact">{t("header.links.contact")}</a>
          </li>
        </ul>

        <div className="flex gap-4 cursor-pointer font-medium">
          <select
            value={i18n.language}
            className="outline-0 border-0"
            onChange={(e) => i18n.changeLanguage(e.target.value)}
          >
            <option className='font-medium' value="en">English</option>
            <option className='font-medium' value="uz">O'zbek</option>
            <option className='font-medium' value="ru">Русский</option>
          </select>
          <CircleUserRound className='size-[30px]'/>
        </div>
      </div>
    </nav>
  );
};

export default memo(Header);
