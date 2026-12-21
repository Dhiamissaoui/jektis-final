import { useState } from 'react';

const empty = { brand: '', model: '', year: '', price: '', km: '', description: '', images: [] };
const labels = { brand: 'Brand', model: 'Model', year: 'Year', price: 'Price (TND)', km: 'Mileage (km)' };

// Resize to max 1000px and convert to a JPEG data URL
async function toDataUrl(file) {
  const img = await createImageBitmap(file);
  const scale = Math.min(1, 1000 / Math.max(img.width, img.height));
  const canvas = document.createElement('canvas');
  canvas.width = img.width * scale;
  canvas.height = img.height * scale;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.8);
}

export default function CarForm({ car, onSave, onCancel }) {
  const [form, setForm] = useState(() =>
    Object.fromEntries(Object.keys(empty).map((k) => [k, car?.[k] ?? empty[k]])));
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const change = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const addImages = async (e) => {
    const files = [...e.target.files];
    e.target.value = '';
    if (form.images.length + files.length > 6) return setError('Maximum 6 images');
    setBusy(true);
    try {
      const added = await Promise.all(files.map(toDataUrl));
      setForm((f) => ({ ...f, images: [...f.images, ...added] }));
      setError('');
    } catch {
      setError('Could not read this image. Use a JPG, PNG or WebP file.');
    }
    setBusy(false);
  };
  const removeImage = (i) => setForm((f) => ({ ...f, images: f.images.filter((_, n) => n !== i) }));

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await onSave(form);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <form className="car-form animate-up" onSubmit={submit}>
      <h2 className="col-span-full">{car ? 'Edit car' : 'Add a car'}</h2>
      {Object.entries(labels).map(([k, label]) => (
        <label key={k} className="field">{label}
          <input value={form[k]} min="0" onChange={change(k)} required={k !== 'km'}
            type={['year', 'price', 'km'].includes(k) ? 'number' : 'text'} />
        </label>
      ))}
      <label className="field col-span-full">Description
        <textarea rows="4" maxLength="2000" value={form.description} onChange={change('description')} />
      </label>
      <label className="field col-span-full">Photos ({form.images.length} of 6)
        <input type="file" accept="image/*" multiple onChange={addImages} />
      </label>
      <div className="thumbs">
        {form.images.map((src, i) => (
          <div key={i}>
            <img src={src} alt={`Photo ${i + 1}`} />
            <button type="button" className="ghost" onClick={() => removeImage(i)}>Delete</button>
          </div>
        ))}
      </div>
      {error && <p className="error col-span-full">{error}</p>}
      <button className="btn" disabled={busy}>{busy ? 'Please wait...' : car ? 'Save changes' : 'Add car'}</button>
      <button type="button" className="ghost" onClick={onCancel}>Cancel</button>
    </form>
  );
}