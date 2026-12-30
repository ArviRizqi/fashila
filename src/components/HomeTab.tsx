import Link from "next/link";
import React from "react";
import { productType } from "@/constants/data";

interface HomeTabProps {
  selectedTab: string;
  onSelectedTab: (tab: string) => void;
}

const HomeTab = ({ selectedTab, onSelectedTab }: HomeTabProps) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-5">
      <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
        {productType?.map((item) => (
          <button
            onClick={() => onSelectedTab(item?.title)}
            key={item?.title}
            className={`
            border border-light-green/30 px-4 py-1.5 md:px-5 md:py-2
            hover:bg-light-green hover:text-white hoverEffect rounded-full
             ${selectedTab === item?.title ? "bg-light-green text-white" : "bg-light-green/20"}`}
          >
            {item?.title}
          </button>
        ))}
      </div>
      <Link
        href={"/shop"}
        className=" border border-light-green/30 px-4 py-1.5 md:px-5 md:py-2 hover:bg-light-green hover:text-white hoverEffect rounded-full"
      >
        See all
      </Link>
    </div>
  );
};

export default HomeTab;
