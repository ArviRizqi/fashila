import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import React from 'react'

type FooterTopData = {
  title: string;
  subtitle: string;
  icon: React.ElementType;
};

const FooterTopDatas: FooterTopData[] = [
  {
    title: "Visit Us",
    subtitle: "Yogyakarta, Indonesia",
    icon: MapPin
  },
  {
    title: "Call Us",
    subtitle: "+26 123 4567 890",
    icon: Phone
  },
  {
    title: "Working Hours",
    subtitle: "09:00 AM - 6:00 PM",
    icon: Clock
  },
  {
    title: "Email Us",
    subtitle: "artz@gmail.com",
    icon: Mail
  },
    
];

const FooterTop = () => {
  return (
    <div className='grid grid-cols-2 lg:grid-cols-4 items-center justify-between'>
        {FooterTopDatas.map((data, index) => (
            <div key={index} className='flex items-center gap-4 border-b-[0.5px] border-gray-800/20 p-5'>
                <data.icon className='h-7 w-7 hover:text-dark-blue-color hoverEffect' />
                <div>
                    <h3 className='text-lg font-semibold hover:text-dark-blue-color hoverEffect'>{data.title}</h3>
                    <p className='text-[15px] text-gray-500 hover:text-dark-blue-color hoverEffect'>{data.subtitle}</p>
                </div>
            </div>
        ))}
      
    </div>
  )
}

export default FooterTop
