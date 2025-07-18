'use client'

import Calendar from '@/components/availability/calendar'
import React from 'react'
import { DashBoardHeader } from "@/components/rockstar/dashboard-header";

const Page = () => {
    return (
        <div className='space-y-6'>
            <DashBoardHeader tabs={false} />
            <Calendar/>
        </div>
    )
}

export default Page