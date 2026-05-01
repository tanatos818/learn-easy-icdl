document.addEventListener("DOMContentLoaded", function () {
  const nav = `
<header style="background:#0f172a; padding:15px 20px; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #1e293b; position:sticky; top:0; z-index:1000;">

  <div style="color:white; font-size:18px; font-weight:bold;">
    Learn Easy Computer
  </div>

  <nav>
    <a href="/index.html" style="color:#94a3b8; margin:0 10px; text-decoration:none;">Home</a>
    <a href="/index.html#courses" style="color:#94a3b8; margin:0 10px; text-decoration:none;">Courses</a>
    <a href="/videos.html" style="color:#94a3b8; margin:0 10px; text-decoration:none;">Videos</a>
    <a href="/notes.html" style="color:#94a3b8; margin:0 10px; text-decoration:none;">Notes</a>
    <a href="/about.html" style="color:#94a3b8; margin:0 10px; text-decoration:none;">About</a>
    <a href="/contact.html" style="color:#94a3b8; margin:0 10px; text-decoration:none;">Contact</a>
  </nav>

</header>
`;

  document.body.insertAdjacentHTML("afterbegin", nav);
});