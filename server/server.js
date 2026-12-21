import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const { MONGO_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD, PORT = 5000 } = process.env;

const User = mongoose.model('User', new mongoose.Schema({
  name: String,
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, default: 'user' },
}));

const Car = mongoose.model('Car', new mongoose.Schema({
  brand: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: Number, required: true },
  price: { type: Number, required: true },
  km: { type: Number, default: 0 },
  description: { type: String, default: '', maxlength: 2000 },
  images: { type: [String], validate: [(a) => a.length <= 6, 'Maximum 6 images'] }, // base64 data URLs
}, { timestamps: true }));

const app = express();
app.use(cors());
app.use(express.json({ limit: '8mb' }));

const session = (u) => ({
  token: jwt.sign({ id: u._id, role: u.role }, JWT_SECRET, { expiresIn: '7d' }),
  user: { name: u.name, role: u.role },
});

const admin = (req, res, next) => {
  try {
    const data = jwt.verify(req.headers.authorization?.split(' ')[1], JWT_SECRET);
    if (data.role === 'admin') return next();
  } catch { /* invalid token */ }
  res.status(401).json({ message: 'Admin access only' });
};

app.post('/api/auth/signup', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 6)
    return res.status(400).json({ message: 'Fill all fields (password: 6+ characters)' });
  if (await User.exists({ email: String(email).toLowerCase() }))
    return res.status(400).json({ message: 'Email already used' });
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  res.status(201).json(session(user));
});

app.post('/api/auth/signin', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email).toLowerCase() });
  if (!user || !(await bcrypt.compare(String(password), user.password)))
    return res.status(400).json({ message: 'Wrong email or password' });
  res.json(session(user));
});

// List: first image only, to keep the response light
app.get('/api/cars', async (req, res) => {
  const q = String(req.query.q || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = new RegExp(q, 'i');
  res.json(await Car.find({ $or: [{ brand: match }, { model: match }] }, { images: { $slice: 1 } }).sort('-createdAt'));
});

app.get('/api/cars/:id', async (req, res) => {
  const car = await Car.findById(req.params.id);
  if (!car) return res.status(404).json({ message: 'Car not found' });
  res.json(car);
});

app.post('/api/admin/cars', admin, async (req, res) => res.status(201).json(await Car.create(req.body)));
app.put('/api/admin/cars/:id', admin, async (req, res) =>
  res.json(await Car.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })));
app.delete('/api/admin/cars/:id', admin, async (req, res) => {
  await Car.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

app.use((err, req, res, next) => res.status(400).json({ message: err.message }));

await mongoose.connect(MONGO_URI);
if (!(await User.exists({ email: ADMIN_EMAIL.toLowerCase() })))
  await User.create({ name: 'Admin', email: ADMIN_EMAIL, password: await bcrypt.hash(ADMIN_PASSWORD, 10), role: 'admin' });
app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
