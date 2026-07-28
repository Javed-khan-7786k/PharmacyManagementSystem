/**
 * InfoBox — Colored stat card showing a metric.
 *
 * Why: Each dashboard stat box (Teacher, Member, Books, Issue) shares
 *      identical layout — only the color, number, label, and icon differ.
 *
 * Props:
 *  - value  : the numeric value displayed prominently
 *  - label  : text below the number (e.g. "Teacher")
 *  - icon   : Font Awesome icon class (e.g. "fa-user")
 *  - bgColor: Tailwind bg-color class (e.g. "bg-orangebox")
 */

import { Icon } from "./Icon";
import { useLanguage } from "../../context/LanguageContext";

interface InfoBoxProps {
  value: number;
  label: string;
  icon: string;
  bgColor: string;
}

export function InfoBox({ value, label, icon, bgColor }: InfoBoxProps) {
  const { t } = useLanguage();
  return (
    <div
      className={`z-10 flex min-w-[200px] flex-1 items-center justify-between rounded-[3px] ${bgColor} p-[20px] text-white shadow-[0_1px_1px_rgba(0,0,0,.1)]`}
    >
      <div>
        <div className="text-[38px] font-bold leading-none">{value}</div>
        <div className="mt-[4px] text-[15px]">{t(label)}</div>
      </div>
      <Icon name={icon} className="text-[50px] opacity-50" />
    </div>
  );
}
