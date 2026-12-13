import User from '../models/User.js'
import { createToken } from '../utils/token.js'

function sendAuthResponse(res, statusCode, user, message) {
  const token = createToken(user)

  res.status(statusCode).json({
    success: true,
    message,
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      ward: user.ward,
      role: user.role,
      createdAt: user.createdAt,
    },
  })
}

export async function registerUser(req, res, next) {
  try {
    const { name, email, password, phone, ward } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email, and password are required' })
    }

    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return res.status(409).json({ success: false, message: 'An account already exists with this email' })
    }

    const user = await User.create({
      name,
      email,
      password,
      phone,
      ward,
      role: 'user',
    })

    sendAuthResponse(res, 201, user, 'Registration successful')
  } catch (error) {
    next(error)
  }
}

export async function loginUser(req, res, next) {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' })
    }

    const user = await User.findOne({ email }).select('+password')

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' })
    }

    const passwordMatches = await user.comparePassword(password)

    if (!passwordMatches) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' })
    }

    sendAuthResponse(res, 200, user, 'Login successful')
  } catch (error) {
    next(error)
  }
}

export async function getCurrentUser(req, res) {
  res.json({
    success: true,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      phone: req.user.phone,
      ward: req.user.ward,
      role: req.user.role,
      createdAt: req.user.createdAt,
    },
  })
}
