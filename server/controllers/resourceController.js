import EducationalResource from '../models/EducationalResource.js'

export async function getResources(req, res) {
  try {
    const resources = await EducationalResource.find()
    res.status(200).json({ success: true, data: resources })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export async function getResourceById(req, res) {
  try {
    const resource = await EducationalResource.findById(req.params.id)
    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found' })
    }
    res.status(200).json({ success: true, data: resource })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export async function searchWasteItem(req, res) {
  try {
    const item = req.query.item
    if (!item) {
      return res.status(400).json({ success: false, message: 'Waste item is required' })
    }
    const resource = await EducationalResource.findOne({
      type: 'waste-item',
      wasteItem: { $regex: `^${item}$`, $options: 'i' },
    })
    if (!resource) {
      return res.status(404).json({ success: false, message: 'No result found' })
    }
    res.status(200).json({ success: true, data: resource })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
