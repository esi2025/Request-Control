import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { CheckCircle, ClipboardList, Search, XCircle } from 'lucide-react';
import StatsSection from './StatsSection';

interface PendingRequest {
  id: number;
  requester: string;
  item: string;
  quantity: number;
  date: string;
}

export default function ApproverDashboard() {
  const { logout } = useContext(AuthContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [pendingRequests, setPendingRequests] = useState<PendingRequest[]>([
    { id: 101, requester: 'علی محمدی', item: 'کابل برق', quantity: 50, date: '۱۴۰۲/۰۵/۱۲' },
    { id: 102, requester: 'رضا اسدی', item: 'روغن صنعتی', quantity: 5, date: '۱۴۰۲/۰۵/۱۳' },
    { id: 103, requester: 'مریم حسینی', item: 'پیچ و مهره', quantity: 200, date: '۱۴۰۲/۰۵/۱۴' },
  ]);

  const handleApprove = (id: number) => {
    const request = pendingRequests.find(r => r.id === id);
    if (request) {
      console.log(`Confirmation: Request #${id} for "${request.item}" approved.`);
      alert(`درخواست شماره ${id} برای "${request.item}" تایید شد.`);
      setPendingRequests(prev => prev.filter(r => r.id !== id));
    }
  };

  const handleReject = (id: number) => {
    const request = pendingRequests.find(r => r.id === id);
    if (request) {
      console.log(`Confirmation: Request #${id} for "${request.item}" rejected.`);
      alert(`درخواست شماره ${id} رد شد.`);
      setPendingRequests(prev => prev.filter(r => r.id !== id));
    }
  };

  const filteredRequests = pendingRequests.filter(request => 
    request.item.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.requester.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.id.toString().includes(searchTerm)
  );

  return (
    <div dir="rtl" className="min-h-screen bg-gray-100 font-sans p-4">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-6">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <ClipboardList className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-800">داشبورد تاییدکننده</h1>
          </div>
          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-red-600 transition-colors duration-200"
          >
            خروج
          </button>
        </div>

        <StatsSection />

        <div className="bg-gray-50 p-6 rounded-lg shadow-inner">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <h2 className="text-xl font-semibold text-gray-700">درخواست‌های در انتظار تایید</h2>
            
            <div className="relative w-full md:w-64">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="جستجو در درخواست‌ها..."
                className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          {filteredRequests.length === 0 ? (
            <div className="text-center py-12 text-gray-500 bg-white rounded-lg border border-dashed border-gray-300">
              {pendingRequests.length === 0 ? 'هیچ درخواست در انتظاری وجود ندارد.' : 'هیچ درخواستی با این مشخصات یافت نشد.'}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredRequests.map((request) => (
                <div key={request.id} className="bg-white p-5 rounded-lg shadow-sm border border-gray-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded">#{request.id}</span>
                      <h3 className="text-lg font-bold text-gray-900">{request.item}</h3>
                    </div>
                    <p className="text-sm text-gray-600">درخواست‌کننده: <span className="font-medium text-gray-800">{request.requester}</span></p>
                    <p className="text-sm text-gray-600">تعداد: <span className="font-medium text-gray-800">{request.quantity}</span> | تاریخ: <span className="font-medium text-gray-800">{request.date}</span></p>
                  </div>
                  
                  <div className="flex gap-3 w-full md:w-auto">
                    <button
                      onClick={() => handleApprove(request.id)}
                      className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-lg hover:bg-emerald-700 transition-colors shadow-sm"
                    >
                      <CheckCircle className="w-4 h-4" />
                      تایید درخواست
                    </button>
                    <button
                      onClick={() => handleReject(request.id)}
                      className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white text-red-600 border border-red-200 px-5 py-2.5 rounded-lg hover:bg-red-50 transition-colors shadow-sm"
                    >
                      <XCircle className="w-4 h-4" />
                      رد
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
