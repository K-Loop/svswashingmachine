import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaLock,
  FaSignOutAlt,
  FaClipboardList,
  FaImages,
  FaPhoneAlt,
  FaWhatsapp,
  FaTrash,
  FaPlus,
  FaEye,
  FaEyeSlash,
  FaEdit,
  FaCheck,
  FaTimes,
  FaUndo,
  FaSearch,
  FaMapMarkerAlt,
  FaUpload,
  FaExternalLinkAlt,
} from 'react-icons/fa';
import PageSEO from '../components/PageSEO';
import { getWhatsAppUrl } from '../data/siteData';
import {
  ADMIN_PIN,
  getEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
  getGalleryPhotos,
  addGalleryPhoto,
  updateGalleryPhoto,
  deleteGalleryPhoto,
  resetGalleryPhotos,
  isAdminAuthenticated,
  loginAdmin,
  logoutAdmin,
} from '../utils/storage';

const STATUS_OPTIONS = ['New', 'In Progress', 'Completed', 'Cancelled'];
const PHOTO_CATEGORIES = ['Drum Cleaning', 'Motor & Tub Repair', 'Control Panel', 'Top-Load Service'];

const STATUS_STYLES = {
  New: 'bg-sky-100 text-[#1464d8] border-sky-200',
  'In Progress': 'bg-amber-100 text-amber-800 border-amber-200',
  Completed: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  Cancelled: 'bg-slate-100 text-slate-600 border-slate-200',
};

