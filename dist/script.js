/* ============================================================
   Exp 5 — Wan 2.2 Fun Camera (external trajectory coordinates)
   Each card links to one YouTube clip and opens it on YouTube
   (new tab) when clicked. Edit `id` per card for its own clip.
   `traj` sets the source label shown in the caption:
     "Colmap".
   `fail: true` shows a red FAIL marker after the caption.
   ============================================================ */
 
const YT_ID1 = "sFZPWo_2V4A";
const YT_ID2 = "Ee2AGYdnido";
const YT_ID3 = "fPRODBX7Tuk";

// shared link for all boxes
const COLMAP1   = "Point Cloud(COLMAP Point Cloud Intergration)";
const COLMAP2   = "Render Meshes(COLMAP Point Cloud Intergration)";
const COLMAP3   = "Render Video(COLMAP Point Cloud Intergration)";
 
const videos = [
  { title: "Point cloud 1try",   term: "Snorricam", traj: COLMAP1,   id: YT_ID1 },
  { title: "Render meshes 1try",  term: "Snorricam",    traj: COLMAP2,   id: YT_ID2 },
  { title: "Render video 1try", term: "Snorricam",   traj: COLMAP3,   id: YT_ID3 },
 
];
 
const grid = document.getElementById("grid");
 
videos.forEach((v) => {
  const card = document.createElement("article");
  card.className = "vcard";
 
  const watchUrl = `https://www.youtube.com/watch?v=${v.id}`;
  const thumbUrl = `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`;
  const failMark = v.fail ? ` <span class="failmark">FAIL</span>` : ``;
 
  card.innerHTML = `
    <a class="vthumb" href="${watchUrl}" target="_blank" rel="noopener"
       style="background-image:url('${thumbUrl}');background-size:cover;background-position:center;"
       aria-label="Open on YouTube: Wan 2.2 Fun Camera — ${v.term}">
      <div class="vbar">
        <span class="vavatar">k</span>
        <span class="vtitle">${v.title}</span>
      </div>
      <span class="vchannel">kayAI</span>
      <span class="vplay" aria-hidden="true"></span>
    </a>
    <p class="vcap">
      Wan 2.2_(${v.traj})<br>
      <span class="redhint">(with camera movement term</span>
      "<span class="term">${v.term}</span>" in prompt )${failMark}
    </p>
  `;
 
  grid.appendChild(card);
});