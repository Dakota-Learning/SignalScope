import type { ReactNode } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "./Header";

 interface DashboardLayoutProps {
  children: ReactNode;
}


export default function DashboardLayout({children}: DashboardLayoutProps) {
  
   
    return (
        <div className="w-full min-h-screen bg-background flex flex-col">
           
            <Header />
            <div className="flex-1 flex flex-col md:flex-row min-h-[calc(100vh-4rem)]">
                 
                <Sidebar />
                <main className="flex-1 min-w-0">
                    {children}
                </main>
            </div>
        </div>

    )
}