import Link from 'next/link';
import {House, Plus, Layers, ChartNoAxesColumnIncreasing, ArrowLeftRight, Settings, Search} from "lucide-react";




export default function Sidebar() {

    

    return (
        <aside className="hidden md:flex flex-col md:w-16 lg:w-60 min-h-screen bg-surface">
            <nav className="flex flex-col justify-around items-stretch h-[50vh] w-full text-text-secondary font-semibold  md:px-2 lg:px-4">
                    <Link href='/' className="flex md:justify-center lg:justify-start rounded-lg bg-primary/15 py-3 text-primary">
                        <House className='lg:mr-4 md:h-8 md:w-8 lg:h-6 lg:w-6' />
                        <p className='hidden lg:block'>Overview</p>
                    </Link>
                    <Link href='/scans/new' className="flex md:justify-center lg:justify-start rounded-lg py-3 ">
                        <Plus className='lg:mr-4 md:h-8 md:w-8 lg:h-6 lg:w-6 ' />
                        <p className='hidden lg:block'>New Scan</p>
                    </Link>
                    <Link href='/scans' className="flex md:justify-center lg:justify-start rounded-lg py-3">
                        <Layers className='lg:mr-4 md:h-8 md:w-8 lg:h-6 lg:w-6'/>
                        <p className='hidden lg:block'>Scan History</p>
                    </Link>
                    <Link href='/results' className="flex md:justify-center lg:justify-start rounded-lg py-3">
                        <ChartNoAxesColumnIncreasing className='lg:mr-4 md:h-8 md:w-8 lg:h-6 lg:w-6' />
                        <p className='hidden lg:block'>Scan Results</p>
                    </Link>
                    <Link href='/compare' className="flex md:justify-center lg:justify-start rounded-lg py-3">
                        <ArrowLeftRight className='lg:mr-4 md:h-8 md:w-8 lg:h-6 lg:w-6' />
                        <p className='hidden lg:block'>Compare Scans</p>
                    </Link>
                    <Link href='/settings' className="lg:hidden flex md:justify-center lg:justify-start rounded-lg py-3">
                        <Search className='lg:mr-4 md:h-8 md:w-8 lg:hidden' />
                    </Link>
                    <Link href='/settings' className="flex md:justify-center lg:justify-start rounded-lg py-3">
                        <Settings className='lg:mr-4 md:h-8 md:w-8 lg:h-6 lg:w-6' />
                        <p className='hidden lg:block'>Settings</p>
                    </Link>
            </nav>
        </aside>
    )
}