import React from 'react'
import MainLayout from '../layouts/MainLayout'

function Technicians() {
    return (
        <MainLayout>
            <div>
                <h1 className="text-3xl font-bold text-slate-800">
                    Technicians
                </h1>
                <p className="mt-2 text-slate-500">
                    Manage your repair technicians here.
                </p>
            </div>
        </MainLayout>
    )
}

export default Technicians