function compressImageToWebP(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 800;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/webp', 0.82);
        resolve({ dataUrl, width, height });
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function Admin() {
  const [authed, setAuthed] = useState(() => isAdminAuthenticated());
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState('');

  const [activeTab, setActiveTab] = useState('enquiries');
  const [enquiries, setEnquiries] = useState(() => getEnquiries());
  const [photos, setPhotos] = useState(() => getGalleryPhotos());

  // Enquiry filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Photo add/edit state
  const [showAddPhoto, setShowAddPhoto] = useState(false);
  const [newPhoto, setNewPhoto] = useState({
    title: '',
    category: 'Drum Cleaning',
    image: '',
    description: '',
    width: 640,
    height: 480,
  });
  const [photoError, setPhotoError] = useState('');
  const [editingPhotoId, setEditingPhotoId] = useState(null);
  const [editDraft, setEditDraft] = useState({ title: '', category: '', description: '' });

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginAdmin(pin)) {
      setAuthed(true);
      setPinError('');
      setEnquiries(getEnquiries());
      setPhotos(getGalleryPhotos());
    } else {
      setPinError('Incorrect PIN. Please try again.');
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    setAuthed(false);
    setPin('');
  };

  const handleStatusChange = (id, status) => {
    setEnquiries(updateEnquiryStatus(id, status));
  };

  const handleDeleteEnquiry = (id) => {
    setEnquiries(deleteEnquiry(id));
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError('');
    try {
      const { dataUrl, width, height } = await compressImageToWebP(file);
      setNewPhoto((prev) => ({ ...prev, image: dataUrl, width, height }));
    } catch {
      setPhotoError('Could not process that image file. Please try a JPG, PNG, or WebP.');
    }
  };

  const handleAddPhotoSubmit = (e) => {
    e.preventDefault();
    if (!newPhoto.title.trim()) {
      setPhotoError('Please enter a photo title.');
      return;
    }
    if (!newPhoto.image.trim()) {
      setPhotoError('Please upload an image file or enter an image URL.');
      return;
    }
    const updated = addGalleryPhoto({
      ...newPhoto,
      title: newPhoto.title.trim(),
      description: newPhoto.description.trim() || 'Washing machine service work in Chennai.',
    });
    setPhotos(updated);
    setNewPhoto({
      title: '',
      category: 'Drum Cleaning',
      image: '',
      description: '',
      width: 640,
      height: 480,
    });
    setPhotoError('');
    setShowAddPhoto(false);
  };

  const startEditPhoto = (photo) => {
    setEditingPhotoId(photo.id);
    setEditDraft({
      title: photo.title,
      category: photo.category,
      description: photo.description || '',
    });
  };

  const saveEditPhoto = (id) => {
    if (!editDraft.title.trim()) return;
    setPhotos(
      updateGalleryPhoto(id, {
        title: editDraft.title.trim(),
        category: editDraft.category,
        description: editDraft.description.trim(),
      })
    );
    setEditingPhotoId(null);
  };

  const togglePhotoVisibility = (photo) => {
    setPhotos(updateGalleryPhoto(photo.id, { visible: photo.visible === false }));
  };

  const handleDeletePhoto = (id) => {
    setPhotos(deleteGalleryPhoto(id));
  };

  const handleResetPhotos = () => {
    setPhotos(resetGalleryPhotos());
  };

  const filteredEnquiries = enquiries.filter((item) => {
    const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.phone.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      item.brand.toLowerCase().includes(q) ||
      item.problem.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const newCount = enquiries.filter((e) => e.status === 'New').length;
  const completedCount = enquiries.filter((e) => e.status === 'Completed').length;
  const visiblePhotoCount = photos.filter((p) => p.visible !== false).length;

  if (!authed) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 py-14">
        <PageSEO
          title="Admin Dashboard Login | Chennai SVS Service"
          description="Admin portal for managing service enquiries and gallery photos."
        />
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-white rounded-3xl p-8 border border-sky-100 card-shadow"
        >
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#06142e] to-[#1464d8] text-[#24c1ff] flex items-center justify-center mx-auto mb-5 shadow-lg">
            <FaLock className="text-2xl" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#0b1f3a] text-center mb-1">
            Admin Dashboard
          </h1>
          <p className="text-sm text-slate-500 text-center mb-6">
            Enter your admin PIN to manage service enquiries and website gallery photos.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-pin" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Admin PIN
              </label>
              <input
                id="admin-pin"
                type="password"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  setPinError('');
                }}
                placeholder="Enter PIN (default: 97909)"
                className="w-full px-4 py-3 rounded-xl border border-sky-200 bg-[#f8fbff] text-sm font-semibold focus:outline-none focus:border-[#1464d8] focus:ring-2 focus:ring-[#24c1ff]/30"
              />
              {pinError && <p className="mt-1.5 text-xs font-semibold text-rose-600">{pinError}</p>}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#1464d8] to-[#0ea5e9] text-white font-extrabold text-sm shadow-lg hover:brightness-110 transition-all cursor-pointer"
            >
              Unlock Dashboard
            </button>

            <button
              type="button"
              onClick={() => {
                loginAdmin(ADMIN_PIN);
                setAuthed(true);
                setEnquiries(getEnquiries());
                setPhotos(getGalleryPhotos());
              }}
              className="w-full py-2.5 rounded-xl bg-[#eef5ff] text-[#1464d8] font-bold text-xs hover:bg-sky-100 transition-colors cursor-pointer"
            >
              Quick Demo Unlock (PIN: {ADMIN_PIN})
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh]">
      <PageSEO
        title="Admin Dashboard | Chennai SVS Service"
        description="Manage customer service enquiries and website gallery photos for Chennai SVS Service."
      />

      {/* Top Admin Header */}
      <section className="bg-gradient-to-r from-[#051635] via-[#0a244d] to-[#1464d8] text-white py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#24c1ff]">
              Chennai SVS Service • Management Portal
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">Admin Dashboard</h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors"
            >
              <FaExternalLinkAlt className="text-[11px]" />
              <span>View Live Gallery</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500 text-white border border-rose-400/30 text-xs font-bold transition-colors cursor-pointer"
            >
              <FaSignOutAlt />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-sky-100 card-shadow">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Total Enquiries
            </div>
            <div className="text-3xl font-extrabold text-[#0b1f3a] mt-1">{enquiries.length}</div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-sky-100 card-shadow">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              New Requests
            </div>
            <div className="text-3xl font-extrabold text-[#1464d8] mt-1">{newCount}</div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-sky-100 card-shadow">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Completed Jobs
            </div>
            <div className="text-3xl font-extrabold text-emerald-600 mt-1">{completedCount}</div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-sky-100 card-shadow">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Live Website Photos
            </div>
            <div className="text-3xl font-extrabold text-[#0b1f3a] mt-1">
              {visiblePhotoCount} <span className="text-sm font-semibold text-slate-400">/ {photos.length}</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-3 border-b border-sky-200 pb-4">
          <button
            type="button"
            onClick={() => setActiveTab('enquiries')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'enquiries'
                ? 'bg-[#1464d8] text-white shadow-md'
                : 'bg-white text-[#0b1f3a] border border-sky-200 hover:border-[#1464d8]'
            }`}
          >
            <FaClipboardList />
            <span>Enquiry Submissions ({enquiries.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('photos')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'photos'
                ? 'bg-[#1464d8] text-white shadow-md'
                : 'bg-white text-[#0b1f3a] border border-sky-200 hover:border-[#1464d8]'
            }`}
          >
            <FaImages />
            <span>Website Photo Management ({photos.length})</span>
          </button>
        </div>

        {/* TAB 1: ENQUIRY SUBMISSIONS */}
        {activeTab === 'enquiries' && (
          <div className="space-y-5">
            {/* Search & Status Filters */}
            <div className="flex flex-col sm:flex-row gap-3 justify-between">
              <div className="relative flex-1 max-w-md">
                <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, phone, area, brand, or issue..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sky-200 bg-white text-sm focus:outline-none focus:border-[#1464d8]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {['All', ...STATUS_OPTIONS].map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      statusFilter === status
                        ? 'bg-[#0a244d] text-white'
                        : 'bg-white text-slate-600 border border-sky-200 hover:border-[#1464d8]'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {filteredEnquiries.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 border border-sky-100 text-center card-shadow">
                <FaClipboardList className="text-4xl text-sky-300 mx-auto mb-3" />
                <h2 className="text-lg font-extrabold text-[#0b1f3a] mb-1">
                  No Enquiry Submissions Yet
                </h2>
                <p className="text-sm text-slate-500 max-w-md mx-auto mb-5">
                  When customers submit the service booking form on the Contact page, their details
                  appear here automatically.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1464d8] text-white font-bold text-sm hover:brightness-110"
                >
                  Open Service Enquiry Form
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {filteredEnquiries.map((item) => {
                  const replyMsg = `Hello ${item.name}, this is Chennai SVS Service regarding your ${item.brand} washing machine service request in ${item.location}.`;
                  return (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl p-5 border border-sky-100 card-shadow flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-lg font-extrabold text-[#0b1f3a]">{item.name}</h3>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                              STATUS_STYLES[item.status] || STATUS_STYLES.New
                            }`}
                          >
                            {item.status}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#eef5ff] text-[#1464d8] text-[11px] font-bold">
                            {item.brand}
                          </span>
                          <span className="text-xs text-slate-400">
                            {new Date(item.createdAt).toLocaleString('en-IN', {
                              dateStyle: 'medium',
                              timeStyle: 'short',
                            })}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600">
                          <span className="inline-flex items-center gap-1.5">
                            <FaPhoneAlt className="text-[#1464d8]" />
                            {item.phone}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <FaMapMarkerAlt className="text-[#1464d8]" />
                            {item.location}
                          </span>
                        </div>

                        <p className="text-sm text-slate-700 bg-[#f8fbff] rounded-xl p-3 border border-sky-100 mt-2">
                          {item.problem}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <select
                          aria-label={`Status for ${item.name}`}
                          value={item.status}
                          onChange={(e) => handleStatusChange(item.id, e.target.value)}
                          className="px-3 py-2 rounded-xl border border-sky-200 bg-[#f8fbff] text-xs font-bold text-[#0b1f3a] focus:outline-none focus:border-[#1464d8]"
                        >
                          {STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>

                        <a
                          href={`tel:${item.phone}`}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#eef5ff] hover:bg-[#1464d8] text-[#1464d8] hover:text-white text-xs font-bold transition-colors"
                        >
                          <FaPhoneAlt />
                          <span>Call</span>
                        </a>

                        <a
                          href={getWhatsAppUrl(replyMsg)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition-colors"
                        >
                          <FaWhatsapp />
                          <span>Reply</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => handleDeleteEnquiry(item.id)}
                          aria-label={`Delete enquiry from ${item.name}`}
                          className="p-2.5 rounded-xl bg-rose-50 hover:bg-rose-500 text-rose-600 hover:text-white transition-colors cursor-pointer"
                        >
                          <FaTrash className="text-xs" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PHOTO MANAGEMENT */}
        {activeTab === 'photos' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold text-[#0b1f3a]">
                  Website Gallery Photos
                </h2>
                <p className="text-xs text-slate-500">
                  Add, edit, hide, or remove service photos displayed on the Home and Gallery pages.
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleResetPhotos}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-sky-200 text-slate-700 hover:border-[#1464d8] text-xs font-bold transition-colors cursor-pointer"
                >
                  <FaUndo />
                  <span>Reset Defaults</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddPhoto((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#1464d8] to-[#0ea5e9] text-white text-xs font-extrabold shadow-md hover:brightness-110 transition-all cursor-pointer"
                >
                  <FaPlus />
                  <span>Add New Photo</span>
                </button>
              </div>
            </div>

            {/* Add New Photo Panel */}
            <AnimatePresence>
              {showAddPhoto && (
                <motion.form
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  onSubmit={handleAddPhotoSubmit}
                  className="overflow-hidden bg-white rounded-3xl p-6 border border-sky-200 card-shadow space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-extrabold text-[#0b1f3a]">Add Service Photo</h3>
                    <button
                      type="button"
                      onClick={() => setShowAddPhoto(false)}
                      className="text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      <FaTimes />
                    </button>
                  </div>

                  {photoError && (
                    <p className="text-xs font-semibold text-rose-600 bg-rose-50 px-3 py-2 rounded-xl">
                      {photoError}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Photo Title *
                      </label>
                      <input
                        type="text"
                        value={newPhoto.title}
                        onChange={(e) => setNewPhoto((p) => ({ ...p, title: e.target.value }))}
                        placeholder="e.g. LG Front-Load Drum Cleaning"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-sky-200 bg-[#f8fbff] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Category
                      </label>
                      <select
                        value={newPhoto.category}
                        onChange={(e) => setNewPhoto((p) => ({ ...p, category: e.target.value }))}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-sky-200 bg-[#f8fbff] text-sm font-semibold"
                      >
                        {PHOTO_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Upload Photo (auto-optimized to WebP)
                      </label>
                      <label className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border-2 border-dashed border-sky-300 bg-[#f4f8ff] text-[#1464d8] text-xs font-bold cursor-pointer hover:bg-sky-100/60 transition-colors">
                        <FaUpload />
                        <span>Choose Image File</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Or Image URL / Path
                      </label>
                      <input
                        type="text"
                        value={newPhoto.image.startsWith('data:') ? 'Uploaded WebP Image Ready' : newPhoto.image}
                        onChange={(e) => setNewPhoto((p) => ({ ...p, image: e.target.value }))}
                        placeholder="/images/gallery/..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-sky-200 bg-[#f8fbff] text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Description
                    </label>
                    <input
                      type="text"
                      value={newPhoto.description}
                      onChange={(e) => setNewPhoto((p) => ({ ...p, description: e.target.value }))}
                      placeholder="Short description of the repair work..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-sky-200 bg-[#f8fbff] text-sm"
                    />
                  </div>

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddPhoto(false)}
                      className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-[#1464d8] text-white text-xs font-extrabold cursor-pointer"
                    >
                      Save to Gallery
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Existing Photos Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {photos.map((photo) => {
                const isEditing = editingPhotoId === photo.id;
                const isHidden = photo.visible === false;

                return (
                  <div
                    key={photo.id}
                    className={`bg-white rounded-2xl overflow-hidden border card-shadow flex flex-col justify-between transition-opacity ${
                      isHidden ? 'border-slate-200 opacity-65' : 'border-sky-100'
                    }`}
                  >
                    <div>
                      <div className="relative aspect-[4/3] bg-slate-900 overflow-hidden">
                        <img
                          src={photo.image}
                          alt={photo.alt || photo.title}
                          className="w-full h-full object-cover"
                        />
                        <span
                          className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                            isHidden
                              ? 'bg-slate-800/85 text-slate-200'
                              : 'bg-emerald-500/90 text-white'
                          }`}
                        >
                          {isHidden ? 'Hidden' : 'Live on Site'}
                        </span>
                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#041026]/80 text-[#24c1ff] text-[11px] font-bold">
                          {photo.category}
                        </span>
                      </div>

                      <div className="p-4">
                        {isEditing ? (
                          <div className="space-y-2.5">
                            <input
                              type="text"
                              value={editDraft.title}
                              onChange={(e) =>
                                setEditDraft((d) => ({ ...d, title: e.target.value }))
                              }
                              className="w-full px-3 py-1.5 rounded-lg border border-sky-300 text-sm font-bold"
                            />
                            <select
                              value={editDraft.category}
                              onChange={(e) =>
                                setEditDraft((d) => ({ ...d, category: e.target.value }))
                              }
                              className="w-full px-3 py-1.5 rounded-lg border border-sky-300 text-xs font-semibold"
                            >
                              {PHOTO_CATEGORIES.map((c) => (
                                <option key={c} value={c}>
                                  {c}
                                </option>
                              ))}
                            </select>
                            <textarea
                              rows="2"
                              value={editDraft.description}
                              onChange={(e) =>
                                setEditDraft((d) => ({ ...d, description: e.target.value }))
                              }
                              className="w-full px-3 py-1.5 rounded-lg border border-sky-300 text-xs"
                            />
                          </div>
                        ) : (
                          <>
                            <h3 className="font-extrabold text-[#0b1f3a] text-base mb-1">
                              {photo.title}
                            </h3>
                            <p className="text-xs text-slate-600 line-clamp-2">
                              {photo.description}
                            </p>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="px-4 py-3 bg-[#f8fbff] border-t border-sky-100 flex items-center justify-between gap-2">
                      {isEditing ? (
                        <>
                          <button
                            type="button"
                            onClick={() => saveEditPhoto(photo.id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                          >
                            <FaCheck /> Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingPhotoId(null)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                          >
                            <FaTimes /> Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => togglePhotoVisibility(photo)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-sky-200 text-xs font-bold text-[#0b1f3a] hover:border-[#1464d8] cursor-pointer"
                          >
                            {isHidden ? <FaEye /> : <FaEyeSlash />}
                            <span>{isHidden ? 'Show' : 'Hide'}</span>
                          </button>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => startEditPhoto(photo)}
                              aria-label={`Edit ${photo.title}`}
                              className="p-2 rounded-lg bg-white border border-sky-200 text-[#1464d8] hover:bg-[#1464d8] hover:text-white transition-colors cursor-pointer"
                            >
                              <FaEdit className="text-xs" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeletePhoto(photo.id)}
                              aria-label={`Delete ${photo.title}`}
                              className="p-2 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
                            >
                              <FaTrash className="text-xs" />
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
