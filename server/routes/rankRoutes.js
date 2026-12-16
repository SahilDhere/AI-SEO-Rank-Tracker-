// import express from 'express'
// import auth from '../middleware/auth.js';
// import { addKeyword, deleteKeyword, getKeyword, getKeywords, refreshKeyword, toggleTracking } from '../controllers/rankController.js';

// const rankRouter = express.Router();

// rankRouter.post('/add', auth, addKeyword);
// rankRouter.get('/list', auth, getKeywords);
// // rankRouter.get('/list:id', auth, getKeyword);
// rankRouter.get('/:id', auth, getKeyword);
// rankRouter.post('/:id/refresh', auth, refreshKeyword);
// rankRouter.put('/:id/toggle', auth, toggleTracking);
// rankRouter.delete('/:id', auth, deleteKeyword);


// export default rankRouter;

// new feature

import express from 'express'
import auth from '../middleware/auth.js';
import { checkKeywordLimit } from '../middleware/usageLimit.js';
import { addKeyword, deleteKeyword, getKeyword, getKeywords, refreshKeyword, toggleAutoTrack } from "../controllers/rankController.js"

const rankRouter = express.Router();

rankRouter.post('/add', auth, checkKeywordLimit, addKeyword);
rankRouter.get('/list', auth, getKeywords);
rankRouter.get('/:id', auth, getKeyword);
rankRouter.post('/:id/refresh', auth, checkKeywordLimit, refreshKeyword);
rankRouter.put('/:id/auto-track', auth, toggleAutoTrack);
rankRouter.delete('/:id', auth, deleteKeyword);

export default rankRouter;