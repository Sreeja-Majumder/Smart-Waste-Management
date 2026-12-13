import { createWorker as createWorkerStore, deleteWorker as deleteWorkerStore, listWorkers, updateWorker as updateWorkerStore } from '../utils/dataStore.js';

export const getWorkers = async (req, res, next) => {
  try {
    const { search = '', area, status, page = 1, limit = 10 } = req.query;
    const result = await listWorkers({ search, area, status, page, limit });
    res.status(200).json({ success: true, message: 'Workers fetched', data: result });
  } catch (error) {
    next(error);
  }
};

export const createWorker = async (req, res, next) => {
  try {
    const worker = await createWorkerStore(req.body);
    res.status(201).json({ success: true, message: 'Worker created', data: worker });
  } catch (error) {
    next(error);
  }
};

export const updateWorker = async (req, res, next) => {
  try {
    const worker = await updateWorkerStore(req.params.id, req.body);
    if (!worker) return res.status(404).json({ success: false, message: 'Worker not found', errors: [] });
    res.status(200).json({ success: true, message: 'Worker updated', data: worker });
  } catch (error) {
    next(error);
  }
};

export const deleteWorker = async (req, res, next) => {
  try {
    const worker = await deleteWorkerStore(req.params.id);
    if (!worker) return res.status(404).json({ success: false, message: 'Worker not found', errors: [] });
    res.status(200).json({ success: true, message: 'Worker deleted', data: {} });
  } catch (error) {
    next(error);
  }
};
