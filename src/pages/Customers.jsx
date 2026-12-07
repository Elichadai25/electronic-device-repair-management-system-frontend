import { Plus, Users } from 'lucide-react'
import MainLayout from "../layouts/MainLayout"

function Customers() {
    return (
        <MainLayout>
            <div>
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">
                            Customers
                        </h1>
                        <p className="mt-2 text-slate-500">
                            Manage your customers here.
                        </p>
                    </div>
                    <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                        <Plus size={20} />
                        Add Customer
                    </button>
                </div>

                <div className="bg-white mt-8 rounded-xl shadow-sm border border-slate-200 p-6">
                    <h2 className="text-xl font-bold text-slate-800 mb-6">
                        Customer List
                    </h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b text-slate-500 text-sm">
                                    <th className="py-3">Customer Code </th>
                                    <th className="py-3">First Name </th>
                                    <th className="py-3">Last Name </th>
                                    <th className="py-3">Phone Number</th>
                                    <th className="py-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td colSpan="5" className="text-center py-10 text-slate-400">
                                        <Users size={35} className="mx-auto mb-2" />
                                        No customers found.
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </MainLayout>

    )
}

export default Customers
