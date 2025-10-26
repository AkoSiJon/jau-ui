"use client";

interface Props {
  transaction: any;
  onClose: () => void;
}

export default function Receipt({ transaction, onClose }: Props) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Receipt Content */}
        <div className="p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold">JAU CLINIC</h2>
            <p className="text-sm text-gray-600">123 Medical St., City</p>
            <p className="text-sm text-gray-600">Tel: (123) 456-7890</p>
          </div>

          <div className="border-t border-b border-dashed py-4 mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span>Transaction ID:</span>
              <span className="font-mono">{transaction.id}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Date:</span>
              <span>{new Date(transaction.date).toLocaleString()}</span>
            </div>
          </div>

          <div className="mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Item</th>
                  <th className="text-center py-2">Qty</th>
                  <th className="text-right py-2">Price</th>
                  <th className="text-right py-2">Total</th>
                </tr>
              </thead>
              <tbody>
                {transaction.items.map((item: any) => (
                  <tr key={item.id} className="border-b">
                    <td className="py-2">{item.name}</td>
                    <td className="text-center">{item.quantity}</td>
                    <td className="text-right">₱{item.price.toFixed(2)}</td>
                    <td className="text-right">
                      ₱{(item.price * item.quantity).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-2 mb-6">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>₱{transaction.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (12%):</span>
              <span>₱{transaction.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold border-t pt-2">
              <span>TOTAL:</span>
              <span>₱{transaction.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="text-center text-sm text-gray-600 mb-6">
            <p>Thank you for your purchase!</p>
            <p>This serves as your official receipt.</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="border-t p-4 flex gap-3">
          <button
            onClick={() => window.print()}
            className="flex-1 py-2 border border-teal-600 text-teal-600 rounded-lg hover:bg-teal-50 transition-colors"
          >
            Print
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}