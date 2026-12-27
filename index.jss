<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Dr. [Full Name] | Senior Consultant [Speciality]</title>
<meta name="description" content="Professional portfolio of Dr. [Full Name], Senior Consultant in [Speciality] at [Hospital Name].">
<meta name="robots" content="index, follow">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js" defer></script>

<style>
/* ---------- TOKENS ---------- */
:root{
  --navy:#10243A; --ivory:#F8F7F2; --gold:#C6A56B; --sage:#A8B8A0;
  --soft:#E9EDF0; --white:#FFFFFF;
  --bg:var(--ivory); --fg:var(--navy); --muted:#4A5A6A; --card:var(--white);
  --line:rgba(16,36,58,.12); --glass:rgba(255,255,255,.7);
  --serif:'Playfair Display', Georgia, serif; --sans:'Inter', system-ui, sans-serif;
  --ease:cubic-bezier(.2,.7,.2,1);
}
[data-theme="dark"]{
  --bg:#0B1A2A; --fg:#F1EEE6; --muted:#B9C2CB; --card:#132B43;
  --line:rgba(198,165,107,.22); --glass:rgba(19,43,67,.7);
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;scroll-padding-top:90px}
body{font-family:var(--sans);background:var(--bg);color:var(--fg);line-height:1.7;font-weight:400;transition:background .4s,color .4s;-webkit-font-smoothing:antialiased}
img{max-width:100%;display:block}
a{color:inherit;text-decoration:none}
button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}
:focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:4px}
.wrap{width:min(1180px,92%);margin-inline:auto}
section{padding:110px 0;position:relative}
h1,h2,h3{font-family:var(--serif);font-weight:400;line-height:1.15;letter-spacing:-.01em}
h2{font-size:clamp(2rem,4vw,3.1rem);margin-bottom:1.1rem}
h3{font-size:1.35rem;margin-bottom:.5rem}
.lead{color:var(--muted);max-width:62ch;font-size:1.05rem}
.kicker{display:inline-block;font-size:.8rem;letter-spacing:.18em;text-transform:uppercase;color:var(--gold);margin-bottom:1rem;font-weight:500}
.btn{display:inline-flex;align-items:center;gap:.5rem;padding:.9rem 1.6rem;border-radius:999px;font-weight:500;font-size:.95rem;transition:transform .3s var(--ease),background .3s,color .3s,border-color .3s;border:1px solid transparent}
.btn-gold{background:var(--gold);color:var(--navy)}
.btn-gold:hover{transform:translateY(-2px);background:#d6b982}
.btn-line{border-color:var(--gold);color:var(--gold)}
.btn-line:hover{background:var(--gold);color:var(--navy)}
.glass{background:var(--glass);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid var(--line);border-radius:22px}
.img-frame{border-radius:28px;overflow:hidden;border:1px solid var(--line);background:linear-gradient(135deg,var(--soft),var(--sage));position:relative;aspect-ratio:4/5}
.img-frame img{width:100%;height:100%;object-fit:cover}
.ph{display:flex;align-items:center;justify-content:center;text-align:center;padding:1.5rem;color:var(--navy);font-size:.85rem;opacity:.75;height:100%}

/* ---------- LOADER ---------- */
#loader{position:fixed;inset:0;background:var(--navy);display:grid;place-items:center;z-index:999;transition:opacity .8s var(--ease),visibility .8s}
#loader.done{opacity:0;visibility:hidden}
.loader-mark{width:54px;height:54px;border:1.5px solid var(--gold);border-radius:50%;position:relative;animation:spin 1.6s linear infinite}
.loader-mark::before,.loader-mark::after{content:"";position:absolute;background:var(--gold);left:50%;top:50%;transform:translate(-50%,-50%)}
.loader-mark::before{width:2px;height:24px}.loader-mark::after{width:24px;height:2px}
@keyframes spin{to{transform:rotate(360deg)}}

/* ---------- PROGRESS + NAV ---------- */
#progress{position:fixed;top:0;left:0;height:2px;width:0;background:var(--gold);z-index:1001}
header{position:fixed;top:0;left:0;right:0;z-index:100;transition:background .4s,box-shadow .4s,padding .4s;padding:1.2rem 0}
header.solid{background:var(--glass);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 6px 30px rgba(16,36,58,.08);padding:.7rem 0;border-bottom:1px solid var(--line)}
.nav{display:flex;align-items:center;justify-content:space-between;gap:1rem}
.brand{display:flex;align-items:center;gap:.7rem;font-family:var(--serif);font-size:1.1rem}
.logo{width:38px;height:38px;border-radius:50%;border:1px solid var(--gold);display:grid;place-items:center;color:var(--gold);font-size:1.1rem}
.menu{display:flex;gap:1.6rem;list-style:none;font-size:.9rem}
.menu a{position:relative;padding:.3rem 0}
.menu a::after{content:"";position:absolute;left:0;bottom:-2px;height:1px;width:0;background:var(--gold);transition:width .4s var(--ease)}
.menu a:hover::after,.menu a.active::after{width:100%}
.nav-actions{display:flex;align-items:center;gap:.8rem}
.theme-btn{width:40px;height:40px;border-radius:50%;border:1px solid var(--line);display:grid;place-items:center;color:var(--fg)}
.hamburger{display:none;width:44px;height:44px;position:relative}
.hamburger span{position:absolute;left:10px;right:10px;height:1.5px;background:var(--fg);transition:transform .4s var(--ease),opacity .3s,top .4s var(--ease)}
.hamburger span:nth-child(1){top:16px}.hamburger span:nth-child(2){top:22px}.hamburger span:nth-child(3){top:28px}
.hamburger.open span:nth-child(1){top:22px;transform:rotate(45deg)}
.hamburger.open span:nth-child(2){opacity:0}
.hamburger.open span:nth-child(3){top:22px;transform:rotate(-45deg)}

/* ---------- HERO ---------- */
#home{min-height:100vh;display:flex;align-items:center;padding:140px 0 80px;overflow:hidden;
  background:radial-gradient(900px 500px at 85% 10%,rgba(198,165,107,.18),transparent 60%),
             radial-gradient(700px 500px at 0% 100%,rgba(168,184,160,.25),transparent 60%),var(--bg)}
.hero{display:grid;grid-template-columns:1.1fr .9fr;gap:4rem;align-items:center;position:relative;z-index:2}
.hero h1{font-size:clamp(2.6rem,6vw,4.9rem);margin-bottom:1.4rem}
.hero h1 em{font-style:italic;color:var(--gold)}
.role{display:flex;flex-wrap:wrap;gap:.6rem;margin:1.8rem 0 2.2rem}
.chip{padding:.45rem 1rem;border-radius:999px;border:1px solid var(--line);font-size:.85rem;color:var(--muted)}
.hero-ctas{display:flex;flex-wrap:wrap;gap:.9rem}
.hero-portrait{position:relative;max-width:440px;justify-self:end;width:100%}
.hero-portrait .img-frame{aspect-ratio:3/4;box-shadow:0 40px 80px -30px rgba(16,36,58,.35)}
#cross-wrap{position:absolute;inset:-60px -60px auto auto;width:260px;height:260px;z-index:3;pointer-events:none}
#cross-wrap canvas{width:100%!important;height:100%!important}
.float-card{position:absolute;left:-40px;bottom:40px;padding:1rem 1.2rem;z-index:4;animation:bob 6s ease-in-out infinite}
@keyframes bob{50%{transform:translateY(-10px)}}
.float-card strong{display:block;font-family:var(--serif);font-size:1.5rem;font-weight:400}
.float-card span{font-size:.8rem;color:var(--muted)}
#particles{position:absolute;inset:0;z-index:1;pointer-events:none}
.scroll-ind{position:absolute;bottom:28px;left:50%;transform:translateX(-50%);width:24px;height:40px;border:1.5px solid var(--gold);border-radius:14px;z-index:3}
.scroll-ind::after{content:"";position:absolute;left:50%;top:7px;width:3px;height:8px;margin-left:-1.5px;background:var(--gold);border-radius:2px;animation:wheel 1.8s infinite}
@keyframes wheel{0%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(12px)}}

