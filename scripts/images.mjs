// Pre-encodes the site's images (Next 13.3 serves WebP only by default, and the hero must be tiny).
// Usage: node scripts/images.mjs   (reads assets-src/, writes public/img/)
import sharp from 'sharp'

const jobs = [
  // The hero portrait: the largest paint. Widths for phone (1x/2x) and desktop.
  { src: 'assets-src/portrait.jpg', name: 'portrait', widths: [420, 640, 900, 1100], avif: 50, webp: 70 },
  { src: 'assets-src/project-shiporquit.png', name: 'project-shiporquit', widths: [640, 800, 1080], avif: 55, webp: 72, crop: [1440, 900] },
  { src: 'assets-src/project-acp.png', name: 'project-acp', widths: [640, 800, 1080], avif: 55, webp: 72, crop: [1440, 900] },
  // MintGate's v4 announcement (1440x895, from Luis's MintGate assets): cover-fit to the 16:10 slot.
  // Luis's TikTok screenshot of HolyReels (Dec 8), cropped to 1656x1035 (16:10) in assets-src.
  { src: 'assets-src/project-holyreels-crop.png', name: 'project-holyreels', widths: [640, 800, 1080], avif: 60, webp: 76, cover: true },
  { src: 'assets-src/project-mintgate.png', name: 'project-mintgate', widths: [640, 800, 1080], avif: 55, webp: 72, cover: true },
]

for (const j of jobs) {
  for (const w of j.widths) {
    let img = sharp(j.src)
    if (j.crop) img = img.extract({ left: 0, top: 0, width: j.crop[0], height: j.crop[1] })
    img = j.cover ? img.resize({ width: w, height: Math.round(w * 0.625), fit: 'cover', position: 'top' }) : img.resize({ width: w })
    const a = await img.clone().avif({ quality: j.avif, effort: 6 }).toFile(`public/img/${j.name}-${w}.avif`)
    const b = await img.clone().webp({ quality: j.webp }).toFile(`public/img/${j.name}-${w}.webp`)
    console.log(j.name, w, 'avif', Math.round(a.size / 1024), 'KB', 'webp', Math.round(b.size / 1024), 'KB', `${a.width}x${a.height}`)
  }
}
