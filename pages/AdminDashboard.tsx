import React, { useState, useMemo } from 'react';
import { Icon } from '../components/common/Icon';
import { Booking, Venue, AdminPage, User } from '../types';
import VenueFormModal from '../components/admin/MandapFormModal';
import { useAppContext } from '../hooks/useAppContext';

declare global {
  interface Window {
    jspdf: any;
  }
}

const StatCard: React.FC<{ title: string; value: string; iconName: string; }> = ({ title, value, iconName }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center space-x-4 transition-all hover:shadow-lg hover:scale-105">
        <div className="bg-orange-100 p-4 rounded-full">
            <Icon name={iconName} className="w-8 h-8 text-orange-600" />
        </div>
        <div>
            <p className="text-sm text-gray-500 font-medium">{title}</p>
            <p className="text-3xl font-bold text-gray-800">{value}</p>
        </div>
    </div>
);

const DashboardContent: React.FC = () => {
    const { bookings, venues, approveBooking } = useAppContext();
    const totalRevenue = bookings
        .filter(b => b.status !== 'cancelled')
        .reduce((sum, booking) => sum + booking.venue.pricePerDay, 0);
        
    const pendingBookings = useMemo(() => bookings.filter(b => b.status === 'pending').slice(0, 5), [bookings]);

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Dashboard Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard title="Total Confirmed Bookings" value={bookings.filter(b => b.status === 'confirmed').length.toString()} iconName="calendar-days" />
                <StatCard title="Estimated Total Revenue" value={`₹${totalRevenue.toLocaleString('en-IN')}`} iconName="banknotes" />
                <StatCard title="Active Venues" value={venues.length.toString()} iconName="building-office" />
            </div>
            <div className="mt-10">
                <h3 className="text-xl font-bold mb-4 text-gray-700">Recent Pending Bookings</h3>
                {pendingBookings.length > 0 ? (
                    <div className="bg-white rounded-lg shadow-md overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-500">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3">Venue</th>
                                    <th className="px-6 py-3">Customer</th>
                                    <th className="px-6 py-3">Event Date</th>
                                    <th className="px-6 py-3">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pendingBookings.map(b => (
                                    <tr key={b.id} className="bg-white border-b hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium text-gray-900">{b.venue.name}</td>
                                        <td className="px-6 py-4">{b.customerName}</td>
                                        <td className="px-6 py-4">{new Date(b.bookingDate).toLocaleDateString()}</td>
                                        <td className="px-6 py-4">
                                            <button onClick={() => approveBooking(b.id)} className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full hover:bg-green-200">Approve</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="text-center py-8 bg-white rounded-lg shadow-md">
                        <p className="text-gray-500">No pending bookings right now.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

const VenueManagementContent: React.FC = () => {
    const { venues, addVenue, updateVenue, deleteVenue } = useAppContext();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingVenue, setEditingVenue] = useState<Venue | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    const handleOpenModal = (venue: Venue | null) => {
        setEditingVenue(venue);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingVenue(null);
    };

    const handleDelete = (venueId: string) => {
        if (window.confirm('Are you sure you want to delete this venue? This action cannot be undone.')) {
            deleteVenue(venueId);
        }
    };
    
    const handleFormSubmit = (submittedVenue: Venue) => {
        if (editingVenue) {
            updateVenue(submittedVenue);
        } else {
            addVenue(submittedVenue);
        }
        handleCloseModal();
    };
    
    const filteredVenues = useMemo(() => 
        venues.filter(v => 
            v.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
            v.city.toLowerCase().includes(searchTerm.toLowerCase())
        ), 
    [venues, searchTerm]);

    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <h2 className="text-3xl font-bold text-gray-800">Venue Management</h2>
                <div className="flex items-center space-x-4 w-full sm:w-auto">
                    <div className="relative flex-grow">
                        <input 
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search venues..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                           <Icon name="magnifying-glass" className="w-5 h-5 text-gray-400" />
                        </div>
                    </div>
                    <button onClick={() => handleOpenModal(null)} className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 shadow transition-colors">Add New</button>
                </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Name</th>
                            <th scope="col" className="px-6 py-3">City</th>
                            <th scope="col" className="px-6 py-3">Capacity</th>
                            <th scope="col" className="px-6 py-3">Price/Day</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredVenues.map(v => (
                            <tr key={v.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap flex items-center">
                                    <img src={v.images[0]} alt={v.name} className="w-16 h-10 object-cover rounded-md mr-4 shadow-sm" />
                                    {v.name}
                                </td>
                                <td className="px-6 py-4">{v.city}</td>
                                <td className="px-6 py-4">{v.capacity}</td>
                                <td className="px-6 py-4">₹{v.pricePerDay.toLocaleString('en-IN')}</td>
                                <td className="px-6 py-4">
                                    {v.isPremium ? (
                                        <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded-full">Premium</span>
                                    ) : (
                                        <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded-full">Standard</span>
                                    )}
                                </td>
                                <td className="px-6 py-4 space-x-4 text-right">
                                    <button onClick={() => handleOpenModal(v)} className="text-blue-600 hover:text-blue-800" aria-label={`Edit ${v.name}`}><Icon name="pencil" className="w-5 h-5"/></button>
                                    <button onClick={() => handleDelete(v.id)} className="text-red-600 hover:text-red-800" aria-label={`Delete ${v.name}`}><Icon name="trash" className="w-5 h-5"/></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
             <VenueFormModal 
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSubmit={handleFormSubmit}
                venue={editingVenue}
            />
        </div>
    );
};

const generateBookingPDF = (booking: Booking) => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const remainingBalance = booking.venue.pricePerDay - booking.totalPaid;
    const bookingDateFormatted = new Date(booking.bookingDate + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

    doc.setFontSize(26);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(234, 88, 12);
    doc.text('Mandap Book', 20, 25);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 0, 0);
    doc.text('Booking Receipt', 20, 35);
    doc.setFontSize(10);
    doc.text(`Booking ID: ${booking.id}`, 140, 25);
    doc.text(`Issued On: ${new Date().toLocaleDateString('en-GB')}`, 140, 30);
    doc.setLineWidth(0.5);
    doc.line(20, 45, 190, 45);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Billed To:', 20, 55);
    doc.text('Event Details:', 110, 55);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(booking.customerName, 20, 62);
    doc.text(booking.customerEmail, 20, 67);
    doc.text(booking.customerPhone, 20, 72);
    doc.text(booking.venue.name, 110, 62);
    doc.text(`On: ${bookingDateFormatted}`, 110, 67);
    doc.text(`For: ${booking.functionType}`, 110, 72);
    doc.text(`At: ${booking.venue.location}`, 110, 77);
    doc.autoTable({
        startY: 85,
        head: [['Description', 'Amount']],
        body: [
            ['Total Venue Cost', `₹ ${booking.venue.pricePerDay.toLocaleString('en-IN')}`],
            ['Advance Paid', `- ₹ ${booking.totalPaid.toLocaleString('en-IN')}`],
        ],
        foot: [[{ 'content': 'Remaining Balance', 'styles': { 'halign': 'right', fontStyle: 'bold' } }, { 'content': `₹ ${remainingBalance.toLocaleString('en-IN')}`, 'styles': { fontStyle: 'bold' } }]],
        theme: 'striped',
        headStyles: { fillColor: [34, 41, 47] },
        columnStyles: { 1: { halign: 'right' } },
        footStyles: { fillColor: [234, 88, 12], textColor: [255, 255, 255] },
    });
    const finalY = doc.autoTable.previous.finalY;
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Status:', 20, finalY + 15);
    const statusColor = booking.status === 'confirmed' ? [0, 128, 0] : (booking.status === 'cancelled' ? [255, 0, 0] : [255, 165, 0]);
    doc.setTextColor(...statusColor);
    doc.text(booking.status.toUpperCase(), 40, finalY + 15);
    doc.setTextColor(0, 0, 0);
    const pageHeight = doc.internal.pageSize.height;
    doc.setLineWidth(0.5);
    doc.line(20, pageHeight - 35, 190, pageHeight - 35);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Note: The remaining balance is due on the day of the event.', 20, pageHeight - 28);
    doc.text('Thank you for choosing Mandap Book! | contact@mandapbook.com | +91 8767244752', 20, pageHeight - 20);
    doc.save(`booking-receipt-${booking.id}.pdf`);
};

const BookingManagementContent: React.FC = () => {
    const { bookings, approveBooking } = useAppContext();
    const [statusFilter, setStatusFilter] = useState<'all' | Booking['status']>('all');
    
    const filteredBookings = useMemo(() => {
        if (statusFilter === 'all') return bookings;
        return bookings.filter(b => b.status === statusFilter);
    }, [bookings, statusFilter]);

    const statusClasses: {[key in Booking['status']]: string} = {
        pending: 'bg-yellow-100 text-yellow-800',
        confirmed: 'bg-blue-100 text-blue-800',
        past: 'bg-gray-100 text-gray-800',
        cancelled: 'bg-red-100 text-red-800'
    };
    
    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <h2 className="text-3xl font-bold text-gray-800">Booking Management</h2>
                 <div className="w-full sm:w-auto sm:min-w-[200px]">
                    <label htmlFor="status-filter" className="sr-only">Filter by status</label>
                    <select
                        id="status-filter"
                        value={statusFilter}
                        onChange={e => setStatusFilter(e.target.value as any)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                        <option value="all">All Statuses</option>
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="past">Past</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-x-auto">
               <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Venue</th>
                            <th scope="col" className="px-6 py-3">Customer</th>
                            <th scope="col" className="px-6 py-3">Event Details</th>
                            <th scope="col" className="px-6 py-3">Advance Paid</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredBookings.map(b => (
                            <tr key={b.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">{b.venue.name}</td>
                                <td className="px-6 py-4">
                                    <div className="font-medium text-gray-800">{b.customerName}</div>
                                    <div className="text-xs text-gray-500">{b.customerEmail}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="font-medium text-gray-800">{new Date(b.bookingDate).toLocaleDateString()}</div>
                                    <div className="text-xs text-gray-500">{b.functionType}</div>
                                </td>
                                <td className="px-6 py-4 font-medium text-gray-800">₹{b.totalPaid.toLocaleString('en-IN')}</td>
                                <td className="px-6 py-4">
                                   <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClasses[b.status] || 'bg-gray-100 text-gray-800'}`}>
                                        {b.status.charAt(0).toUpperCase() + b.status.slice(1)}
                                   </span>
                                </td>
                                <td className="px-6 py-4 space-x-2 whitespace-nowrap text-right">
                                    {b.status === 'pending' && <button onClick={() => approveBooking(b.id)} className="font-medium text-green-600 hover:underline">Approve</button>}
                                     <button onClick={() => generateBookingPDF(b)} className="font-medium text-blue-600 hover:underline">PDF</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const UserManagementContent: React.FC = () => {
    const { users } = useAppContext();
    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-800">User Management</h2>
            <div className="bg-white rounded-lg shadow-md overflow-x-auto">
               <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Name</th>
                            <th scope="col" className="px-6 py-3">Email</th>
                            <th scope="col" className="px-6 py-3">Phone</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.filter(u => u.email !== 'admin@example.com').map((user: User) => (
                            <tr key={user.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">{user.name}</td>
                                <td className="px-6 py-4">{user.email}</td>
                                <td className="px-6 py-4">{user.phone}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const ReportsContent: React.FC = () => {
    const { bookings, venues } = useAppContext();

    const reportStats = useMemo(() => {
        const confirmedBookings = bookings.filter(b => b.status === 'confirmed');
        const totalRevenue = confirmedBookings.reduce((sum, b) => sum + b.venue.pricePerDay, 0);
        const venueBookingCounts = confirmedBookings.reduce((acc, b) => {
            acc[b.venue.id] = (acc[b.venue.id] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        const popularVenues = Object.entries(venueBookingCounts)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 5)
            .map(([venueId, count]) => {
                const venue = venues.find(m => m.id === venueId);
                return { name: venue?.name || 'Unknown', count };
            });

        return { totalRevenue, popularVenues, confirmedCount: confirmedBookings.length };
    }, [bookings, venues]);

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Reports</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Key Metrics</h3>
                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-gray-600">Total Confirmed Bookings:</span>
                            <span className="font-bold">{reportStats.confirmedCount}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Total Revenue from Confirmed Bookings:</span>
                            <span className="font-bold">₹{reportStats.totalRevenue.toLocaleString('en-IN')}</span>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Most Popular Venues (by confirmed bookings)</h3>
                    {reportStats.popularVenues.length > 0 ? (
                        <ul className="space-y-2">
                            {reportStats.popularVenues.map((item, index) => (
                                <li key={index} className="flex justify-between items-center text-sm">
                                    <span>{index + 1}. {item.name}</span>
                                    <span className="font-semibold bg-orange-100 text-orange-800 px-2 py-1 rounded-full">{item.count} bookings</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-gray-500">No confirmed booking data available to generate report.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

const AdminDashboard: React.FC = () => {
    const { activeAdminPage, setActiveAdminPage } = useAppContext();
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    const menuItems: { id: AdminPage, name: string, icon: string }[] = [
        { id: 'dashboard', name: 'Dashboard', icon: 'dashboard' },
        { id: 'venues', name: 'Venues', icon: 'building-office' },
        { id: 'bookings', name: 'Bookings', icon: 'calendar-days' },
        { id: 'users', name: 'Users', icon: 'users' },
        { id: 'reports', name: 'Reports', icon: 'star' },
    ];
    
    const renderContent = () => {
        switch(activeAdminPage) {
            case 'dashboard': return <DashboardContent />;
            case 'venues': return <VenueManagementContent />;
            case 'bookings': return <BookingManagementContent />;
            case 'users': return <UserManagementContent />;
            case 'reports': return <ReportsContent />;
            default: return <div className="text-center p-8 bg-white rounded-lg shadow-md">Coming Soon...</div>;
        }
    }

    return (
        <div className="flex min-h-[calc(100vh-64px)] bg-gray-100">
            {/* Sidebar */}
            <aside className={`bg-gray-800 text-white flex-shrink-0 flex flex-col transition-all duration-300 ease-in-out ${isSidebarCollapsed ? 'w-20' : 'w-64'}`}>
                <div className={`flex items-center justify-center h-16 border-b border-gray-700 flex-shrink-0 ${isSidebarCollapsed ? '' : 'px-4'}`}>
                    <Icon name="crown" className="w-8 h-8 text-yellow-400" />
                    <h1 className={`text-xl font-bold ml-2 whitespace-nowrap overflow-hidden transition-opacity duration-200 ${isSidebarCollapsed ? 'opacity-0 w-0' : 'opacity-100'}`}>Admin Panel</h1>
                </div>
                <nav className="flex-grow p-2 space-y-1">
                    <ul>
                        {menuItems.map(item => (
                             <li key={item.id}>
                                <button 
                                    onClick={() => setActiveAdminPage(item.id)}
                                    title={item.name}
                                    className={`w-full flex items-center px-4 py-3 my-1 rounded-md transition-colors ${activeAdminPage === item.id ? 'bg-orange-600' : 'hover:bg-gray-700'} ${isSidebarCollapsed ? 'justify-center' : ''}`}
                                >
                                    <Icon name={item.icon} className="w-6 h-6 flex-shrink-0" />
                                    <span className={`ml-3 whitespace-nowrap overflow-hidden transition-opacity duration-200 ${isSidebarCollapsed ? 'opacity-0 w-0' : 'opacity-100'}`}>{item.name}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
                 <div className="p-2 border-t border-gray-700">
                    <button onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)} className={`w-full flex items-center px-4 py-3 rounded-md hover:bg-gray-700 ${isSidebarCollapsed ? 'justify-center' : ''}`}>
                         <Icon name="chevron-double-left" className={`w-6 h-6 flex-shrink-0 transition-transform duration-300 ${isSidebarCollapsed ? 'transform rotate-180' : ''}`} />
                         <span className={`ml-3 whitespace-nowrap overflow-hidden transition-opacity duration-200 ${isSidebarCollapsed ? 'opacity-0 w-0' : 'opacity-100'}`}>Collapse</span>
                    </button>
                </div>
            </aside>
            {/* Main Content */}
            <main className="flex-1 p-6 md:p-8 overflow-y-auto">
                {renderContent()}
            </main>
        </div>
    );
};

export default AdminDashboard;