/* ---------- ABOUT ---------- */
.about{display:grid;grid-template-columns:.95fr 1.05fr;gap:5rem;align-items:center}
.about-pair{position:relative}
.about-pair .img-frame:last-child{position:absolute;width:44%;right:-6%;bottom:-12%;aspect-ratio:1;border:6px solid var(--bg)}
blockquote{font-family:var(--serif);font-style:italic;font-size:1.45rem;line-height:1.5;border-left:2px solid var(--gold);padding-left:1.4rem;margin:2.2rem 0;color:var(--fg)}
.values{display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-top:1.6rem}
.values div{padding:1.1rem 1.2rem;border-radius:16px;background:var(--card);border:1px solid var(--line)}
.values strong{display:block;font-weight:600;font-size:.95rem;margin-bottom:.2rem}
.values span{font-size:.88rem;color:var(--muted)}

/* ---------- STATS ---------- */
#stats{background:var(--navy);color:var(--ivory);padding:90px 0}
.stats-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2rem;text-align:center}
.stat{padding:1.6rem .5rem;border-top:1px solid rgba(198,165,107,.35)}
.stat .num{font-family:var(--serif);font-size:clamp(2.6rem,5vw,3.8rem);color:var(--gold);line-height:1}
.stat .lbl{margin-top:.6rem;font-size:.92rem;color:#C9D2DC}
.stat .note{font-size:.72rem;color:#7F90A3;margin-top:.3rem}

/* ---------- SPECIALISATIONS ---------- */
.grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:1.6rem;margin-top:3rem}
.spec{position:relative;border-radius:22px;overflow:hidden;background:var(--card);border:1px solid var(--line);transform-style:preserve-3d;transition:transform .5s var(--ease),box-shadow .5s;will-change:transform}
.spec .img-frame{border-radius:0;border:0;aspect-ratio:16/10}
.spec-body{padding:1.4rem 1.5rem 1.6rem}
.spec-body p{font-size:.92rem;color:var(--muted);margin-bottom:1rem}
.spec-icon{color:var(--gold);font-size:1.3rem;margin-bottom:.5rem}
.learn{font-size:.88rem;color:var(--gold);border-bottom:1px solid transparent;padding-bottom:2px}
.learn:hover{border-color:var(--gold)}
.more{display:none;font-size:.9rem;color:var(--muted);margin-top:.8rem;padding-top:.8rem;border-top:1px solid var(--line)}
.spec.open .more{display:block}

/* ---------- TIMELINE ---------- */
.timeline{position:relative;max-width:820px;margin:3rem auto 0;padding-left:2.2rem}
.timeline::before{content:"";position:absolute;left:0;top:0;bottom:0;width:1px;background:var(--line)}
.timeline .progress{position:absolute;left:0;top:0;width:1px;height:0;background:var(--gold);transition:height .2s linear}
.tl-item{position:relative;padding:0 0 3rem 1.6rem}
.tl-item::before{content:"";position:absolute;left:-2.2rem;top:.5rem;width:11px;height:11px;border-radius:50%;background:var(--bg);border:1.5px solid var(--gold);transform:translateX(-5px)}
.tl-item.current::before{background:var(--gold)}
.tl-date{font-size:.85rem;color:var(--gold);font-weight:500}
.tl-item p{color:var(--muted);font-size:.95rem;margin-top:.3rem}
.tl-item.reveal{opacity:0;transform:translateX(-16px);transition:opacity .8s var(--ease),transform .8s var(--ease)}
.tl-item.reveal.in{opacity:1;transform:none}

/* ---------- EDUCATION ---------- */
.edu-list{display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-top:2.5rem}
.edu{padding:1.6rem;border-radius:20px;background:var(--card);border:1px solid var(--line)}
.edu .yr{font-size:.85rem;color:var(--gold)}
.edu .inst{font-size:.92rem;color:var(--muted)}

/* ---------- ACHIEVEMENTS ---------- */
.ach{display:grid;grid-template-columns:repeat(3,1fr);gap:1.4rem;margin-top:2.5rem}
.ach-card{padding:1.8rem;border-radius:20px;background:linear-gradient(160deg,var(--card),var(--bg));border:1px solid var(--line);transition:border-color .4s,transform .4s var(--ease)}
.ach-card:hover{border-color:var(--gold);transform:translateY(-4px)}
.ach-card .yr{font-size:.82rem;color:var(--gold)}
.ach-card p{font-size:.9rem;color:var(--muted)}

/* ---------- PUBLICATIONS ---------- */
.pub-tools{display:flex;flex-wrap:wrap;gap:1rem;margin:2.2rem 0;align-items:center}
.search{flex:1 1 280px;padding:.85rem 1.2rem;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--fg);font:inherit}
.filters{display:flex;gap:.5rem;flex-wrap:wrap}
.filter{padding:.5rem 1rem;border-radius:999px;border:1px solid var(--line);font-size:.85rem;color:var(--muted)}
.filter.active{background:var(--navy);color:var(--ivory);border-color:var(--navy)}
[data-theme="dark"] .filter.active{background:var(--gold);color:var(--navy);border-color:var(--gold)}
.pub-list{display:grid;gap:1rem}
.pub{padding:1.4rem 1.6rem;border-radius:18px;background:var(--card);border:1px solid var(--line);display:grid;grid-template-columns:1fr auto;gap:1rem;align-items:start}
.pub h3{font-size:1.12rem;margin-bottom:.3rem}
.pub .meta{font-size:.86rem;color:var(--muted)}
.pub .journal{font-style:italic}
.pub a.doi{font-size:.85rem;color:var(--gold);white-space:nowrap;border-bottom:1px solid transparent}
.pub a.doi:hover{border-color:var(--gold)}
.empty-state{display:none;color:var(--muted);padding:1.5rem 0}

/* ---------- AFFILIATIONS ---------- */
.aff-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:1.4rem;margin-top:2.5rem}
.aff{padding:1.8rem;border-radius:20px;background:var(--card);border:1px solid var(--line);transition:transform .4s var(--ease),box-shadow .4s}
.aff:hover{transform:translateY(-4px);box-shadow:0 24px 40px -24px rgba(16,36,58,.35)}
.aff .loc{font-size:.88rem;color:var(--muted)}
.aff .dept{font-size:.9rem;color:var(--gold);margin:.4rem 0 .8rem}

