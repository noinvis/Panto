import { memo } from 'react';
import img from '../../assets/Rectangle 1446.png'
import { useTranslation } from 'react-i18next';

const Experiences = () => {
  const { t } = useTranslation();
  return (
    <div className='container pt-[80px] max-[620px]:pt-[40px]'>
      <div className='flex justify-between items-center max-[910px]:flex-col max-[910px]:gap-[30px]'>
        <div className='w-[45%] max-[910px]:w-full flex justify-center'>
            <img src={img} alt="" />
        </div>
        <div className='flex flex-col gap-4 w-[45%] max-[910px]:w-full'>
            <p className='text-[18px] text-[#E58411] font-medium uppercase max-[910px]:text-center'>{t("experiences.head")}</p>
            <p className='text-[42px] font-medium max-[910px]:text-center max-[450px]:text-[28px]'>{t("experiences.title")}</p>
            <p className='text-[18px] text-[#555] max-[910px]:text-center max-[450px]:text-4'>{t("experiences.desc")}</p>
            <p className='text-[#E58411] text-[18px] font-medium max-[910px]:text-center'>{t("experiences.more")} &#8594;</p>
        </div>
      </div>
    </div>
  );
};

export default memo(Experiences);