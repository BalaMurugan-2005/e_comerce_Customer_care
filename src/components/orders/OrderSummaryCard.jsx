import React from 'react';
import { Package, CreditCard, Truck, MapPin, Calendar } from 'lucide-react';
import Button from '../common/Button';

const OrderSummaryCard = ({ order, onRaiseTicket, onRefund, onReplace }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'text-green-600 bg-green-50';
      case 'shipped': return 'text-blue-600 bg-blue-50';
      case 'processing': return 'text-amber-600 bg-amber-50';
      case 'cancelled': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getRefundStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'text-amber-600 bg-amber-50';
      case 'completed': return 'text-green-600 bg-green-50';
      case 'rejected': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
      {/* Order Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-semibold text-gray-900">Order #{order.id}</h3>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </span>
          </div>
          <p className="text-sm text-gray-600">{order.customerName} • {order.customerEmail}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-gray-900">${order.totalAmount.toFixed(2)}</p>
          <p className="text-sm text-gray-500">{order.orderDate}</p>
        </div>
      </div>

      {/* Order Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Items */}
        <div>
          <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
            <Package className="w-4 h-4" />
            Order Items
          </h4>
          <div className="space-y-3">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-100">
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.name}</p>
                  <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                </div>
                <p className="text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Customer & Shipping Info */}
        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
              <CreditCard className="w-4 h-4" />
              Payment & Shipping
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Payment Method</span>
                <span className="font-medium">{order.paymentMethod}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Tracking ID</span>
                <span className="font-medium">{order.trackingId}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Delivery Date</span>
                <span className="font-medium">{order.deliveryDate}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Shipping Address
            </h4>
            <p className="text-sm text-gray-600">{order.shippingAddress}</p>
          </div>
        </div>
      </div>

      {/* Refund/Replacement Status */}
      {(order.refundStatus !== 'none' || order.replacementStatus !== 'none') && (
        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Active Requests</h4>
          <div className="flex flex-wrap gap-3">
            {order.refundStatus !== 'none' && (
              <div className="flex items-center gap-2">
                <span className={`px-2 py-1 rounded text-xs font-medium ${getRefundStatusColor(order.refundStatus)}`}>
                  Refund: {order.refundStatus}
                </span>
              </div>
            )}
            {order.replacementStatus !== 'none' && (
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">
                  Replacement: {order.replacementStatus}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
        <Button 
          variant="outline" 
          onClick={() => onRaiseTicket(order)}
        >
          Raise Ticket
        </Button>
        <Button 
          variant="outline"
          onClick={() => onRefund(order)}
        >
          Initiate Refund
        </Button>
        <Button 
          variant="outline"
          onClick={() => onReplace(order)}
        >
          Request Replacement
        </Button>
        <Button>
          Contact Customer
        </Button>
      </div>
    </div>
  );
};

export default OrderSummaryCard;