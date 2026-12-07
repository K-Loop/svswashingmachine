import { GALLERY_ITEMS } from '../data/siteData';

const ENQUIRIES_KEY = 'svs_chennai_enquiries_v1';
const PHOTOS_KEY = 'svs_chennai_gallery_v1';
const AUTH_KEY = 'svs_chennai_admin_auth_v1';
export const ADMIN_PIN = '97909';

export function getEnquiries() {
  try {
    const raw = localStorage.getItem(ENQUIRIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function addEnquiry(enquiry) {
  const current = getEnquiries();
  const next = [
    {
      id: `enq_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: enquiry.name,
      phone: enquiry.phone,
      location: enquiry.location,
      brand: enquiry.brand,
      problem: enquiry.problem,
      status: 'New',
      createdAt: new Date().toISOString(),
    },
    ...current,
  ];
  localStorage.setItem(ENQUIRIES_KEY, JSON.stringify(next));
  return next;
}

export function updateEnquiryStatus(id, status) {
  const next = getEnquiries().map((item) =>
    item.id === id ? { ...item, status } : item
  );
  localStorage.setItem(ENQUIRIES_KEY, JSON.stringify(next));
  return next;
}

export function deleteEnquiry(id) {
  const next = getEnquiries().filter((item) => item.id !== id);
  localStorage.setItem(ENQUIRIES_KEY, JSON.stringify(next));
  return next;
}

export function getGalleryPhotos() {
  try {
    const raw = localStorage.getItem(PHOTOS_KEY);
    if (!raw) {
      return GALLERY_ITEMS.map((item) => ({ ...item, visible: true }));
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return GALLERY_ITEMS.map((item) => ({ ...item, visible: true }));
    }
    return parsed;
  } catch {
    return GALLERY_ITEMS.map((item) => ({ ...item, visible: true }));
  }
}

export function getVisibleGalleryPhotos() {
  return getGalleryPhotos().filter((item) => item.visible !== false);
}

export function saveGalleryPhotos(photos) {
  localStorage.setItem(PHOTOS_KEY, JSON.stringify(photos));
  return photos;
}

export function addGalleryPhoto(photo) {
  const current = getGalleryPhotos();
  const next = [
    {
      id: `photo_${Date.now()}`,
      title: photo.title,
      category: photo.category,
      image: photo.image,
      width: photo.width || 640,
      height: photo.height || 480,
      alt: photo.alt || photo.title,
      description: photo.description || '',
      visible: true,
    },
    ...current,
  ];
  return saveGalleryPhotos(next);
}

export function updateGalleryPhoto(id, patch) {
  const next = getGalleryPhotos().map((item) =>
    item.id === id ? { ...item, ...patch } : item
  );
  return saveGalleryPhotos(next);
}

export function deleteGalleryPhoto(id) {
  const next = getGalleryPhotos().filter((item) => item.id !== id);
  return saveGalleryPhotos(next);
}

export function resetGalleryPhotos() {
  const defaults = GALLERY_ITEMS.map((item) => ({ ...item, visible: true }));
  localStorage.setItem(PHOTOS_KEY, JSON.stringify(defaults));
  return defaults;
}

export function isAdminAuthenticated() {
  try {
    return sessionStorage.getItem(AUTH_KEY) === 'true';
  } catch {
    return false;
  }
}

export function loginAdmin(pin) {
  if (pin.trim() === ADMIN_PIN) {
    sessionStorage.setItem(AUTH_KEY, 'true');
    return true;
  }
  return false;
}

export function logoutAdmin() {
  sessionStorage.removeItem(AUTH_KEY);
}
