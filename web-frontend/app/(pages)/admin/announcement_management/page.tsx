"use client";
import React, { useState } from "react";
import { Megaphone, Plus, Edit, Trash2, Search, X, Calendar, User, Eye, AlertCircle, Clock } from "lucide-react";

interface Announcement {
  id: number;
  title: string;
  content: string;
  author: string;
  createdDate: string;
  expiryDate?: string;
  image?: string;
}

export default function AnnouncementManagement() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([
    {
      id: 1,
      title: "New COVID-19 Vaccination Schedule",
      content: "We are pleased to announce that our hospital will be offering COVID-19 booster shots starting next week. Please contact the front desk to schedule your appointment.",
      author: "Admin User",
      createdDate: "2024-01-15",
      expiryDate: "2024-02-15",
      image: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=400"
    },
    {
      id: 2,
      title: "Hospital Maintenance Notice",
      content: "The hospital will undergo routine maintenance on Sunday from 6 AM to 10 AM. Emergency services will remain operational.",
      author: "Staff Manager",
      createdDate: "2024-01-10",
      expiryDate: "2024-01-20"
    },
    {
      id: 3,
      title: "New Health Insurance Partnerships",
      content: "We have partnered with three new health insurance providers to better serve our patients. Please check with our billing department for more details.",
      author: "Admin User",
      createdDate: "2024-01-12"
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);
  const [search, setSearch] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string>("");
  const [viewDetails, setViewDetails] = useState<Announcement | null>(null);

  const initialFormState: Announcement = {
    id: 0,
    title: "",
    content: "",
    author: "Admin User",
    createdDate: new Date().toISOString().split('T')[0],
    expiryDate: "",
    image: ""
  };

  const [formData, setFormData] = useState<Announcement>(initialFormState);

  const openModal = (announcement?: Announcement) => {
    if (announcement) {
      setFormData(announcement);
      setEditingAnnouncement(announcement);
      setPhotoPreview(announcement.image || "");
    } else {
      setFormData(initialFormState);
      setEditingAnnouncement(null);
      setPhotoPreview("");
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setEditingAnnouncement(null);
    setIsModalOpen(false);
    setFormData(initialFormState);
    setPhotoPreview("");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setFormData((prev) => ({ ...prev, image: result }));
        setPhotoPreview(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (!formData.title || !formData.content) {
      alert("Please fill in all required fields");
      return;
    }

    if (editingAnnouncement) {
      setAnnouncements(announcements.map((a) => 
        a.id === editingAnnouncement.id ? { ...formData, id: editingAnnouncement.id } : a
      ));
    } else {
      setAnnouncements([...announcements, { ...formData, id: announcements.length + 1 }]);
    }

    closeModal();
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this announcement?")) {
      setAnnouncements(announcements.filter((a) => a.id !== id));
    }
  };

  const filteredAnnouncements = announcements.filter((announcement) => {
    const matchesSearch =
      announcement.title.toLowerCase().includes(search.toLowerCase()) ||
      announcement.content.toLowerCase().includes(search.toLowerCase()) ||
      announcement.author.toLowerCase().includes(search.toLowerCase());

    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-teal-50 p-6 md:p-8 lg:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2 flex items-center gap-3">
              <Megaphone className="text-teal-600" size={36} />
              Announcement Management
            </h1>
            <p className="text-slate-600 text-lg">
              Create and manage hospital announcements
            </p>
          </div>
          <button
            onClick={() => openModal()}
            className="flex items-center gap-2 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <Plus size={20} /> Create Announcement
          </button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <p className="text-slate-600 text-sm mb-1">Total Announcements</p>
            <p className="text-2xl font-bold text-slate-800">{announcements.length}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <p className="text-slate-600 text-sm mb-1">Active</p>
            <p className="text-2xl font-bold text-teal-600">
              {announcements.filter(a => !a.expiryDate || new Date(a.expiryDate) >= new Date()).length}
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <p className="text-slate-600 text-sm mb-1">Expired</p>
            <p className="text-2xl font-bold text-slate-400">
              {announcements.filter(a => a.expiryDate && new Date(a.expiryDate) < new Date()).length}
            </p>
          </div>
        </div>

        {/* Filters Section */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search announcements..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 text-base border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Announcements Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredAnnouncements.map((announcement) => (
            <div
              key={announcement.id}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image */}
              {announcement.image && (
                <div className="relative h-48 bg-slate-100">
                  <img
                    src={announcement.image}
                    alt={announcement.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Content */}
              <div className="p-5 space-y-3">
                <h3 className="text-lg font-bold text-slate-800 line-clamp-2">
                  {announcement.title}
                </h3>

                <p className="text-sm text-slate-600 line-clamp-3">
                  {announcement.content}
                </p>

                <div className="flex items-center gap-4 text-xs text-slate-500 pt-2 border-t">
                  <div className="flex items-center gap-1">
                    <User size={14} />
                    <span>{announcement.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{new Date(announcement.createdDate).toLocaleDateString()}</span>
                  </div>
                  {announcement.expiryDate && (
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>Expires: {new Date(announcement.expiryDate).toLocaleDateString()}</span>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => setViewDetails(announcement)}
                    className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-teal-50 text-teal-700 text-sm font-medium rounded-lg hover:bg-teal-100 transition-colors"
                  >
                    <Eye size={14} /> View
                  </button>
                  <button
                    onClick={() => openModal(announcement)}
                    className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium rounded-lg transition-colors"
                  >
                    <Edit size={14} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(announcement.id)}
                    className="px-3 py-2 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-lg transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredAnnouncements.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl">
            <Megaphone size={64} className="mx-auto text-slate-300 mb-4" />
            <h3 className="text-xl font-semibold text-slate-600 mb-2">No announcements found</h3>
            <p className="text-slate-500">Try adjusting your filters or create a new announcement</p>
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center rounded-t-2xl">
              <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                {editingAnnouncement ? <Edit className="text-teal-600" size={24} /> : <Plus className="text-teal-600" size={24} />}
                {editingAnnouncement ? "Edit Announcement" : "Create New Announcement"}
              </h2>
              <button onClick={closeModal} className="text-slate-400 hover:text-slate-600 transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter announcement title"
                  className="w-full px-4 py-2.5 text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              {/* Content */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Content <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleChange}
                  placeholder="Enter announcement content"
                  rows={5}
                  className="w-full px-4 py-2.5 text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Cover Image (optional)
                </label>
                <div className="flex items-start gap-4">
                  {photoPreview && (
                    <div className="w-32 h-32 rounded-lg overflow-hidden border-2 border-teal-500 flex-shrink-0">
                      <img
                        src={photoPreview}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="w-full px-4 py-2.5 text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100"
                    />
                    <p className="text-xs text-slate-500 mt-1">Or enter a URL below</p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Image URL (optional)
                </label>
                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={(e) => {
                    handleChange(e);
                    setPhotoPreview(e.target.value);
                  }}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-4 py-2.5 text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              {/* Dates */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Expiry Date (optional)
                </label>
                <input
                  type="date"
                  name="expiryDate"
                  value={formData.expiryDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              {/* Author */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Author
                </label>
                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  placeholder="Author name"
                  className="w-full px-4 py-2.5 text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="sticky bottom-0 bg-slate-50 border-t border-slate-200 px-6 py-4 flex justify-end gap-3 rounded-b-2xl">
              <button
                onClick={closeModal}
                className="px-6 py-2.5 bg-white border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg transition-colors duration-200 shadow-sm"
              >
                {editingAnnouncement ? "Update Announcement" : "Create Announcement"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {viewDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center rounded-t-2xl">
              <h2 className="text-2xl font-bold text-slate-800">Announcement Details</h2>
              <button
                onClick={() => setViewDetails(null)}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              {viewDetails.image && (
                <img
                  src={viewDetails.image}
                  alt={viewDetails.title}
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
              )}

              <h3 className="text-2xl font-bold text-slate-800 mb-4">{viewDetails.title}</h3>
              
              <p className="text-slate-700 mb-6 whitespace-pre-wrap">{viewDetails.content}</p>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-slate-600">
                  <User size={16} className="text-slate-400" />
                  <span><strong>Author:</strong> {viewDetails.author}</span>
                </div>

                <div className="flex items-center gap-2 text-slate-600">
                  <Calendar size={16} className="text-slate-400" />
                  <span><strong>Created:</strong> {new Date(viewDetails.createdDate).toLocaleDateString()}</span>
                </div>

                {viewDetails.expiryDate && (
                  <div className="flex items-center gap-2 text-slate-600">
                    <AlertCircle size={16} className="text-slate-400" />
                    <span><strong>Expires:</strong> {new Date(viewDetails.expiryDate).toLocaleDateString()}</span>
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-4 mt-4 border-t border-slate-200">
                <button
                  onClick={() => setViewDetails(null)}
                  className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg transition-colors duration-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}