
import {
    LayoutDashboard, Users, Smartphone, Wrench, ClipboardList,
    Settings
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const menuItems = [
    { name: 'Home', icon: LayoutDashboard },
    { name: 'Customers', icon: Users },
    { name: 'Device Types', icon: Smartphone },
     { name: 'Workbenches', icon: Wrench},
    { name: 'Technicians', icon: Wrench },
    { name: 'Repair Orders', icon: ClipboardList },
    { name: 'Settings', icon: Settings }
]

function Sidebar() {
    return (
        <aside className="w-64 min-h-screen bg-slate-900 text-white p-5">

            <h2 className="text-xl font-bold mb-8">
                Repair Management
            </h2>
            <nav className="space-y-2">
                {menuItems.map((item) => {
                    const Icon = item.icon
                    return (

                        <NavLink
                            key={item.name}
                         to={`/${item.name.toLowerCase().replace(' ', '-')}`}
                            className={({ isActive }) =>
                                `flex items-center gap-3 p-3 rounded-lg ${isActive ? 'bg-slate-700' : 'hover:bg-slate-700'
                                }`
                            }
                        >
                            <Icon size={20} />
                            <span>{item.name}</span>
                        </NavLink>

                    )
                })}
            </nav>
        </aside>
    )
}

export default Sidebar
