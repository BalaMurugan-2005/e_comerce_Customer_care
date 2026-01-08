import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Plus, 
  Eye, 
  RefreshCw,
  CreditCard,
  Truck,
  Package,
  CheckCircle
} from 'lucide-react';
import Button from '../../components/common/Button';
import OrderSummaryCard from '../../components/orders/OrderSummaryCard';
import Modal from '../../components/common/Modal';
import { supportServices } from '../../services/support.services';

const CustomerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showRefundModal, setShowRefundModal] = useState(false);
  const [showReplacementModal, setShowReplacementModal] = useState(false);
  const [showTicketModal, setShowTicketModal] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async (search = '') => {
    setLoading(true);
    try {
      const data = await supportServices.getOrders(search);
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    fetchOrders(searchTerm);
  };

  const handleReset = () => {
    setSearchTerm('');
    fetchOrders('');
  };

  const handleRaiseTicket = (order) => {
    setSelectedOrder(order);
    setShowTicketModal(true);
  };

  const handleRefund = (order) => {
    setSelectedOrder(order);
    setShowRefundModal(true);
  };

  const handleReplacement = (order) => {
    setSelectedOrder(order);
    setShowReplacementModal(true);
  };

  const handleSubmitRefund = async (refundData) => {
    try {
      await supportServices.initiateRefund(
        selectedOrder.id,
        refundData.amount,
        refundData.reason
      );
      setShowRefundModal(false);
      fetchOrders(searchTerm);
    } catch (error) {
      console.error('Error initiating refund:', error);
    }
  };

  const handleSubmitReplacement = async (replacementData) => {
    try {
      await supportServices.requestReplacement(
        selectedOrder.id,
        replacementData.itemId,
        replacementData.reason
      );
      setShowReplacementModal(false);
      fetchOrders(searchTerm);
    } catch (error) {
      console.error('Error requesting replacement:', error);
    }
  };

  const stats = [
    { label: 'Total Orders', value: '2,458', icon: Package, color: 'blue' },
    { label: 'Processing', value: '156', icon: RefreshCw, color: 'amber' },
    { label: 'Shipped', value: '892', icon: Truck, color: 'indigo' },
    { label: 'Delivered', value: '1,410', icon: CheckCircle, color: 'green' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customer Orders</h1>
          <p className="text-gray-600">Search and manage customer orders</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Orders
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-full ${
                stat.color === 'blue' ? 'bg-blue-100' :
                stat.color === 'amber' ? 'bg-amber-100' :
                stat.color === 'indigo' ? 'bg-indigo-100' :
                'bg-green-100'
              }`}>
                <stat.icon className={`w-5 h-5 ${
                  stat.color === 'blue' ? 'text-blue-600' :
                  stat.color === 'amber' ? 'text-amber-600' :
                  stat.color === 'indigo' ? 'text-indigo-600' :
                  'text-green-600'
                }`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by Order ID, customer name, email, or phone..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button fullWidth onClick={handleSearch}>
              Search
            </Button>
            <Button variant="outline" onClick={handleReset}>
              <RefreshCw className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-4">
          <div className="text-sm text-gray-500">
            Search by: Order ID, Customer Name, Email, Phone
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Advanced Filters
            </Button>
          </div>
        </div>
      </div>

      {/* Orders List */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2].map(i => (
            <div key={i} className="animate-pulse bg-gray-200 rounded-lg h-64"></div>
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No orders found</h3>
          <p className="text-gray-500">Try searching with different terms</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map(order => (
            <OrderSummaryCard
              key={order.id}
              order={order}
              onRaiseTicket={handleRaiseTicket}
              onRefund={handleRefund}
              onReplace={handleReplacement}
            />
          ))}
        </div>
      )}

      {/* Refund Modal */}
      <Modal
        isOpen={showRefundModal}
        onClose={() => setShowRefundModal(false)}
        title="Initiate Refund"
        size="lg"
        footer={
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setShowRefundModal(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={() => handleSubmitRefund({
                amount: selectedOrder?.totalAmount,
                reason: 'Customer requested refund'
              })}
            >
              Process Refund
            </Button>
          </div>
        }
      >
        {selectedOrder && (
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-medium text-gray-900">Order #{selectedOrder.id}</h4>
                  <p className="text-sm text-gray-500">{selectedOrder.customerName}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900">
                    ${selectedOrder.totalAmount.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Refund Type
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                  <option>Full Refund</option>
                  <option>Partial Refund</option>
                  <option>Store Credit</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Refund Amount
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                    $
                  </span>
                  <input
                    type="number"
                    defaultValue={selectedOrder.totalAmount.toFixed(2)}
                    className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reason for Refund
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                  <option>Product not delivered</option>
                  <option>Wrong item received</option>
                  <option>Product damaged</option>
                  <option>Quality issues</option>
                  <option>Customer changed mind</option>
                  <option>Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Notes (Optional)
                </label>
                <textarea
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Add any additional information..."
                />
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Replacement Modal */}
      <Modal
        isOpen={showReplacementModal}
        onClose={() => setShowReplacementModal(false)}
        title="Request Replacement"
        size="lg"
        footer={
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setShowReplacementModal(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={() => handleSubmitReplacement({
                itemId: selectedOrder?.items[0]?.id,
                reason: 'Wrong item received'
              })}
            >
              Request Replacement
            </Button>
          </div>
        }
      >
        {selectedOrder && (
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Order Items</h4>
              <div className="space-y-2">
                {selectedOrder.items.map((item, index) => (
                  <div key={index} className="flex items-center justify-between py-2">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{item.name}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="itemToReplace"
                        defaultChecked={index === 0}
                        className="h-4 w-4 text-indigo-600"
                      />
                    </label>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Replacement Reason
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                  <option>Wrong item received</option>
                  <option>Product damaged</option>
                  <option>Quality issues</option>
                  <option>Size/Color mismatch</option>
                  <option>Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Replacement Type
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                  <option>Same product</option>
                  <option>Different product (credit)</option>
                  <option>Alternative product</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Shipping Method
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                  <option>Standard Shipping</option>
                  <option>Express Shipping</option>
                  <option>Same Day Delivery</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CustomerOrders;