/* ---------- PATIENT CARE ---------- */
.care{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center}
.care-list{list-style:none;display:grid;gap:1.1rem;margin-top:1.8rem}
.care-list li{display:flex;gap:.9rem;align-items:flex-start;color:var(--muted)}
.care-list i{color:var(--gold);margin-top:.35rem}
.care-list strong{color:var(--fg);font-weight:600;display:block}
.care-band{background:linear-gradient(135deg,var(--navy),#1C3A5A);color:var(--ivory);border-radius:28px;padding:3rem;position:relative;overflow:hidden}
.care-band p{font-family:var(--serif);font-size:1.4rem;line-height:1.5;position:relative;z-index:1}
.care-band::after{content:"";position:absolute;width:260px;height:260px;border-radius:50%;border:1px solid rgba(198,165,107,.3);right:-80px;bottom:-80px}

/* ---------- GALLERY ---------- */
.masonry{columns:3 260px;column-gap:1.2rem;margin-top:2.5rem}
.masonry button{display:block;width:100%;margin-bottom:1.2rem;border-radius:20px;overflow:hidden;border:1px solid var(--line);break-inside:avoid;position:relative}
.masonry .img-frame{border-radius:0;border:0;transition:transform .8s var(--ease)}
.masonry button:hover .img-frame{transform:scale(1.04)}
.masonry .cap{position:absolute;left:0;right:0;bottom:0;padding:.8rem 1rem;font-size:.85rem;text-align:left;background:linear-gradient(transparent,rgba(16,36,58,.85));color:#fff;opacity:0;transition:opacity .4s}
.masonry button:hover .cap{opacity:1}
.h140{aspect-ratio:4/3}.h160{aspect-ratio:3/4}.h120{aspect-ratio:1/1}
#lightbox{position:fixed;inset:0;background:rgba(8,18,30,.92);display:none;align-items:center;justify-content:center;z-index:1100;padding:2rem}
#lightbox.open{display:flex}
#lightbox .lb-box{max-width:900px;width:100%;animation:zoomIn .4s var(--ease)}
#lightbox .img-frame{aspect-ratio:4/3;border:0}
#lightbox p{color:#D8DEE5;text-align:center;margin-top:1rem;font-size:.92rem}
#lightbox .close{position:absolute;top:20px;right:24px;color:#fff;font-size:1.6rem}
@keyframes zoomIn{from{transform:scale(.94);opacity:0}}

/* ---------- TESTIMONIALS ---------- */
.slider{position:relative;max-width:760px;margin:2.5rem auto 0;min-height:200px}
.slide{position:absolute;inset:0;padding:2.4rem;text-align:center;opacity:0;transform:translateY(10px);transition:opacity .6s,transform .6s var(--ease);pointer-events:none}
.slide.active{opacity:1;transform:none;pointer-events:auto;position:relative}
.slide q{font-family:var(--serif);font-size:1.3rem;font-style:italic;display:block;line-height:1.6}
.slide small{display:block;margin-top:1rem;color:var(--muted)}
.dots{display:flex;justify-content:center;gap:.6rem;margin-top:1.4rem}
.dots button{width:9px;height:9px;border-radius:50%;background:var(--line)}
.dots button.active{background:var(--gold)}
.note-box{font-size:.82rem;color:var(--muted);text-align:center;margin-top:1.4rem}

/* ---------- CONTACT / APPOINTMENT ---------- */
.contact-grid{display:grid;grid-template-columns:.9fr 1.1fr;gap:3.5rem}
.info{list-style:none;display:grid;gap:1.3rem;margin-top:2rem}
.info li{display:flex;gap:1rem;align-items:flex-start}
.info i{width:40px;height:40px;border-radius:50%;border:1px solid var(--gold);display:grid;place-items:center;color:var(--gold);flex:none}
.info a:hover{color:var(--gold)}
.info small{display:block;color:var(--muted);font-size:.8rem}
form{padding:2.4rem;border-radius:26px;background:var(--card);border:1px solid var(--line);display:grid;grid-template-columns:1fr 1fr;gap:1.2rem}
.field{display:flex;flex-direction:column;gap:.4rem}
.field.full{grid-column:1/-1}
.field label{font-size:.85rem;color:var(--muted)}
.field input,.field select,.field textarea{padding:.8rem 1rem;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--fg);font:inherit}
.field textarea{min-height:110px;resize:vertical}
.field .err{font-size:.78rem;color:#B5473A;display:none}
.field.invalid input,.field.invalid select,.field.invalid textarea{border-color:#B5473A}
.field.invalid .err{display:block}
form .btn{grid-column:1/-1;justify-content:center}
.form-note{grid-column:1/-1;font-size:.82rem;color:var(--muted)}
.success{display:none;grid-column:1/-1;padding:1.2rem;border-radius:14px;background:rgba(168,184,160,.25);color:var(--navy)}
[data-theme="dark"] .success{color:var(--fg)}
.emergency{grid-column:1/-1;padding:.9rem 1rem;border-radius:12px;background:rgba(198,165,107,.12);font-size:.84rem;color:var(--muted)}

/* ---------- FOOTER ---------- */
footer{background:var(--navy);color:#C9D2DC;padding:80px 0 30px;font-size:.92rem}
[data-theme="dark"] footer{background:#07131F}
.foot-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:2.5rem}
footer h4{font-family:var(--serif);font-weight:400;color:var(--ivory);font-size:1.1rem;margin-bottom:1rem}
footer ul{list-style:none;display:grid;gap:.5rem}
footer a:hover{color:var(--gold)}
.socials{display:flex;gap:.7rem;margin-top:1.2rem}
.socials a{width:40px;height:40px;border-radius:50%;border:1px solid rgba(198,165,107,.4);display:grid;place-items:center;color:var(--gold)}
.disclaimer{margin-top:3rem;padding-top:1.5rem;border-top:1px solid rgba(255,255,255,.1);font-size:.8rem;color:#8D9CAD;display:flex;flex-wrap:wrap;justify-content:space-between;gap:1rem}

/* ---------- BACK TO TOP ---------- */
#toTop{position:fixed;right:22px;bottom:22px;width:48px;height:48px;border-radius:50%;background:var(--gold);color:var(--navy);display:grid;place-items:center;z-index:90;opacity:0;visibility:hidden;transform:translateY(12px);transition:opacity .4s,transform .4s,visibility .4s}
#toTop.show{opacity:1;visibility:visible;transform:none}

/* ---------- REVEAL ---------- */
.reveal{opacity:0;transform:translateY(24px);transition:opacity 1s var(--ease),transform 1s var(--ease)}
.reveal.in{opacity:1;transform:none}

/* ---------- RESPONSIVE ---------- */
@media (max-width:1000px){
  .hero,.about,.care,.contact-grid{grid-template-columns:1fr;gap:3rem}
  .hero-portrait{justify-self:center;max-width:380px}
  .grid-3,.ach{grid-template-columns:1fr 1fr}
  .foot-grid{grid-template-columns:1fr 1fr}
  .float-card{left:0}
}
@media (max-width:820px){
  .hamburger{display:block;z-index:120}
  .menu{position:fixed;inset:0;background:var(--bg);flex-direction:column;justify-content:center;align-items:center;gap:1.6rem;font-family:var(--serif);font-size:1.6rem;transform:translateX(100%);transition:transform .6s var(--ease);z-index:110;padding-top:0}
  .menu.open{transform:none}
  .menu a{font-size:1.5rem}
  .nav-actions .btn{display:none}
  section{padding:85px 0}
  .stats-grid{grid-template-columns:1fr 1fr}
  .edu-list,.aff-grid{grid-template-columns:1fr}
  .pub{grid-template-columns:1fr}
  form{grid-template-columns:1fr;padding:1.6rem}
  .values{grid-template-columns:1fr}
  #cross-wrap{width:180px;height:180px;inset:-30px -10px auto auto}
}
@media (max-width:560px){
  .grid-3,.ach{grid-template-columns:1fr}
  .foot-grid{grid-template-columns:1fr}
  .stats-grid{grid-template-columns:1fr}
  .about-pair .img-frame:last-child{display:none}
}

/* ---------- REDUCED MOTION ---------- */
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .reveal,.tl-item.reveal{opacity:1;transform:none}
}

/* ---------- PRINT ---------- */
@media print{
  header,#loader,#toTop,#progress,.hero-ctas,.scroll-ind,#lightbox,.theme-btn,.hamburger,.pub-tools,form,.dots,#particles,#cross-wrap,.float-card{display:none!important}
  body{background:#fff;color:#000}
  section{padding:24px 0;break-inside:avoid}
  .reveal{opacity:1!important;transform:none!important}
  .more{display:block!important}
  a{color:#000}
  #stats{background:none;color:#000}
  .stat .num{color:#000}
}
</style>
</head>
<body>

<!-- LOADER -->
<div id="loader" aria-hidden="true"><div class="loader-mark"></div></div>
<div id="progress" aria-hidden="true"></div>

<!-- NAVIGATION -->
<header id="top">
  <nav class="wrap nav" aria-label="Primary">
    <a href="#home" class="brand" aria-label="Dr. [Full Name], home">
      <span class="logo" aria-hidden="true"><i class="fa-solid fa-staff-snake"></i></span>
      <span>Dr. [Full Name]</span>
    </a>
    <ul class="menu" id="menu">
      <li><a href="#home">Home</a></li>
      <li><a href="#about">About Doctor</a></li>
      <li><a href="#specialisations">Specialisations</a></li>
      <li><a href="#experience">Experience</a></li>
      <li><a href="#education">Education</a></li>
      <li><a href="#achievements">Achievements</a></li>
      <li><a href="#publications">Publications</a></li>
      <li><a href="#care">Patient Care</a></li>
      <li><a href="#gallery">Gallery</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
    <div class="nav-actions">
      <a class="btn btn-line" href="assets/Dr-Full-Name-CV.pdf" download style="padding:.6rem 1.1rem;font-size:.85rem"><i class="fa-solid fa-download"></i> Download CV</a>
      <a class="btn btn-gold" href="#appointment" style="padding:.6rem 1.1rem;font-size:.85rem">Appointment Enquiry</a>
      <button class="theme-btn" id="themeBtn" aria-label="Toggle dark theme"><i class="fa-solid fa-moon"></i></button>
      <button class="hamburger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button>
    </div>
  </nav>
</header>

<!-- HERO -->
<section id="home">
  <div id="particles" aria-hidden="true"></div>
  <div class="wrap hero">
    <div>
      <span class="kicker">Senior Consultant, [Speciality]</span>
      <h1>Experience. Expertise. <em>Excellence</em> in Healthcare.</h1>
      <p class="lead">Committed to delivering compassionate, evidence-based medical care through [XX] years of clinical expertise, dedication and continuous advancement in healthcare.</p>
      <div class="role">
        <span class="chip"><i class="fa-solid fa-user-doctor"></i>&nbsp; [Speciality]</span>
        <span class="chip"><i class="fa-solid fa-hospital"></i>&nbsp; [Hospital Affiliation]</span>
        <span class="chip"><i class="fa-solid fa-certificate"></i>&nbsp; Reg. No. [Medical Council Number]</span>
      </div>
      <div class="hero-ctas">
        <a href="#about" class="btn btn-gold">Explore My Journey</a>
        <a href="#education" class="btn btn-line">View Professional Profile</a>
        <a href="#appointment" class="btn btn-line">Request an Appointment</a>
      </div>
    </div>
    <div class="hero-portrait">
      <div id="cross-wrap" aria-hidden="true"></div>
      <div class="img-frame">
        <!-- Replace src with the doctor's portrait (white coat). Keep alt text descriptive. -->
        <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=80" alt="Portrait of Dr. [Full Name] in a white coat" loading="eager">
      </div>
      <div class="float-card glass">
        <strong>[XX]+ Years</strong>
        <span>of clinical practice</span>
      </div>
    </div>
  </div>
  <a href="#about" class="scroll-ind" aria-label="Scroll to about section"></a>
</section>

<!-- ABOUT -->
<section id="about">
  <div class="wrap about">
    <div class="about-pair reveal">
      <div class="img-frame">
        <!-- Placeholder: replace with a professional photograph -->
        <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=80" alt="Dr. [Full Name] consulting with a patient" loading="lazy">
      </div>
      <div class="img-frame">
        <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80" alt="Medical equipment in a clinical setting" loading="lazy">
      </div>
    </div>
    <div class="reveal">
      <span class="kicker">About the doctor</span>
      <h2>A clinician shaped by people, not only by protocols.</h2>
      <p class="lead">[Write a 2–3 paragraph biography here: training path, clinical focus, and what has shaped the practice over the years. Keep claims verifiable.]</p>
      <blockquote>Medicine is not just about treating diseases; it is about understanding people and improving lives.</blockquote>
      <div class="values">
        <div><strong>Clinical interests</strong><span>[Interest one], [Interest two]</span></div>
        <div><strong>Approach to patients</strong><span>Listening first, explaining plainly, deciding together.</span></div>
        <div><strong>Leadership</strong><span>[Department or committee role]</span></div>
        <div><strong>Mentorship</strong><span>[Residents or fellows supervised]</span></div>
      </div>
    </div>
  </div>
</section>

<!-- STATS -->
<section id="stats" aria-label="Professional statistics">
  <div class="wrap stats-grid">
    <div class="stat"><div class="num" data-count="0">0</div><div class="lbl">Years of Clinical Experience</div><div class="note">Placeholder: update with verified figure</div></div>
    <div class="stat"><div class="num" data-count="0">0</div><div class="lbl">Patients Consulted</div><div class="note">Placeholder: update with verified figure</div></div>
    <div class="stat"><div class="num" data-count="0">0</div><div class="lbl">Successful Clinical Procedures</div><div class="note">Placeholder: update with verified figure</div></div>
    <div class="stat"><div class="num" data-count="0">0</div><div class="lbl">Medical Publications</div><div class="note">Placeholder: update with verified figure</div></div>
    <div class="stat"><div class="num" data-count="0">0</div><div class="lbl">Professional Awards</div><div class="note">Placeholder: update with verified figure</div></div>
    <div class="stat"><div class="num" data-count="0">0</div><div class="lbl">Conferences and Workshops</div><div class="note">Placeholder: update with verified figure</div></div>
  </div>
</section>

<!-- SPECIALISATIONS -->
<section id="specialisations">
  <div class="wrap">
    <div class="reveal">
      <span class="kicker">Specialisations</span>
      <h2>Areas of focused practice</h2>
      <p class="lead">Only the specialisations this doctor practises are listed. Remove or rename the cards below to match.</p>
    </div>
    <div class="grid-3" id="specGrid"></div>
  </div>
</section>

<!-- EXPERIENCE -->
<section id="experience">
  <div class="wrap">
    <div class="reveal" style="text-align:center">
      <span class="kicker">Professional experience</span>
      <h2>Career timeline</h2>
    </div>
    <div class="timeline" id="timeline">
      <div class="progress" id="tlProgress"></div>
    </div>
  </div>
</section>

<!-- EDUCATION -->
<section id="education">
  <div class="wrap">
    <div class="reveal">
      <span class="kicker">Education and qualifications</span>
      <h2>Training and credentials</h2>
      <p class="lead">Edit this list to show only the qualifications actually held.</p>
    </div>
    <div class="edu-list" id="eduList"></div>
  </div>
</section>

<!-- ACHIEVEMENTS -->
<section id="achievements">
  <div class="wrap">
    <div class="reveal">
      <span class="kicker">Awards and achievements</span>
      <h2>Recognition and leadership</h2>
    </div>
    <div class="ach" id="achGrid"></div>
  </div>
</section>

<!-- PUBLICATIONS -->
<section id="publications">
  <div class="wrap">
    <div class="reveal">
      <span class="kicker">Research and publications</span>
      <h2>Academic portfolio</h2>
    </div>
    <div class="pub-tools reveal">
      <input class="search" id="pubSearch" type="search" placeholder="Search by title, journal or year" aria-label="Search publications">
      <div class="filters" id="pubFilters" role="group" aria-label="Filter by category"></div>
    </div>
    <div class="pub-list" id="pubList"></div>
    <p class="empty-state" id="pubEmpty">No publications match your search.</p>
  </div>
</section>

<!-- AFFILIATIONS -->
<section id="affiliations">
  <div class="wrap">
    <div class="reveal">
      <span class="kicker">Hospital affiliations</span>
      <h2>Institutions and appointments</h2>
    </div>
    <div class="aff-grid" id="affGrid"></div>
  </div>
</section>

<!-- PATIENT CARE -->
<section id="care">
  <div class="wrap care">
    <div class="reveal">
      <span class="kicker">Patient-centred care</span>
      <h2>Care that continues after the consultation.</h2>
      <ul class="care-list">
        <li><i class="fa-solid fa-user-check"></i><div><strong>Personalised attention</strong>Each plan is shaped around the patient's life, history and goals.</div></li>
        <li><i class="fa-solid fa-flask-vial"></i><div><strong>Evidence-based treatment</strong>Decisions follow current guidelines, explained in plain language.</div></li>
        <li><i class="fa-solid fa-book-open-reader"></i><div><strong>Patient education</strong>Clear written and verbal guidance patients can keep and refer back to.</div></li>
        <li><i class="fa-solid fa-heart-pulse"></i><div><strong>Preventive healthcare</strong>Screening and lifestyle support before problems escalate.</div></li>
        <li><i class="fa-solid fa-scale-balanced"></i><div><strong>Ethical practice</strong>Informed consent, confidentiality and honest discussion of options.</div></li>
        <li><i class="fa-solid fa-handshake-angle"></i><div><strong>Long-term relationships</strong>Continuity of care across years, not only single visits.</div></li>
      </ul>
    </div>
    <div class="reveal">
      <div class="img-frame" style="aspect-ratio:4/3;margin-bottom:1.5rem">
        <img src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1000&q=80" alt="Doctor speaking with a patient in a calm consultation room" loading="lazy">
      </div>
      <div class="care-band"><p>"Listening is the first treatment. Explaining is the second."</p></div>
    </div>
  </div>
</section>

<!-- GALLERY -->
<section id="gallery">
  <div class="wrap">
    <div class="reveal">
      <span class="kicker">Gallery</span>
      <h2>Clinic, conferences and teams</h2>
      <p class="lead">Use licensed or royalty-free images only. Replace the placeholder URLs and captions below.</p>
    </div>
    <div class="masonry" id="masonry"></div>
  </div>
</section>

<!-- MEDIA -->
<section id="media">
  <div class="wrap">
    <div class="reveal">
      <span class="kicker">Media and conferences</span>
      <h2>Lectures, workshops and events</h2>
    </div>
    <div class="ach" id="mediaGrid"></div>
  </div>
</section>

<!-- TESTIMONIALS -->
<section id="testimonials">
  <div class="wrap">
    <div class="reveal" style="text-align:center">
      <span class="kicker">Professional testimonials</span>
      <h2>Words from colleagues and patients</h2>
    </div>
    <div class="slider reveal" id="slider" aria-live="polite"></div>
    <div class="dots" id="dots"></div>
    <p class="note-box">Only anonymised or consented testimonials should appear here. Remove this slider if none are available.</p>
  </div>
</section>

<!-- APPOINTMENT -->
<section id="appointment">
  <div class="wrap contact-grid" style="grid-template-columns:1fr 1.2fr">
    <div class="reveal">
      <span class="kicker">Appointment enquiry</span>
      <h2>Request a consultation</h2>
      <p class="lead">Submitting this form sends an enquiry only. It does not confirm a booking. The clinic will reply to confirm availability.</p>
      <div class="emergency" style="margin-top:1.6rem"><i class="fa-solid fa-triangle-exclamation" style="color:var(--gold)"></i> This form is not an emergency service. For urgent symptoms, call your local emergency number immediately.</div>
    </div>
    <form id="apptForm" novalidate class="reveal">
      <div class="field" id="f-name"><label for="name">Patient name</label><input id="name" name="name" required autocomplete="name"><span class="err">Please enter the patient's name.</span></div>
      <div class="field" id="f-email"><label for="email">Email</label><input id="email" type="email" name="email" required autocomplete="email"><span class="err">Please enter a valid email address.</span></div>
      <div class="field" id="f-phone"><label for="phone">Contact number</label><input id="phone" type="tel" name="phone" required autocomplete="tel"><span class="err">Please enter a valid phone number (7–15 digits).</span></div>
      <div class="field" id="f-date"><label for="date">Preferred date</label><input id="date" type="date" name="date" required><span class="err">Please choose a future date.</span></div>
      <div class="field full" id="f-type"><label for="type">Consultation type</label>
        <select id="type" name="type" required>
          <option value="">Select an option</option>
          <option>New consultation</option>
          <option>Follow-up</option>
          <option>Second opinion</option>
          <option>Procedure planning</option>
        </select>
        <span class="err">Please choose a consultation type.</span>
      </div>
      <div class="field full" id="f-msg"><label for="msg">Message (optional)</label><textarea id="msg" name="message" maxlength="800"></textarea></div>
      <p class="form-note">Your details are used only to respond to this enquiry. <!-- Connect a secure endpoint (for example a form service) by setting FORM_ENDPOINT below. --></p>
      <div class="success" id="success" role="status">Thank you. Your enquiry has been received and the clinic will respond to confirm.</div>
      <button class="btn btn-gold" type="submit">Send Enquiry</button>
    </form>
  </div>
</section>

<!-- CONTACT -->
<section id="contact">
  <div class="wrap contact-grid">
    <div class="reveal">
      <span class="kicker">Contact</span>
      <h2>Visit the clinic</h2>
      <ul class="info">
        <li><i class="fa-solid fa-envelope"></i><div><small>Professional email</small><a href="mailto:[email@hospital.org]">[email@hospital.org]</a></div></li>
        <li><i class="fa-solid fa-phone"></i><div><small>Contact number</small><a href="tel:+0000000000">[+00 000 000 0000]</a></div></li>
        <li><i class="fa-solid fa-location-dot"></i><div><small>Hospital address</small>[Street, Area, City, Postcode]</div></li>
        <li><i class="fa-solid fa-clock"></i><div><small>Consultation hours</small>[Mon–Fri, 00:00–00:00]</div></li>
        <li><i class="fa-solid fa-globe"></i><div><small>Hospital website</small><a href="https://[hospital-website]" target="_blank" rel="noopener">[hospital-website]</a></div></li>
      </ul>
    </div>
    <div class="reveal">
      <div class="img-frame" style="aspect-ratio:4/3">
        <!-- Replace the query with the hospital's address to embed the correct map. -->
        <iframe title="Hospital location map" src="https://www.google.com/maps?q=hospital&output=embed" style="width:100%;height:100%;border:0" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
    </div>
  </div>
</section>

<!-- FOOTER -->
<footer>
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <h4>Dr. [Full Name]</h4>
        <p>[Designation], [Speciality]. A short professional introduction goes here in one or two sentences.</p>
        <div class="socials">
          <a href="#" aria-label="LinkedIn" rel="noopener"><i class="fa-brands fa-linkedin-in"></i></a>
          <a href="#" aria-label="Email"><i class="fa-solid fa-envelope"></i></a>
          <a href="#" aria-label="Hospital profile" rel="noopener"><i class="fa-solid fa-hospital"></i></a>
        </div>
      </div>
      <div><h4>Navigate</h4><ul><li><a href="#about">About</a></li><li><a href="#experience">Experience</a></li><li><a href="#publications">Publications</a></li><li><a href="#contact">Contact</a></li></ul></div>
      <div><h4>Specialisations</h4><ul><li><a href="#specialisations">[Speciality One]</a></li><li><a href="#specialisations">[Speciality Two]</a></li><li><a href="#specialisations">[Speciality Three]</a></li></ul></div>
      <div><h4>Affiliation</h4><ul><li>[Hospital Name]</li><li>[Department]</li><li><a href="#appointment">Appointment enquiry</a></li></ul></div>
    </div>
    <div class="disclaimer">
      <span>&copy; <span id="year"></span> Dr. [Full Name]. All rights reserved.</span>
      <span>This website provides general professional information only. It is not medical advice and does not create a doctor–patient relationship.</span>
      <a href="#privacy">Privacy policy</a>
    </div>
  </div>
</footer>

<button id="toTop" aria-label="Back to top"><i class="fa-solid fa-arrow-up"></i></button>

<div id="lightbox" role="dialog" aria-modal="true" aria-label="Image preview">
  <button class="close" id="lbClose" aria-label="Close">&times;</button>
  <div class="lb-box">
    <div class="img-frame"><img id="lbImg" src="" alt=""></div>
    <p id="lbCap"></p>
  </div>
</div>

<!-- Font Awesome for icons -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/js/all.min.js" defer></script>

<script>
/* ============ EDITABLE CONTENT (replace placeholders here) ============ */
const CONTENT = {
  specialisations: [
    { icon:"fa-heart-pulse", title:"[Speciality One]", text:"[One-sentence explanation of this clinical area.]", more:"[Optional detail: conditions treated, procedures, services.]", img:"https://images.unsplash.com/photo-1530497610245-94d3c93d2d4b?auto=format&fit=crop&w=900&q=80" },
    { icon:"fa-brain", title:"[Speciality Two]", text:"[One-sentence explanation of this clinical area.]", more:"[Optional detail.]", img:"https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=900&q=80" },
    { icon:"fa-bone", title:"[Speciality Three]", text:"[One-sentence explanation of this clinical area.]", more:"[Optional detail.]", img:"https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80" }
  ],
  timeline: [
    { date:"[Year] – Present", role:"Senior Consultant, [Speciality]", place:"[Hospital Name]", detail:"[Clinical leadership, teaching or key responsibilities.]", current:true },
    { date:"[Year] – [Year]", role:"Consultant, [Speciality]", place:"[Previous Hospital]", detail:"[Milestones, programmes or units led.]" },
    { date:"[Year] – [Year]", role:"Registrar / Fellow", place:"[Training Institution]", detail:"[Training focus and supervision.]" }
  ],
  education: [
    { degree:"MBBS", inst:"[University]", year:"[Year]", spec:"Medicine and Surgery" },
    { degree:"MD / MS", inst:"[University]", year:"[Year]", spec:"[Specialisation]" },
    { degree:"DM / MCh / DNB", inst:"[University]", year:"[Year]", spec:"[Super-specialisation]" },
    { degree:"Fellowship", inst:"[Body or Institution]", year:"[Year]", spec:"[Programme]" }
  ],
  achievements: [
    { title:"[Medical Excellence Award]", year:"[Year]", text:"[Awarding body and reason.]" },
    { title:"[Research Award]", year:"[Year]", text:"[Awarding body and project.]" },
    { title:"[Professional Membership]", year:"[Year]", text:"[Society name and standing.]" }
  ],
  publications: [
    { title:"[Research paper title]", journal:"[Journal name]", year:2024, authors:"[Author list]", doi:"https://doi.org/[doi]", cat:"Research" },
    { title:"[Case study title]", journal:"[Journal name]", year:2023, authors:"[Author list]", doi:"https://doi.org/[doi]", cat:"Case study" },
    { title:"[Book chapter title]", journal:"[Book title, publisher]", year:2022, authors:"[Author list]", doi:"", cat:"Book chapter" },
    { title:"[Conference presentation title]", journal:"[Conference name]", year:2025, authors:"[Presenter]", doi:"", cat:"Conference" }
  ],
  affiliations: [
    { hospital:"[Hospital Name]", loc:"[City, Country]", dept:"[Department]", role:"Senior Consultant", url:"https://[hospital-website]" },
    { hospital:"[Hospital Name]", loc:"[City, Country]", dept:"[Department]", role:"Consultant", url:"https://[hospital-website]" }
  ],
  gallery: [
    { src:"https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=1000&q=80", alt:"Modern hospital corridor", cap:"[Hospital environment]", cls:"h140" },
    { src:"https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80", alt:"Medical conference audience", cap:"[Conference, year]", cls:"h160" },
    { src:"https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=80", alt:"Research laboratory with equipment", cap:"[Research laboratory]", cls:"h120" },
    { src:"https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1000&q=80", alt:"Medical team in a hospital", cap:"[Healthcare team]", cls:"h140" },
    { src:"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80", alt:"Diagnostic medical equipment", cap:"[Medical equipment]", cls:"h120" },
    { src:"https://images.unsplash.com/photo-1588702547923-7093a6c3ba33?auto=format&fit=crop&w=1000&q=80", alt:"Academic seminar with speaker", cap:"[Seminar, year]", cls:"h160" }
  ],
  media: [
    { title:"[Guest lecture or seminar]", date:"[Date]", text:"[Description and host institution.]", link:"" },
    { title:"[Workshop]", date:"[Date]", text:"[Description and organiser.]", link:"" },
    { title:"[Public health awareness event]", date:"[Date]", text:"[Description.]", link:"" }
  ],
  testimonials: [
    { q:"[Consented, anonymised patient feedback goes here.]", by:"Patient, [age range]" },
    { q:"[Verified professional recommendation goes here.]", by:"[Colleague role], [Institution]" }
  ]
};

/* ============ HELPERS ============ */
const $ = (s, c=document) => c.querySelector(s);
const $$ = (s, c=document) => [...c.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FORM_ENDPOINT = ""; // e.g. a secure form service URL. Leave empty to keep the form local-only.

/* ============ RENDER DYNAMIC SECTIONS ============ */
$('#specGrid').innerHTML = CONTENT.specialisations.map(s => `
  <article class="spec" tabindex="-1">
    <div class="img-frame"><img src="${s.img}" alt="${s.title} clinical setting" loading="lazy"></div>
    <div class="spec-body">
      <i class="fa-solid ${s.icon} spec-icon" aria-hidden="true"></i>
      <h3>${s.title}</h3>
      <p>${s.text}</p>
      <button class="learn" aria-expanded="false">Learn more</button>
      <p class="more">${s.more}</p>
    </div>
  </article>`).join('');

$('#timeline').insertAdjacentHTML('beforeend', CONTENT.timeline.map(t => `
  <div class="tl-item reveal ${t.current ? 'current' : ''}">
    <div class="tl-date">${t.date}</div>
    <h3>${t.role}</h3>
    <p><strong style="font-weight:500">${t.place}</strong><br>${t.detail}</p>
  </div>`).join(''));

$('#eduList').innerHTML = CONTENT.education.map(e => `
  <div class="edu reveal"><div class="yr">${e.year}</div><h3>${e.degree}</h3><div class="inst">${e.inst}</div><div class="inst">${e.spec}</div></div>`).join('');

$('#achGrid').innerHTML = CONTENT.achievements.map(a => `
  <div class="ach-card reveal"><div class="yr">${a.year}</div><h3>${a.title}</h3><p>${a.text}</p></div>`).join('');

$('#affGrid').innerHTML = CONTENT.affiliations.map(a => `
  <a class="aff reveal" href="${a.url}" target="_blank" rel="noopener">
    <h3>${a.hospital}</h3><div class="loc"><i class="fa-solid fa-location-dot"></i> ${a.loc}</div>
    <div class="dept">${a.dept}</div><div class="loc">${a.role}</div>
  </a>`).join('');

$('#masonry').innerHTML = CONTENT.gallery.map((g,i) => `
  <button data-i="${i}" aria-label="Open image: ${g.alt}">
    <div class="img-frame ${g.cls}"><img src="${g.src}" alt="${g.alt}" loading="lazy"></div>
    <span class="cap">${g.cap}</span>
  </button>`).join('');

$('#mediaGrid').innerHTML = CONTENT.media.map(m => `
  <div class="ach-card reveal"><div class="yr">${m.date}</div><h3>${m.title}</h3><p>${m.text}</p>
  ${m.link ? `<a href="${m.link}" target="_blank" rel="noopener" class="learn">View event</a>` : ''}</div>`).join('');

$('#slider').innerHTML = CONTENT.testimonials.map((t,i) => `
  <figure class="slide ${i===0?'active':''}"><q>${t.q}</q><small>${t.by}</small></figure>`).join('');
$('#dots').innerHTML = CONTENT.testimonials.map((_,i) => `<button aria-label="Show testimonial ${i+1}" class="${i===0?'active':''}"></button>`).join('');

/* Publications with category filters and search */
const cats = ['All', ...new Set(CONTENT.publications.map(p => p.cat))];
let activeCat = 'All';
$('#pubFilters').innerHTML = cats.map(c => `<button class="filter ${c==='All'?'active':''}" data-cat="${c}" aria-pressed="${c==='All'}">${c}</button>`).join('');
function renderPubs(){
  const q = $('#pubSearch').value.trim().toLowerCase();
  const list = CONTENT.publications.filter(p =>
    (activeCat==='All' || p.cat===activeCat) &&
    (!q || `${p.title} ${p.journal} ${p.year} ${p.authors}`.toLowerCase().includes(q)));
  $('#pubList').innerHTML = list.map(p => `
    <article class="pub">
      <div>
        <h3>${p.title}</h3>
        <div class="meta">${p.authors}</div>
        <div class="meta"><span class="journal">${p.journal}</span>, ${p.year}</div>
      </div>
      ${p.doi ? `<a class="doi" href="${p.doi}" target="_blank" rel="noopener">DOI</a>` : `<span class="meta">${p.cat}</span>`}
    </article>`).join('');
  $('#pubEmpty').style.display = list.length ? 'none' : 'block';
}
$('#pubFilters').addEventListener('click', e => {
  const b = e.target.closest('.filter'); if(!b) return;
  activeCat = b.dataset.cat;
  $$('.filter').forEach(f => { f.classList.toggle('active', f===b); f.setAttribute('aria-pressed', f===b); });
  renderPubs();
});
$('#pubSearch').addEventListener('input', renderPubs);
renderPubs();

/* ============ NAVIGATION ============ */
const header = $('#top');
const onScroll = () => {
  header.classList.toggle('solid', scrollY > 40);
  const h = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.width = (scrollY / h * 100) + '%';
  $('#toTop').classList.toggle('show', scrollY > 600);
  const tl = $('#timeline'), tp = $('#tlProgress');
  if (tl) { const r = tl.getBoundingClientRect(); const pct = Math.min(Math.max((innerHeight*.6 - r.top)/r.height,0),1); tp.style.height = (pct*100)+'%'; }
};
addEventListener('scroll', onScroll, {passive:true});

const burger = $('#burger'), menu = $('#menu');
burger.addEventListener('click', () => {
  const open = !menu.classList.contains('open');
  menu.classList.toggle('open', open); burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
$$('#menu a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open'); burger.classList.remove('open'); burger.setAttribute('aria-expanded', false);
}));

const links = $$('#menu a');
const spy = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main section, section[id]').forEach(s => spy.observe(s));

$('#toTop').addEventListener('click', () => scrollTo({top:0, behavior: reduce ? 'auto' : 'smooth'}));

/* Theme toggle with saved preference */
const root = document.documentElement;
const saved = localStorage.getItem('theme');
if (saved) root.dataset.theme = saved;
function syncThemeIcon(){ $('#themeBtn i').className = root.dataset.theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon'; }
$('#themeBtn').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', root.dataset.theme); syncThemeIcon();
});
syncThemeIcon();

/* ============ LOADER + REVEALS ============ */
addEventListener('load', () => setTimeout(() => $('#loader').classList.add('done'), reduce ? 0 : 500));
$('#year').textContent = new Date().getFullYear();

const revealIO = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); }
}), { threshold: .15 });
$$('.reveal').forEach(el => revealIO.observe(el));

/* Count-up statistics: values are editable placeholders (0 until verified) */
const countIO = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  const el = en.target, end = +el.dataset.count || 0;
  if (reduce || !end) { el.textContent = end; countIO.unobserve(el); return; }
  const dur = 1800, t0 = performance.now();
  const step = t => { const p = Math.min((t - t0)/dur, 1), e = 1 - Math.pow(1-p, 3);
    el.textContent = Math.round(end * e).toLocaleString(); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step); countIO.unobserve(el);
}), { threshold: .5 });
$$('.stat .num').forEach(n => countIO.observe(n));

