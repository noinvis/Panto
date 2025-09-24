import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import img1 from '../../assets/img (1).png'
import img2 from '../../assets/img (2).png'
import img3 from '../../assets/img (3).png'
import eclipse from '../../assets/Ellipse 1131.png'
import eclipse2 from '../../assets/Ellipse 1131 (1).png'
import eclipse3 from '../../assets/Ellipse 1131 (2).png'
import stars from '../../assets/stars.png'

const Testimonials = () => {
    const { t } = useTranslation();
  return (
    <div id='About Us' className='container pt-[80px] max-[620px]:pt-[40px]'>
      <p className='text-[18px] text-[#E58411] font-medium uppercase text-center'>{t("testimonials.head")}</p>
      <p className='text-[42px] font-medium text-center max-[450px]:text-[28px]'>{t("testimonials.title")}</p>
      <div className='grid grid-cols-3 gap-[40px] mt-[50px] max-[1230px]:grid-cols-2 place-items-center max-[850px]:grid-cols-1'>
        <div className='relative'>
            <img src={img1} alt={t("testimonials.users.upin.name")} />
            <div className='absolute bottom-0 m-4 bg-white w-[335px] max-[400px]:w-auto rounded-[18px] z-10 p-4'>
                <div className='flex justify-center flex-col items-center'>
                    <img src={eclipse} alt={t("testimonials.users.upin.name")} />
                    <p className='text-[18px] font-medium'>{t("testimonials.users.upin.name")}</p>
                    <p className='text-[#555]'>{t("testimonials.users.upin.role")}</p>
                    <p className='text-center text-[#555] my-4'>{t("testimonials.users.upin.about")}</p>
                    <img src={stars} alt="stars" />
                </div>
            </div>
        </div>
        <div className='relative'>
            <img src={img2} alt={t("testimonials.users.upin.name")} />
            <div className='absolute bottom-0 m-4 bg-white w-[335px] max-[400px]:w-auto rounded-[18px] z-10 p-4'>
                <div className='flex justify-center flex-col items-center'>
                    <img src={eclipse2} alt={t("testimonials.users.sukijan.name")} />
                    <p className='text-[18px] font-medium'>{t("testimonials.users.sukijan.name")}</p>
                    <p className='text-[#555]'>{t("testimonials.users.sukijan.role")}</p>
                    <p className='text-center text-[#555] my-4'>{t("testimonials.users.sukijan.about")}</p>
                    <img src={stars} alt="stars" />
                </div>
            </div>
        </div>
        <div className='relative'>
            <img src={img3} alt={t("testimonials.users.upin.name")} />
            <div className='absolute bottom-0 m-4 bg-white w-[335px] max-[400px]:w-auto rounded-[18px] z-10 p-4'>
                <div className='flex justify-center flex-col items-center'>
                    <img src={eclipse3} alt={t("testimonials.users.ina.name")} />
                    <p className='text-[18px] font-medium'>{t("testimonials.users.ina.name")}</p>
                    <p className='text-[#555]'>{t("testimonials.users.ina.role")}</p>
                    <p className='text-center text-[#555] my-4'>{t("testimonials.users.ina.about")}</p>
                    <img src={stars} alt="stars" />
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default memo(Testimonials);