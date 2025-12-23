# Image Size Guide for Sinbadnet Website

This document provides the optimal image sizes for all uploadable images on the website.

---

## 📸 Case Study Images

**Location:** Admin Panel → Portfolio → Case Studies

**Display Size:** Dynamic height (200px - 280px max)

### Recommended Specifications:
- **Dimensions:** 1600 x 900 pixels (16:9 aspect ratio)
- **Format:** PNG or JPG
- **File Size:** < 500 KB (compressed for web)
- **Orientation:** Landscape

### Why These Dimensions?
- The card container displays images with `max-h-[280px]` and `object-contain`
- 16:9 aspect ratio works well for most game screenshots
- Width of 1600px ensures sharp display on retina screens

### Tips:
- Use horizontal/landscape game screenshots
- Avoid tall/portrait images (they'll appear small)
- Ensure important content (characters, logos) is centered
- Test how it looks after upload - images are not cropped

---

## 🖼️ Hero Background Image

**Location:** Admin Panel → Site Settings → Hero Section

**Display Size:** Full viewport background (1920px+ wide)

### Recommended Specifications:
- **Dimensions:** 1920 x 1080 pixels minimum (16:9 aspect ratio)
- **Ideal Size:** 2560 x 1440 pixels for 4K displays
- **Format:** JPG (better compression for photos)
- **File Size:** < 1 MB (highly compressed)
- **Orientation:** Landscape

### Why These Dimensions?
- Hero section fills the full width of the screen
- Taller than wide screens need enough vertical coverage
- Large file size impacts page load speed

### Tips:
- Use dark or medium-toned images (text overlay is white)
- Test text readability over the image
- Compress heavily using tools like TinyPNG or ImageOptim
- Consider gradient overlays for text clarity

---

## 🏢 Company Logo

**Location:** `/public/logo.png`

**Display Size:** 160px x 40px (header), various sizes elsewhere

### Recommended Specifications:
- **Dimensions:** 800 x 200 pixels (4:1 aspect ratio)
- **Format:** PNG with transparency
- **File Size:** < 50 KB
- **Background:** Transparent

### Why These Dimensions?
- Header uses the logo at 160x40, so 5x that size ensures sharpness
- Transparent background works on both light and dark backgrounds
- Wide aspect ratio is standard for horizontal logos

### Tips:
- Export with transparent background
- Ensure logo works in both light and dark modes
- Test at small sizes to ensure readability

---

## 📊 Quick Reference Table

| Image Type | Recommended Size | Aspect Ratio | Max File Size | Format |
|------------|------------------|--------------|---------------|---------|
| **Case Study** | 1600 x 900 px | 16:9 | 500 KB | PNG/JPG |
| **Hero Background** | 1920 x 1080 px | 16:9 | 1 MB | JPG |
| **Logo** | 800 x 200 px | 4:1 | 50 KB | PNG |

---

## 🛠️ Recommended Tools

### Image Compression:
- **TinyPNG** - https://tinypng.com (automatic compression)
- **Squoosh** - https://squoosh.app (manual control)
- **ImageOptim** - https://imageoptim.com (Mac app)

### Image Resizing:
- **Photoshop** - Professional tool
- **Canva** - Easy online tool
- **GIMP** - Free alternative to Photoshop

### Quick Tips:
1. **Always compress** before uploading
2. **Test on mobile** after uploading
3. **Use descriptive filenames** (helps with SEO)
4. **Keep originals** in case you need to re-export

---

## ❓ Troubleshooting

### "My case study image looks too small"
- Make sure you're using landscape (horizontal) orientation
- Try a 16:9 or wider aspect ratio
- Check that the image is at least 1600px wide

### "Hero background doesn't cover the full screen"
- Use at least 1920px width
- Ensure the image is landscape, not portrait
- Check file isn't too large (should load quickly)

### "Logo looks blurry"
- Export at 2x-4x the display size
- Use PNG format (not JPG)
- Ensure you're uploading the high-res version

---

**Need help?** Contact your developer or check the image after uploading to ensure it displays correctly.
