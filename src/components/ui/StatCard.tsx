
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
    title: string,
    value: number | string,
    icon: LucideIcon,
    iconClassName: string
}



export default function StatCard({title, value, iconClassName, icon: IconComponent}: StatCardProps) {


  return (
    <div className="bg-surface w-full p-6 border border-border rounded-2xl flex flex-col items-start">
        <div className="flex items-center">
            <IconComponent className={`${iconClassName} mr-5`} />
            <div>
                <p className="text-text-primary text-3xl font-bold">
                    {value}
                </p>
                <h2 className="text-sm text-text-secondary font-semibold">{title}</h2>
            </div>
        </div>
    </div>
)
}