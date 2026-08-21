import React, { useState } from 'react';
import { useFamily } from '../../store/FamilyContext';

interface UploadPhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultAlbumId?: string;
}

const SAMPLE_PHOTO_PRESETS = [
  'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1565893089337-4680bbb1f34e?w=600&h=600&fit=crop',
  'https://images.unsplash.com/photo-1528569937393-ee892b976859?w=600&h=600&fit=crop',
];

export const UploadPhotoModal: React.FC<UploadPhotoModalProps> = ({
  isOpen,
  onClose,
  defaultAlbumId,
}) => {
  const { photoAlbums, people, uploadPhoto, addPhotoAlbum } = useFamily();

  const [selectedAlbumId, setSelectedAlbumId] = useState(defaultAlbumId || photoAlbums[0]?.id || 'new');
  const [newAlbumTitle, setNewAlbumTitle] = useState('');
  const [photoUrl, setPhotoUrl] = useState(SAMPLE_PHOTO_PRESETS[0]);
  const [caption, setCaption] = useState('');
  const [taggedIds, setTaggedIds] = useState<string[]>([]);
  const [stripExif, setStripExif] = useState(true);

  if (!isOpen) return null;

  const toggleTagPerson = (id: string) => {
    if (taggedIds.includes(id)) {
      setTaggedIds(taggedIds.filter((tid) => tid !== id));
    } else {
      setTaggedIds([...taggedIds, id]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let targetAlbumId = selectedAlbumId;
    if (selectedAlbumId === 'new') {
      const albumTitle = newAlbumTitle.trim() || 'Family Moments';
      addPhotoAlbum(albumTitle, 'Treasured family collection', photoUrl);
      targetAlbumId = photoAlbums[0]?.id || 'p1';
    }

    uploadPhoto(targetAlbumId, photoUrl, caption.trim(), taggedIds);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div
        className="w-full max-w-[360px] bg-[#FFFBF5] rounded-[32px] overflow-hidden flex flex-col shadow-2xl"
        style={{ boxShadow: '0 20px 60px rgba(61,35,20,0.3)' }}
      >
        <div className="px-6 py-4 bg-[#FFE2C8] flex items-center justify-between border-b border-[#FFD0B0]">
          <h2 className="font-display text-lg text-brown">Add Family Photo</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-brown text-sm font-bold active:scale-90"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          {/* Photo Preview Selector */}
          <div>
            <label className="font-bold text-brown block mb-1.5">Select Photo</label>
            <div className="relative rounded-2xl overflow-hidden aspect-video bg-black/5 border border-[#FFE2C8] mb-2">
              <img src={photoUrl} alt="Preview" className="w-full h-full object-cover" />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {SAMPLE_PHOTO_PRESETS.map((url, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => setPhotoUrl(url)}
                  className={`w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border-2 ${
                    photoUrl === url ? 'border-coral shadow-sm' : 'border-transparent opacity-60'
                  }`}
                >
                  <img src={url} alt="Option" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Album Selection */}
          <div>
            <label className="font-bold text-brown block mb-1">Destination Album</label>
            <select
              value={selectedAlbumId}
              onChange={(e) => setSelectedAlbumId(e.target.value)}
              className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown font-semibold outline-none focus:border-coral"
            >
              {photoAlbums.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.title} ({a.count} photos)
                </option>
              ))}
              <option value="new">+ Create New Album...</option>
            </select>
          </div>

          {selectedAlbumId === 'new' && (
            <div>
              <label className="font-bold text-brown block mb-1">New Album Title</label>
              <input
                type="text"
                required
                value={newAlbumTitle}
                onChange={(e) => setNewAlbumTitle(e.target.value)}
                placeholder="e.g. Holidays 2024"
                className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown font-semibold outline-none"
              />
            </div>
          )}

          {/* Caption */}
          <div>
            <label className="font-bold text-brown block mb-1">Caption / Story</label>
            <input
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="e.g. Afternoon in the garden"
              className="w-full rounded-xl p-2.5 bg-white border border-[#FFE2C8] text-brown font-semibold outline-none focus:border-coral"
            />
          </div>

          {/* Tag People */}
          <div>
            <label className="font-bold text-brown block mb-1">Tag Relatives in Photo</label>
            <div className="flex gap-1.5 flex-wrap max-h-20 overflow-y-auto">
              {people.map((p) => {
                const isTagged = taggedIds.includes(p.id);
                return (
                  <button
                    type="button"
                    key={p.id}
                    onClick={() => toggleTagPerson(p.id)}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isTagged ? 'bg-sky text-white' : 'bg-white border border-[#FFE2C8] text-muted'
                    }`}
                  >
                    {p.preferredName || p.firstName} {isTagged ? '✓' : '+'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Privacy EXIF Scrubbing */}
          <label className="flex items-center gap-2 p-2 bg-[#E8F9F0] rounded-xl border border-[#95D5B2] cursor-pointer">
            <input
              type="checkbox"
              checked={stripExif}
              onChange={(e) => setStripExif(e.target.checked)}
              className="rounded text-mint focus:ring-0"
            />
            <span className="text-[11px] font-bold text-[#2D6A4F]">
              Strip GPS Location from EXIF (Privacy Guard)
            </span>
          </label>

          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-2xl font-bold text-muted bg-[#FFF0EB] active:scale-95"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 rounded-2xl font-bold text-white shadow-md active:scale-95"
              style={{ background: 'linear-gradient(135deg, #FF7B54, #FFAA33)' }}
            >
              Save Photo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