/* Timeline entrance */
/* Tilt effect on specialisation cards */
if (!reduce && matchMedia('(hover:hover)').matches) {
  $$('.spec').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect(), x = (e.clientX - r.left)/r.width - .5, y = (e.clientY - r.top)/r.height - .5;
      card.style.transform = `perspective(900px) rotateX(${-y*6}deg) rotateY(${x*8}deg)`;
    });
    card.addEventListener('mouseleave', () => card.style.transform = '');
  });
}

/* Specialisation "Learn more" toggles */
$$('.learn').forEach(btn => btn.addEventListener('click', () => {
  const card = btn.closest('.spec'); const open = card.classList.toggle('open');
  btn.textContent = open ? 'Show less' : 'Learn more'; btn.setAttribute('aria-expanded', open);
}));

/* Testimonial slider */
let slideIdx = 0; const slides = $$('.slide'), dots = $$('#dots button');
function show(i){ slides.forEach((s,k)=>s.classList.toggle('active',k===i)); dots.forEach((d,k)=>d.classList.toggle('active',k===i)); slideIdx = i; }
dots.forEach((d,i) => d.addEventListener('click', () => show(i)));
if (slides.length > 1 && !reduce) setInterval(() => show((slideIdx+1) % slides.length), 6500);

/* Gallery lightbox */
const lb = $('#lightbox');
$$('#masonry button').forEach(btn => btn.addEventListener('click', () => {
  const g = CONTENT.gallery[btn.dataset.i];
  $('#lbImg').src = g.src; $('#lbImg').alt = g.alt; $('#lbCap').textContent = g.cap;
  lb.classList.add('open'); $('#lbClose').focus();
}));
const closeLb = () => lb.classList.remove('open');
$('#lbClose').addEventListener('click', closeLb);
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
addEventListener('keydown', e => { if (e.key === 'Escape') { closeLb(); menu.classList.remove('open'); burger.classList.remove('open'); } });

