import { memo } from 'react';
import { useTranslation } from 'react-i18next';

const Choose = () => {
  const { t } = useTranslation();
  return (
    <div id='Furniture' className='container pt-[80px] max-[620px]:pt-[40px]'>
      <div className='grid grid-cols-4 gap-4 place-items-center max-[1010px]:place-items-start max-[1010px]:grid-cols-2 max-[620px]:grid-cols-1'>
        <div>
            <p className='text-[45px] font-medium max-[620px]:text-[30px]'>{t("choose.main")}</p>
        </div>
        <div className='flex flex-col gap-4'>
            <p className='text-[24px] font-medium'>{t("choose.col1.head")}</p>
            <p className='text-[#555]'>{t("choose.col1.desc")}</p>
            <p className='text-[#E58411] text-[18px] font-medium'>{t("choose.more")} &#8594;</p>
        </div>
        <div className='flex flex-col gap-4'>
            <p className='text-[24px] font-medium'>{t("choose.col2.head")}</p>
            <p className='text-[#555]'>{t("choose.col2.desc")}</p>
            <p className='text-[#E58411] text-[18px] font-medium'>{t("choose.more")} &#8594;</p>
        </div>
        <div className='flex flex-col gap-4'>
            <p className='text-[24px] font-medium'>{t("choose.col3.head")}</p>
            <p className='text-[#555]'>{t("choose.col3.desc")}</p>
            <p className='text-[#E58411] text-[18px] font-medium'>{t("choose.more")} &#8594;</p>
        </div>
      </div>
    </div>
  );
};

export default memo(Choose);