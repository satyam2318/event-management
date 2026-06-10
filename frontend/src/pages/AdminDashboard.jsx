import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchGuestList, exportCSV, fetchAllEvents } from '../services/api';

const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return 'Invalid Date';
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

export default function AdminDashboard() {
  const [guests, setGuests] = useState([]);
  const [stats, setStats] = useState({ totalGuests: 0, totalWithPlusOnes: 0 });
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [eventId, setEventId] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('adminToken')) { navigate('/admin'); return; }
    loadEventAndGuests();
  }, [navigate]);

  const loadEventAndGuests = async () => {
    try {
      const events = await fetchAllEvents();
      const firstEvent = Array.isArray(events) ? events[0] : events;
      if (firstEvent) {
        setEventId(firstEvent._id || firstEvent.id);
        loadGuests(firstEvent._id || firstEvent.id);
      }
    } catch (err) { console.error(err); }
  };

  const loadGuests = async (eid) => {
    try {
      const data = await fetchGuestList({ eventId: eid, page: 1, limit: 1000 });
      setGuests(data.guests);
      setStats({ totalGuests: data.totalGuests, totalWithPlusOnes: data.totalWithPlusOnes });
    } catch (err) { console.error(err); }
  };

  const handleExport = async () => {
    try {
      const csv = await exportCSV(eventId);
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'guest-list.csv'; a.click();
    } catch (err) { alert('Export failed'); }
  };

  const filtered = guests
    .filter(g => g.name.toLowerCase().includes(search.toLowerCase()) || g.email.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sortBy === 'name' ? a.name.localeCompare(b.name) : new Date(b.createdAt || b.submittedAt) - new Date(a.createdAt || a.submittedAt));

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <button onClick={() => { localStorage.removeItem('adminToken'); navigate('/admin'); }}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">Logout</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow"><h3 className="text-gray-500 text-sm">Total Guests</h3><p className="text-3xl font-bold">{stats.totalGuests}</p></div>
          <div className="bg-white p-6 rounded-lg shadow"><h3 className="text-gray-500 text-sm">Total Attendees</h3><p className="text-3xl font-bold">{stats.totalWithPlusOnes}</p></div>
          <div className="bg-white p-6 rounded-lg shadow"><h3 className="text-gray-500 text-sm">With +1</h3><p className="text-3xl font-bold">{stats.totalGuests - stats.totalWithPlusOnes + stats.totalGuests}</p></div>
        </div>
        <div className="bg-white rounded-lg shadow">
          <div className="p-4 border-b flex justify-between items-center">
            <div className="flex gap-4">
              <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)}
                className="px-3 py-2 border rounded" />
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="px-3 py-2 border rounded">
                <option value="createdAt">Sort by Date</option>
                <option value="name">Sort by Name</option>
              </select>
            </div>
            <button onClick={handleExport} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Export CSV</button>
          </div>
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">+1</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Submitted</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filtered.map(g => (
                <tr key={g.id}>
                  <td className="px-6 py-4 whitespace-nowrap">{g.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{g.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{g.plusOne ? 'Yes' : 'No'}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{formatDate(g.createdAt || g.submittedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
