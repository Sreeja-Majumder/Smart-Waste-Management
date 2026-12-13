import multer from 'multer'
import path from 'path'

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'server/uploads/')
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9) + path.extname(file.originalname)
    cb(null, uniqueName)
  },
})

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png/
  const extensionOk = allowedTypes.test(path.extname(file.originalname).toLowerCase())
  const mimeOk = allowedTypes.test(file.mimetype)

  if (extensionOk && mimeOk) {
    cb(null, true)
  } else {
    cb(new Error('Only JPG, JPEG, and PNG images are allowed'))
  }
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
})

export default upload
