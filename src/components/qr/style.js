export const DEFAULTS = { dark: '#0f172a', light: '#ffffff', dots: 'square', corners: 'square', level: 'M', size: 1024, margin: 4, logo: '' }

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
export const contrast = (dark, light) => (luminance(light) + 0.05) / (luminance(dark) + 0.05)

// margin is in modules (the small squares), so convert it to pixels for this code.
export function qrOptions(text, s) {
  const data = String.fromCharCode(...new TextEncoder().encode(text)) // keeps non-English characters intact
  const level = s.logo ? 'H' : s.level
  return {
    width: s.size, height: s.size, data, type: 'svg', image: s.logo || undefined,
    qrOptions: { errorCorrectionLevel: level },
    dotsOptions: { color: s.dark, type: s.dots },
    cornersSquareOptions: { color: s.dark, type: s.corners },
    cornersDotOptions: { color: s.dark, type: s.corners === 'square' ? 'square' : 'dot' },
    backgroundOptions: { color: s.light },
    imageOptions: { imageSize: 0.3, margin: 6, hideBackgroundDots: true },
    margin: Math.round((s.margin * s.size) / (moduleCount(data, level) + s.margin * 2)),
  }
}

// Smallest QR version that fits the data (byte mode capacities per version).
const CAPACITY = {
  L: [17,32,53,78,106,134,154,192,230,271,321,367,425,458,520,586,644,718,792,858,929,1003,1091,1171,1273,1367,1465,1528,1628,1732,1840,1952,2068,2188,2303,2431,2563,2699,2809,2953],
  M: [14,26,42,62,84,106,122,152,180,213,251,287,331,362,412,450,504,560,624,666,711,779,857,911,997,1059,1125,1190,1264,1370,1452,1538,1628,1722,1809,1911,1989,2099,2213,2331],
  Q: [11,20,32,46,60,74,86,108,130,151,177,203,241,258,292,322,364,394,442,482,509,565,611,661,715,751,805,868,908,982,1030,1112,1168,1228,1283,1351,1423,1499,1579,1663],
  H: [7,14,24,34,44,58,64,84,98,119,137,155,177,194,220,250,280,310,338,382,403,439,461,511,535,593,625,658,698,742,790,842,898,958,983,1051,1093,1139,1219,1273],
}
export const fits = (text, level) => new TextEncoder().encode(text).length <= CAPACITY[level][39]
function moduleCount(data, level) {
  const version = CAPACITY[level].findIndex((max) => data.length <= max) + 1
  return 17 + 4 * (version || 40)
}
