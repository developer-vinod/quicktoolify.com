// Centralized HilltopAds zone sources — edit these values with exact snippets from Hilltop dashboard
export const HILLTOP_ZONES = {
  // Popunder (example from existing code)
  popunderSrc: '//physicaldad.com/cRD.9s6QbK2h5wl-SDWFQM9jNOzNIky/M_TjEf5PNkyN0X3DMyjVIIx/MajGA/xE',

  // In-page push / multi-tag sources
  inpagePushSrc: '//untimely-hello.com/b.X-V/szdBG/1D0GYRWIcb/Ce/mE9/urZMU/1-kcPnTiYpzkODDAg4uNbGYstpNDjkMU4SMgD/g/3HNmwv',
  banner7221221Src: '//untimely-hello.com/bPX.VLs/dIGwln0iYKW/cv/geEm/9/u/Z-U/l/k/PGTTtcEyQMbj/ETyPMsjrE/tVNGzMiXyWMrTmIOywNZQu',
  bannerMultiSrc: '//untimely-hello.com/bbX.V/s/ddGClHgYOWPch/veEm/9/uQZBUwlHkuPITOYozwNUzwgM5/OkDpYRtwN/jfMH3-0/Dxkq4NNSwa',

  // VAST direct URL used by VideoAdPlayer (replace with the exact URL from Hilltop if different)
  vastUrl: 'https://physicaldad.com/d.m/FGzwd-G/NMvHZYGBUw/ne-mL9IueZWUdlqkwPzTZcGyEM/j/IZyvOvTxcKt-NKz/IwyxMHj/M/w/M/Qh',

  // Video direct script fallback
  videoDirectSrc: '//untimely-hello.com/b.XMV/s/dtG/lu0GY/Wxcm/heEm/9/uMZrUQlhkuPNTJYSzaN/zygz5aOJTwYNtbNsjTMv3sOLDEk_5gNnwk'
};

export default HILLTOP_ZONES;

// Example Adstera/third-party snippet configuration
// Centralized ad placements (Adstera / Monetag / other snippets)
export const AD_PLACEMENTS = {
  socialBar: {
    // Social Bar (floating)
    inline: "",
    script: 'https://verticallysaturate.com/24/2e/76/242e76d3d6b9a9a791d9ca9fdffce128.js'
  },
  vignette: {
    // Vignette Banner — provided snippet creates and appends script
    inline: "(function(s){s.dataset.zone='9221950',s.src='https://n6wxm.com/vignette.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))"
  },
  inpagePush: {
    inline: "(function(s){s.dataset.zone='9221959',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))"
  },
  nativeBanner: {
    script: 'https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js',
    containerId: 'container-62a04801372140a106e46c78da1dbbcd'
  },
  bannerDesktop: {
    key: '4f22110b23539aa8545bdc4af62dbe47',
    format: 'iframe',
    width: 728,
    height: 90,
    script: 'https://verticallysaturate.com/4f22110b23539aa8545bdc4af62dbe47/invoke.js'
  },
  bannerMobile: {
    key: 'c58ef0fd279e9400f9a596e69bc83225',
    format: 'iframe',
    width: 320,
    height: 50,
    script: 'https://verticallysaturate.com/c58ef0fd279e9400f9a596e69bc83225/invoke.js'
  },
  stickySidebar: {
    key: 'a3ca3f48e5849a4068fb64286f5619be',
    format: 'iframe',
    width: 160,
    height: 300,
    script: 'https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js'
  },
  onclickPopunder: {
    script: 'https://verticallysaturate.com/1c/0a/bd/1c0abda07f934dd231e21613cdbe9113.js'
  }
};
