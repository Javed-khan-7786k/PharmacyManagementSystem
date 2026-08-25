import React, { useState, useEffect } from 'react';
import { ShoppingBag, Plus, CheckCircle2, Clock } from 'lucide-react';
import dayjs from 'dayjs';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const Orders = () => {
  const { showToast } = useAuth();
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders');
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleReceive = async (id) => {
    try {
      await api.patch(`/orders/${id}/receive`);
      showToast('Order received! Inventory stock incremented.');
      fetchOrders();
    } catch (err) {
      showToast('Failed to update order', 'danger');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight">Restocking Purchase Orders</h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">Track supplier orders & auto-increment inventory upon receiving.</p>
      </div>

      <div className="space-y-3">
        {orders.map(o => (
          <div key={o._id} className="bg-white rounded-3xl p-5 border border-purple-100 shadow-xs flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-purple-700 text-sm">{o.poNumber}</span>
                <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase ${
                  o.status === 'Received' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
                }`}>
                  {o.status}
                </span>
              </div>
              <h4 className="font-serif font-bold text-slate-900 text-base">{o.supplier?.name || 'Distributor'}</h4>
              <p className="text-xs text-slate-500 font-medium">{o.items?.length || 0} Medicine Items Ordered</p>
            </div>

            <div className="text-right space-y-2">
              <div className="font-mono font-black text-lg text-emerald-700">₹{o.totalCost?.toFixed(2)}</div>
              {o.status === 'Pending' && (
                <button onClick={() => handleReceive(o._id)} className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-sm transition">
                  Receive & Auto Stock
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
