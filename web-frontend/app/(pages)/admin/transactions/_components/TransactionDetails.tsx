"use client";

import type { Transaction } from "../page";

interface Props {
  transaction: Transaction;
  onClose: () => void;
}

export default function TransactionDetails({ transaction, onClose }: Props) {
  const isPharmacy = transaction.type === "pharmacy";
  const themeColor = "teal";
  const bgColor = "bg-teal-50";

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className={`p-6 border-b ${bgColor}`}>
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-bold text-gray-900">
                  {isPharmacy ? "Pharmacy Transaction" : "Clinic Consultation"}
                </h2>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold bg-teal-100 text-teal-700`}
                >
                  {transaction.type.toUpperCase()}
                </span>
              </div>
              <p className="text-sm text-gray-600 font-mono">{transaction.id}</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl"
            >
              ×
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Transaction Info */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <p className="text-sm text-gray-600">Date & Time</p>
              <p className="font-semibold mt-1">
                {new Date(transaction.date).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Staff/Cashier</p>
              <p className="font-semibold mt-1">{transaction.cashier}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Payment Method</p>
              <p className="font-semibold mt-1">{transaction.paymentMethod}</p>
            </div>

            {!isPharmacy && transaction.type === "clinic" && (
              <>
                <div>
                  <p className="text-sm text-gray-600">Patient</p>
                  <p className="font-semibold mt-1">
                    {transaction.patient.name}
                    <span className="text-sm text-gray-500 ml-2">
                      ({transaction.patient.id})
                    </span>
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-gray-600">Doctor</p>
                  <p className="font-semibold mt-1">{transaction.doctor}</p>
                </div>
              </>
            )}
          </div>

          {/* Diagnosis / Notes */}
          {!isPharmacy &&
            transaction.type === "clinic" &&
            transaction.diagnosis && (
              <div className={`mb-6 p-4 ${bgColor} rounded-lg`}>
                <p className="text-sm font-semibold text-gray-700 mb-1">
                  Diagnosis / Notes:
                </p>
                <p className="text-sm">{transaction.diagnosis}</p>
              </div>
            )}

          {/* Items / Services Table */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3">
              {isPharmacy ? "Medicines Purchased" : "Consultation Service"}
            </h3>
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">
                      {isPharmacy ? "Medicine" : "Service"}
                    </th>
                    {isPharmacy && (
                      <th className="px-4 py-3 text-center font-semibold">Qty</th>
                    )}
                    <th className="px-4 py-3 text-right font-semibold">Price</th>
                    {isPharmacy && (
                      <th className="px-4 py-3 text-right font-semibold">Total</th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {isPharmacy && transaction.type === "pharmacy"
                    ? transaction.items.map((item) => (
                        <tr key={item.id}>
                          <td className="px-4 py-3">{item.name}</td>
                          <td className="px-4 py-3 text-center">
                            {item.quantity}
                          </td>
                          <td className="px-4 py-3 text-right">
                            ₱{item.price.toFixed(2)}
                          </td>
                          <td className="px-4 py-3 text-right font-semibold">
                            ₱{(item.price * item.quantity).toFixed(2)}
                          </td>
                        </tr>
                      ))
                    : transaction.type === "clinic" && (
                        <tr>
                          <td className="px-4 py-3">
                            <p className="font-semibold">General Consultation</p>
                            <p className="text-xs text-gray-600">
                              Standard medical consultation
                            </p>
                          </td>
                          <td className="px-4 py-3 text-right font-semibold">
                            ₱{transaction.consultationFee.toFixed(2)}
                          </td>
                        </tr>
                      )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-gray-50 rounded-lg p-4 space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-semibold">
                ₱{transaction.subtotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tax (12%):</span>
              <span className="font-semibold">₱{transaction.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold border-t pt-3">
              <span>TOTAL PAID:</span>
              <span className="text-teal-600">
                ₱{transaction.total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="border-t p-4 flex gap-3">
          <button
            onClick={() => window.print()}
            className="flex-1 py-2 border border-teal-600 text-teal-600 rounded-lg hover:bg-teal-50 transition-colors font-medium"
          >
            Print Receipt
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
