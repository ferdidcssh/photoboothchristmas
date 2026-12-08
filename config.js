// Settings for the photobooth. Edit this file, upload it again, and reload the page.
window.CONFIG = {
  // Photo shape. The frame.png must have exactly this ratio:
  //   '4:3'  = landscape 1440 x 1080   '16:9' = landscape 1920 x 1080   '3:4' = portrait 1080 x 1440
  orientation: '4:3',

  showGuide: true,       // dashed outline that helps line up the gift box (users can hide it in Setup)
  countdownSeconds: 3,   // 0 = take the photo immediately
  personCutout: true,    // true = the figure stands behind people (needs the mediapipe folder)
  autoAlign: false,      // true = follow the red gift box automatically

  // Position and size of the gift box in the frame (fractions of the photo).
  // Easiest way: adjust in Setup, then copy the values shown at the bottom of it.
  box: { x: 0.36, y: 0.08, size: 0.40 },

  // height = figure height as a multiple of the box height, gap = distance from the box (in box widths),
  // side = 1 for the right of the box, -1 for the left.
  figure: { height: 1.5, gap: 0.05, side: 1 }
};
