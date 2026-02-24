import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import StatsSection from './StatsSection';

interface Request {
  id: string;
  title: string;
  status: 'در انتظار تایید' | 'تایید شده' | 'رد شده' | 'در حال تامین' | 'تکمیل شده';
  date: string;
}

export default function RequesterDashboard() {
  const [requests, setRequests] = useState<Request[]>([
    { id: '1', title: 'درخواست ابزار جوشکاری', status: 'در انتظار تایید', date: '۱۴۰۲/۰۵/۱۰' },
    { id: '2', title: 'درخواست کابل برق', status: 'تایید شده', date: '۱۴۰۲/۰۵/۰۸' },
    { id: '3', title: 'درخواست پیچ و مهره', status: 'تکمیل شده', date: '۱۴۰۲/0۵/۰۵' },
    { id: '4', title: 'درخواست روغن صنعتی', status: 'رد شده', date: '۱۴۰۲/۰۵/۰۲' },
  ]);
  const { logout } = useContext(AuthContext);

  const createNewRequest = () => {
    alert('قابلیت ایجاد درخواست جدید به زودی اضافه خواهد شد!');
  };

  return (
    <div dir="rtl" className="min-h-screen bg-gray-100 font-sans p-4">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800 text-right">داشبورد درخواست‌کننده</h1>
          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-red-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75"
          >
            خروج
          </button>
        </div>

        <StatsSection />

        <div className="flex justify-end mb-6">
          <button
            onClick={createNewRequest}
            className="bg-emerald-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-emerald-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-opacity-75"
          >
            + درخواست جدید
          </button>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg shadow-inner">
          <h2 className="text-xl font-semibold text-gray-700 mb-4 text-right">درخواست‌های من</h2>
          {
            requests.length === 0 ? (
              <p className="text-gray-500 text-right">شما هنوز درخواستی ثبت نکرده‌اید.</p>
            ) : (
              <div className="space-y-4">
                {requests.map((request) => (
                  <div
                    key={request.id}
                    className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200"
                  >
                    <div className="text-right mb-2 sm:mb-0">
                      <p className="text-lg font-medium text-gray-900">{request.title}</p>
                      <p className="text-sm text-gray-500">تاریخ: {request.date}</p>
                    </div>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold
                          ${request.status === 'در انتظار تایید' ? 'bg-yellow-100 text-yellow-800'
                          : request.status === 'تایید شده' ? 'bg-blue-100 text-blue-800'
                          : request.status === 'رد شده' ? 'bg-red-100 text-red-800'
                          : request.status === 'در حال تامین' ? 'bg-purple-100 text-purple-800'
                          : 'bg-green-100 text-green-800'}
                        `}
                      >
                        {request.status}
                      </span>
                      <button
                        className="bg-blue-500 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
                      >
                        مشاهده جزئیات
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )
          }
        </div>
      </div>
    </div>
  );
}
