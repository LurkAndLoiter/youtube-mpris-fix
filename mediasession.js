// YouTube's hover preview player registers its own media session handlers,
// leaving MPRIS play/pause bound to the preview after it is torn down.
// Route play/pause to the last video that played outside the preview.

const ms = navigator.mediaSession;
const setHandler = ms.setActionHandler.bind(ms);
let video = null;

// keep `video` updated to the last played non-preview video
document.addEventListener('play', e => {
  video = e.target.closest('#inline-preview-player') ? video : e.target;
}, true);

const fixed = {
  play: () => video?.play(),
  pause: () => video?.pause(),
};

// override the setActionHandler API so it always tries to call play/pause on `video` first
ms.setActionHandler = (action, fn) => setHandler(action, fixed[action] ?? fn);