/* Appointment form validation and submission */
const form = $('#apptForm');
const rules = {
  name:  v => v.trim().length >= 2,
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
  phone: v => /^\+?[\d\s()-]{7,20}$/.test(v.trim()) && v.replace(/\D/g,'').length >= 7,
  date:  v => v && new Date(v) >= new Date(new Date().toDateString()),
  type:  v => v !== ''
};
const fieldMap = { name:'f-name', email:'f-email', phone:'f-phone', date:'f-date', type:'f-type' };
form.addEventListener('submit', async e => {
  e.preventDefault();
  let ok = true;
  Object.keys(rules).forEach(k => {
    const valid = rules[k](form[k].value);
    $('#' + fieldMap[k]).classList.toggle('invalid', !valid);
    if (!valid && ok) { form[k].focus(); ok = false; }
  });
  if (!ok) return;
  const data = Object.fromEntries(new FormData(form));
  if (FORM_ENDPOINT) {
    try {
      const res = await fetch(FORM_ENDPOINT, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(res.status);
    } catch (err) {
      alert('Your enquiry could not be sent. Please try again or contact the clinic directly.');
      return;
    }
  }
  $('#success').style.display = 'block';
  form.reset();
});

/* ============ THREE.JS: 3D MEDICAL CROSS ============ */
(function initCross(){
  const wrap = $('#cross-wrap');
  if (!wrap || reduce || typeof THREE === 'undefined') return;
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(40, 1, .1,100); cam.position.z = 6;
  const renderer = new THREE.WebGLRenderer({ alpha:true, antialias:true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  wrap.appendChild(renderer.domElement);
  const mat = new THREE.MeshStandardMaterial({ color: 0xC6A56B, metalness:.85, roughness:.25 });
  const group = new THREE.Group();
  const bar1 = new THREE.Mesh(new THREE.BoxGeometry(2.2,.55,.55), mat);
  const bar2 = new THREE.Mesh(new THREE.BoxGeometry(.55,2.2,.55), mat);
  group.add(bar1, bar2); scene.add(group);
  const light = new THREE.DirectionalLight(0xffffff, 1.2); light.position.set(3,4,5); scene.add(light);
  scene.add(new THREE.AmbientLight(0xffffff, .6));
  let tx=0, ty=0;
  addEventListener('pointermove', e => { tx = (e.clientX/innerWidth - .5); ty = (e.clientY/innerHeight - .5); }, {passive:true});
  const resize = () => { const s = wrap.clientWidth; renderer.setSize(s, s, false); cam.aspect = 1; cam.updateProjectionMatrix(); };
  resize(); addEventListener('resize', resize);
  const clock = new THREE.Clock(); let visible = true;
  new IntersectionObserver(en => visible = en[0].isIntersecting).observe(wrap);
  (function loop(){
    requestAnimationFrame(loop);
    if (!visible) return;
    const t = clock.getElapsedTime();
    group.rotation.y += (tx*.8 + t*.002 - group.rotation.y) * .04;
    group.rotation.x += (ty*.5 - group.rotation.x) * .04;
    group.position.y = Math.sin(t*.8) * .08;
    renderer.render(scene, cam);
  })();
})();

/* ============ FLOATING PARTICLES (canvas, lightweight) ============ */
(function initParticles(){
  const host = $('#particles');
  if (!host || reduce) return;
  const c = document.createElement('canvas'); host.appendChild(c);
  const ctx = c.getContext('2d'); let pts = [];
  const size = () => { c.width = host.clientWidth * devicePixelRatio; c.height = host.clientHeight * devicePixelRatio; ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
    pts = Array.from({length: Math.min(40, Math.floor(host.clientWidth/30))}, () => ({ x:Math.random()*host.clientWidth, y:Math.random()*host.clientHeight, r:Math.random()*1.6+.4, v:Math.random()*.25+.05 })); };
  size(); addEventListener('resize', size);
  (function draw(){
    requestAnimationFrame(draw);
    ctx.clearRect(0,0,host.clientWidth,host.clientHeight);
    ctx.fillStyle = 'rgba(198,165,107,.55)';
    pts.forEach(p => { p.y -= p.v; if (p.y < -4) p.y = host.clientHeight + 4; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill(); });
  })();
})();

/* Hero parallax (light touch) */
if (!reduce) addEventListener('scroll', () => {
  const f = $('.hero-portrait .img-frame'); if (f && scrollY < innerHeight) f.style.transform = `translateY(${scrollY*.08}px)`;
}, {passive:true});

/* Scroll-triggered timeline item reveal */
const tlIO = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); tlIO.unobserve(en.target);} }), { threshold:.3 });
$$('.tl-item').forEach(el => tlIO.observe(el));
</script>
</body>
</html>
