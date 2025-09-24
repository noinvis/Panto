import axios from 'axios';
import { memo, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import star from '../../assets/Group 172.png'
import i18n from '../../app/i18n';

const Products = () => {
  const { t } = useTranslation();
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    axios("https://68ad7902a0b85b2f2cf37bcd.mockapi.io/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Error:", err));
  }, []);

  return (
    <div id="Shop" className="bg-[#F7F7F7] mt-[50px] pt-[80px] max-[620px]:mt-[40px]">
      <div className="container">
        <p className="text-[42px] font-medium text-center">{t("products")}</p>
        <div className="grid grid-cols-4 gap-4 max-[768px]:grid-cols-2 max-[480px]:grid-cols-1 mt-[30px] pb-[50px]">
          {products.slice(0, 8).map((item: any) => (
            <div
              key={item.id}
              className="bg-white shadow-md rounded-[20px] flex flex-col"
            >
              <img
                src={item.image}
                alt={item.title?.[i18n.language] || "Product"}
                className="w-full object-cover"
              />
              <div className="p-4">
                <p className="font-medium text-[20px]">
                  {item.title?.[i18n.language] || item.title?.en}
                </p>
                <p className="text-gray-600 text-sm">
                  {item.brand?.[i18n.language] || item.brand?.en}
                </p>
                <img src={star} alt="" />
                <div className="flex justify-between items-center mt-4">
                  <p className="text-[#0D1B39] text-[20px] font-medium">
                    ${item.price}
                  </p>
                  <button className="cursor-pointer bg-[#0D1B39] size-[35px] rounded-full text-white">
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default memo(Products);
