
const ffmpeg = require('fluent-ffmpeg');
const path = require('path');

const inputPath = path.join(__dirname, 'clip for ai.mp4');
const outputPath = path.join(__dirname, 'clip_with_text_HERE.mp4');

ffmpeg(inputPath)
  .videoFilter([
    // 🎨 Color grade: boost contrast & brightness slightly
    "eq=contrast=1.25:brightness=0.05:saturation=1.1",
    // 📝 Magazine-style top text
    "drawtext=text='HERE':fontcolor=white:fontsize=80:" +
    "fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf:" +
    "x=(w-text_w)/2:y=80:enable='between(t,1,4)'," +
    // ✨ Soft cinematic fade in/out
    "fade=t=in:st=0:d=1,fade=t=out:st=4:d=1"
  ])
  .outputOptions('-preset veryfast')
  .on('end', () => {
    console.log('✅ Video processed and saved to:', outputPath);
  })
  .on('error', (err) => {
    console.error('❌ Error:', err.message);
  })
  .save(outputPath);


