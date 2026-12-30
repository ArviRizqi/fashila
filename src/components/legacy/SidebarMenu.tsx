import React, {FC} from 'react'
import Logo from '@/components/legacy/Logo';
import { X } from 'lucide-react';
import { headerData } from '@/constants/data';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useOutsideClick } from '@/hooks/useOutsideClick';
import SocialMedia from '@/components/legacy/SocialMedia';
interface SidebarMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const SidebarMenu:FC<SidebarMenuProps>= ({isOpen, onClose}) => {
    const pathname = usePathname()
    const sidebarRef = useOutsideClick<HTMLDivElement>(onClose);
  return (
    <div className={`fixed inset-y-0 h-screen left-0 z-50 w-full bg-black/50 shasdow-xl ${isOpen? 'translate-x-0' : '-translate-x-full'} hoverEffect`}>
        <div ref={sidebarRef} className="min-w-72 max-w-96 h-screen bg-dark-blue-color p-10 border-r border-r-dark-green flex flex-col gap-5">
            <div className=" flex item-centers justify-between gap-5">
                <Logo className='text-white' spanDesign="group-hover:text-white"/>
                <button onClick={onClose}>
                    <X className='text-white/80'/>
                </button>
            </div>
            <div className="flex flex-col space-y-4 mt-3 capitalize font-semibold text-white/70">
                {headerData?.map((item) => (
                    <Link key={item?.title} href={item?.href} className={`text-lg hover:text-white hoverEffect relative group ${pathname === item?.href && "text-white"}`}>
                        {item?.title}
                    </Link>
                ))}
            </div>
            <SocialMedia className='mt-5'/>
        </div>
    </div>
  )
}

export default SidebarMenu