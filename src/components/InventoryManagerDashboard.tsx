import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Package, RefreshCw, Save } from 'lucide-react';
import StatsSection from './StatsSection';

interface InventoryItem {
  id: number;
  name: string;
  quantity: number;
  unit: string;
}

export default function InventoryManagerDashboard() {
  const { logout } = useContext(AuthContext);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState<number>(0);

  const fetchInventory = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/inventory');
      const data = await response.json();
      setInventory(data);
    } catch (error) {
      console.error('Error fetching inventory:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleUpdate = async (id: number) => {
    try {
      const response = await fetch('/api/inventory/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, quantity: editValue }),
      });
      const data = await response.json();
      if (data.success) {
        setEditingId(null);
        fetchInventory();
      } else {
        alert(data.message || 'خطا در بروزرسانی');
      }
    } catch (error) {
      console.error('Error updating inventory:', error);
      alert('خطا در برقراری ارتباط با سرور');
    }
  };

  const startEditing = (item: InventoryItem) => {
    setEditingId(item.id);
    setEditValue(item.quantity);
  };

  return (
    <div dir="rtl" className="min-h-screen bg-gray-100 font-sans p-4">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-6">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <Package className="w-8 h-8 text-emerald-600" />
            <h1 className="text-3xl font-bold text-gray-800">داشبورد مدیر موجودی</h1>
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
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-700">مدیریت موجودی انبار</h2>
            <button 
              onClick={fetchInventory}
              className="p-2 text-gray-500 hover:text-emerald-600 transition-colors"
              title="بروزرسانی لیست"
            >
              <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>

          {loading && inventory.length === 0 ? (
            <div className="text-center py-8 text-gray-500">در حال بارگذاری...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="border-bottom border-gray-200">
                    <th className="py-3 px-4 text-gray-600 font-medium">نام کالا</th>
                    <th className="py-3 px-4 text-gray-600 font-medium">موجودی فعلی</th>
                    <th className="py-3 px-4 text-gray-600 font-medium">واحد</th>
                    <th className="py-3 px-4 text-gray-600 font-medium text-center">عملیات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {inventory.map((item) => (
                    <tr key={item.id} className="hover:bg-white transition-colors">
                      <td className="py-4 px-4 text-gray-800 font-medium">{item.name}</td>
                      <td className="py-4 px-4">
                        {editingId === item.id ? (
                          <input
                            type="number"
                            className="w-24 px-2 py-1 border border-emerald-300 rounded focus:ring-2 focus:ring-emerald-500 outline-none"
                            value={editValue}
                            onChange={(e) => setEditValue(Number(e.target.value))}
                            autoFocus
                          />
                        ) : (
                          <span className={`font-mono text-lg ${item.quantity < 10 ? 'text-red-600 font-bold' : 'text-gray-700'}`}>
                            {item.quantity}
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-gray-500">{item.unit}</td>
                      <td className="py-4 px-4 text-center">
                        {editingId === item.id ? (
                          <div className="flex justify-center gap-2">
                            <button
                              onClick={() => handleUpdate(item.id)}
                              className="p-2 bg-emerald-100 text-emerald-700 rounded-md hover:bg-emerald-200 transition-colors"
                              title="ذخیره"
                            >
                              <Save className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="p-2 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 transition-colors"
                              title="انصراف"
                            >
                              لغو
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => startEditing(item)}
                            className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                          >
                            ویرایش موجودی
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
