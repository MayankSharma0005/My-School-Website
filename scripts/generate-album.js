/**
 * ============================================================
 * NS Academy — Album Generator Script
 * ============================================================
 * HOW TO USE:
 *   1. Create a folder inside:  public/uploads/<album-folder-name>/
 *      e.g.  public/uploads/sports-day-2026/
 *
 *   2. Drop ALL your photos (.jpg .jpeg .png .webp .gif) and
 *      videos (.mp4 .webm .mov) into that folder.
 *
 *   3. Open a terminal in the project root and run:
 *        node scripts/generate-album.js
 *
 *   4. Answer the prompts (event name, date, class group, color).
 *
 *   5. The script adds the album entry to schoolData.ts for you.
 *      Restart the dev server to see the changes.
 * ============================================================
 */

const fs   = require('fs');
const path = require('path');
const readline = require('readline');

const UPLOADS_DIR   = path.join(__dirname, '..', 'public', 'uploads');
const DATA_FILE     = path.join(__dirname, '..', 'src', 'data', 'schoolData.ts');
const IMAGE_EXTS    = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif'];
const VIDEO_EXTS    = ['.mp4', '.webm', '.mov', '.avi', '.mkv'];

// ── Utility ──────────────────────────────────────────────────────────────────
function ask(rl, question) {
  return new Promise(resolve => rl.question(question, resolve));
}

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function capitalize(str) {
  return str.replace(/\b\w/g, c => c.toUpperCase());
}

// ── Main ─────────────────────────────────────────────────────────────────────
async function main() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  console.log('\n╔══════════════════════════════════════════════╗');
  console.log('║   NS Academy — Album Generator               ║');
  console.log('╚══════════════════════════════════════════════╝\n');

  // 1. List available upload folders
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }

  const folders = fs.readdirSync(UPLOADS_DIR, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name);

  if (folders.length === 0) {
    console.log('⚠  No folders found inside public/uploads/');
    console.log('   Please create a folder and drop your photos/videos there first.\n');
    console.log('   Example:  public/uploads/sports-day-2026/\n');
    rl.close();
    return;
  }

  console.log('📂  Found upload folders:');
  folders.forEach((f, i) => console.log(`   [${i + 1}] ${f}`));

  const folderChoice = await ask(rl, '\nEnter folder number: ');
  const folderIndex  = parseInt(folderChoice, 10) - 1;
  if (isNaN(folderIndex) || folderIndex < 0 || folderIndex >= folders.length) {
    console.log('❌  Invalid choice. Exiting.\n');
    rl.close();
    return;
  }

  const selectedFolder = folders[folderIndex];
  const folderPath     = path.join(UPLOADS_DIR, selectedFolder);

  // 2. Scan files
  const allFiles = fs.readdirSync(folderPath)
    .filter(f => !f.startsWith('.'))
    .sort(); // alphabetical

  const images = allFiles.filter(f => IMAGE_EXTS.includes(path.extname(f).toLowerCase()));
  const videos = allFiles.filter(f => VIDEO_EXTS.includes(path.extname(f).toLowerCase()));

  console.log(`\n✅  Found ${images.length} photos and ${videos.length} videos in "${selectedFolder}"\n`);

  if (images.length + videos.length === 0) {
    console.log('⚠  No supported files found. Exiting.\n');
    rl.close();
    return;
  }

  // 3. Collect metadata
  const eventName  = await ask(rl, 'Event name (e.g. Annual Sports Day 2026): ');
  const eventDate  = await ask(rl, 'Event date (e.g. 20 Nov 2026): ');
  const folderTag  = await ask(rl, 'Folder/Class (e.g. School-Wide / Class I-V / Class VI-VIII): ');

  console.log('\nPick a folder color:');
  const colors = [
    { label: 'Blue',   hex: '#2563EB' },
    { label: 'Purple', hex: '#8e44ad' },
    { label: 'Green',  hex: '#27ae60' },
    { label: 'Red',    hex: '#c0392b' },
    { label: 'Yellow', hex: '#FBBF24' },
    { label: 'Orange', hex: '#ea580c' },
  ];
  colors.forEach((c, i) => console.log(`   [${i + 1}] ${c.label}  (${c.hex})`));
  const colorChoice = await ask(rl, 'Enter color number [1]: ');
  const colorIndex  = Math.max(0, parseInt(colorChoice || '1', 10) - 1);
  const folderColor = (colors[colorIndex] || colors[0]).hex;

  rl.close();

  // 4. Generate a unique album ID
  const albumId = `album-${slugify(eventName)}-${Date.now()}`;

  // 5. Build media entries
  const mediaEntries = [];
  let counter = 1;

  for (const file of images) {
    const title = capitalize(path.basename(file, path.extname(file)).replace(/[-_]+/g, ' '));
    mediaEntries.push({
      id:    `${albumId}-m${counter++}`,
      type:  'image',
      url:   `/uploads/${selectedFolder}/${file}`,
      title,
    });
  }

  for (const file of videos) {
    const title = capitalize(path.basename(file, path.extname(file)).replace(/[-_]+/g, ' '));
    mediaEntries.push({
      id:    `${albumId}-m${counter++}`,
      type:  'video',
      url:   `/uploads/${selectedFolder}/${file}`,
      title,
    });
  }

  // Cover = first image, or first video if no images
  const coverFile = images[0] || videos[0];
  const coverUrl  = `/uploads/${selectedFolder}/${coverFile}`;

  // 6. Build the TypeScript album object string
  const mediaLines = mediaEntries.map(m =>
    `      { id: '${m.id}', type: '${m.type}', url: '${m.url}', title: '${m.title}' },`
  ).join('\n');

  const albumBlock = `
    {
      id: '${albumId}',
      eventName: '${eventName.replace(/'/g, "\\'")}',
      date: '${eventDate}',
      folder: '${folderTag.replace(/'/g, "\\'")}',
      folderColor: '${folderColor}',
      coverUrl: '${coverUrl}',
      media: [
${mediaLines}
      ],
    },`;

  // 7. Inject into schoolData.ts
  let dataSource = fs.readFileSync(DATA_FILE, 'utf8');

  const MARKER = '  // ── Event Albums — Add your class-wise event folders here ──';
  if (!dataSource.includes(MARKER)) {
    console.log('\n❌  Could not find insertion marker in schoolData.ts.');
    console.log('    Make sure the file contains the eventAlbums array.\n');
    return;
  }

  // Find the closing bracket of eventAlbums array and insert before it
  const insertBefore = '  ],\n\n  testimonials:';
  if (!dataSource.includes(insertBefore)) {
    console.log('\n❌  Could not find end of eventAlbums array in schoolData.ts.');
    return;
  }

  dataSource = dataSource.replace(
    insertBefore,
    `${albumBlock}\n${insertBefore}`
  );

  fs.writeFileSync(DATA_FILE, dataSource, 'utf8');

  // 8. Done!
  console.log('\n╔══════════════════════════════════════════════╗');
  console.log('║   ✅  Album added successfully!               ║');
  console.log('╚══════════════════════════════════════════════╝');
  console.log(`\n   📁 Folder  : ${folderTag}`);
  console.log(`   🎉 Event   : ${eventName}`);
  console.log(`   📸 Photos  : ${images.length}`);
  console.log(`   🎬 Videos  : ${videos.length}`);
  console.log('\n   👉 Restart your dev server (npm run dev) to see changes.\n');
}

main().catch(err => {
  console.error('\n❌ Error:', err.message);
  process.exit(1);
});
