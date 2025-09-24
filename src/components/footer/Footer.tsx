import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import facebook from '../../assets/001-facebook.png'
import twitter from '../../assets/003-twitter.png'
import instagram from '../../assets/004-instagram.png'

const Footer = () => {
  const { t } = useTranslation();
  return (
    <div id='Contact' className='bg-[#F7F7F7] mt-[80px]'>
      <div className='container py-[80px]'>
        <div className='grid grid-cols-4 gap-4 place-items-center max-[950px]:grid-cols-2 max-[950px]:place-items-start max-[550px]:grid-cols-1'>
          <div className='flex flex-col gap-4'>
            <p className='text-[28px] font-medium'>{t("footer.main")}</p>
            <p>{t("footer.desc")}</p>
          </div>
          <ul className='flex flex-col gap-4'>
            <p className='text-[#F6973F] text-[18px] font-medium'>{t("footer.col2.head")}</p>
            <li className='hover:underline'>
              <a href="">
                <span>{t("footer.col2.links.li1")}</span>
              </a>
            </li>
            <li className='hover:underline'>
              <a href="">
                <span>{t("footer.col2.links.li2")}</span>
              </a>
            </li>
            <li className='hover:underline'>
              <a href="">
                <span>{t("footer.col2.links.li3")}</span>
              </a>
            </li>
          </ul>
          <ul className='flex flex-col gap-4'>
            <p className='text-[#F6973F] text-[18px] font-medium'>{t("footer.col3.head")}</p>
            <li className='hover:underline'>
              <a href="">
                <span>{t("footer.col3.links.li1")}</span>
              </a>
            </li>
            <li className='hover:underline'>
              <a href="">
                <span>{t("footer.col3.links.li2")}</span>
              </a>
            </li>
            <li className='hover:underline'>
              <a href="">
                <span>{t("footer.col3.links.li3")}</span>
              </a>
            </li>
          </ul>
          <div className='flex flex-col gap-4'>
            <p className='text-[#F6973F] text-[18px] font-medium'>{t("footer.col4.head")}</p>
            <div className='flex items-center gap-2'>
              <img src={facebook} alt="facebook" />
              <p>{t("footer.col4.links.li1")}</p>
            </div>
            <div className='flex items-center gap-2'>
              <img src={twitter} alt="twitter" />
              <p>{t("footer.col4.links.li2")}</p>
            </div>
            <div className='flex items-center gap-2'>
              <img src={instagram} alt="instagram" />
              <p>{t("footer.col4.links.li3")}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default memo(Footer);