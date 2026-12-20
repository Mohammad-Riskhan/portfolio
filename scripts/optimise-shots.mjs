// Converts raw screenshots to WebP in two widths.
// Usage: node scripts/optimise-shots.mjs <folder with PNG files>
import path from 'node:path'
import sharp from 'sharp'

const source = process.argv[2]
if (!source) throw new Error('Pass the folder that holds the PNG screenshots.')

/** output name: [input file, crop height]. Every input is 1440 px wide. */
const shots = {
  'omnipos-terminal': ['pos-terminal.png', 810],
  'omnipos-owner': ['pos-owner.png', 810],
  'omnipos-subscriptions': ['pos-subs.png', 810],
  'yummy-order': ['yummy-pos.png', 810],
  'yummy-movements': ['yummy-movements.png', 810],
  'yummy-tables': ['yummy-tables.png', 810],
  'payroll-rules': ['pay-rules.png', 810],
}

for (const [name, [file, height]] of Object.entries(shots)) {
  for (const width of [1440, 720]) {
    const { size } = await sharp(path.join(source, file))
      .extract({ left: 0, top: 0, width: 1440, height })
      .resize({ width })
      .webp({ quality: 82 })
      .toFile(`public/shots/${name}-${width}.webp`)
    console.log(`${name}-${width}.webp ${(size / 1024).toFixed(0)} KB`)
  }
}
