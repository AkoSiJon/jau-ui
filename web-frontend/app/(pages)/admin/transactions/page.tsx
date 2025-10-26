"use client";

import { useState } from "react";
import TransactionFilters from "@/app/(pages)/admin/transactions/_components/TransactionFilters";
import TransactionTable from "@/app/(pages)/admin/transactions/_components/TransactionTable";
import TransactionDetails from "@/app/(pages)/admin/transactions/_components/TransactionDetails";

export type TransactionType = "all" | "pharmacy" | "clinic";

export interface BaseTransaction {
  id: string;
  date: string;
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: string;
  cashier: string;
}

export interface PharmacyTransaction extends BaseTransaction {
  type: "pharmacy";
  items: Array<{
    id: string;
    name: string;
    quantity: number;
    price: number;
  }>;
}

export interface ClinicTransaction extends BaseTransaction {
  type: "clinic";
  patient: {
    id: string;
    name: string;
    age: number;
    gender: string;
    contact: string;
  };
  consultationFee: number;
  doctor: string;
  diagnosis?: string;
}

export type Transaction = PharmacyTransaction | ClinicTransaction;

const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: "PHR-1704892800000",
    type: "pharmacy",
    date: "2024-10-12T10:30:00",
    items: [
      { id: "1", name: "Paracetamol 500mg", quantity: 2, price: 5.5 },
      { id: "2", name: "Ibuprofen 400mg", quantity: 1, price: 8.0 },
    ],
    subtotal: 19.0,
    tax: 2.28,
    total: 21.28,
    paymentMethod: "Cash",
    cashier: "John Doe",
  },
  {
    id: "CLN-1704879200000",
    type: "clinic",
    date: "2024-10-12T08:15:00",
    patient: {
      id: "PAT-001",
      name: "Maria Santos",
      age: 35,
      gender: "Female",
      contact: "0912-345-6789",
    },
    consultationFee: 500,
    doctor: "Dr. Jane Smith",
    diagnosis: "Common cold with mild fever",
    subtotal: 500.0,
    tax: 60.0,
    total: 560.0,
    paymentMethod: "Cash",
    cashier: "Jane Doe",
  },
  {
    id: "PHR-1704865600000",
    type: "pharmacy",
    date: "2024-10-11T18:00:00",
    items: [
      { id: "3", name: "Amoxicillin 500mg", quantity: 1, price: 12.5 },
      { id: "4", name: "Vitamin C", quantity: 2, price: 6.0 },
    ],
    subtotal: 24.5,
    tax: 2.94,
    total: 27.44,
    paymentMethod: "Cash",
    cashier: "John Doe",
  },
  {
    id: "CLN-1704852000000",
    type: "clinic",
    date: "2024-10-11T14:30:00",
    patient: {
      id: "PAT-002",
      name: "Juan Dela Cruz",
      age: 42,
      gender: "Male",
      contact: "0923-456-7890",
    },
    consultationFee: 500,
    doctor: "Dr. Robert Chen",
    diagnosis: "Hypertension monitoring - stable condition",
    subtotal: 500.0,
    tax: 60.0,
    total: 560.0,
    paymentMethod: "Cash",
    cashier: "Jane Doe",
  },
];

export default function TransactionsPage() {
  const [transactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

  const pharmacyTransactions = transactions.filter((t) => t.type === "pharmacy");
  const clinicTransactions = transactions.filter((t) => t.type === "clinic");

  const pharmacyTotal = pharmacyTransactions.reduce((sum, t) => sum + t.total, 0);
  const clinicTotal = clinicTransactions.reduce((sum, t) => sum + t.total, 0);
  const totalRevenue = transactions.reduce((sum, t) => sum + t.total, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold">All Transactions</h1>
          <p className="text-gray-600 mt-1">View pharmacy and clinic transaction records</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-teal-400 to-teal-600 rounded-xl p-6 shadow-sm text-white">
            <p className="text-white text-opacity-90 text-sm">Total Transactions</p>
            <p className="text-3xl font-bold mt-2">{transactions.length}</p>
            <p className="text-sm mt-1 text-white text-opacity-80">All time</p>
          </div>

          <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl p-6 shadow-sm text-white">
            <p className="text-white text-opacity-90 text-sm">Pharmacy Sales</p>
            <p className="text-3xl font-bold mt-2">₱{pharmacyTotal.toFixed(2)}</p>
            <p className="text-sm mt-1 text-white text-opacity-80">
              {pharmacyTransactions.length} transactions
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl p-6 shadow-sm text-white">
            <p className="text-white text-opacity-90 text-sm">Clinic Revenue</p>
            <p className="text-3xl font-bold mt-2">₱{clinicTotal.toFixed(2)}</p>
            <p className="text-sm mt-1 text-white text-opacity-80">
              {clinicTransactions.length} consultations
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-xl p-6 shadow-sm text-white">
            <p className="text-white text-opacity-90 text-sm">Total Revenue</p>
            <p className="text-3xl font-bold mt-2">₱{totalRevenue.toFixed(2)}</p>
            <p className="text-sm mt-1 text-white text-opacity-80">Combined</p>
          </div>
        </div>

        {/* Filters */}
        <TransactionFilters
          transactions={transactions}
          onFilterChange={setFilteredTransactions}
        />

        {/* Transaction Table */}
        <TransactionTable
          transactions={filteredTransactions}
          onSelectTransaction={setSelectedTransaction}
        />
      </div>

      {/* Transaction Details Modal */}
      {selectedTransaction && (
        <TransactionDetails
          transaction={selectedTransaction}
          onClose={() => setSelectedTransaction(null)}
        />
      )}
    </div>
  );
}
