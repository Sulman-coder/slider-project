document.addEventListener("DOMContentLoaded", () => {
  const mainDisplay = document.getElementById("mainDisplay");
  const caption = document.getElementById("caption");
  const thumbnails = document.querySelectorAll(".thumb");
  const navDots = document.querySelectorAll(".nav-dots input");
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");

  let currentIndex = 0;
  let popunderShown = false; // Popunder sirf ek dafa aur sirf first slide ke liye

  function showSlide(index) {
    if(index < 0) index = thumbnails.length - 1;
    if(index >= thumbnails.length) index = 0;
    currentIndex = index;

    const thumb = thumbnails[index];
    const type = thumb.getAttribute("data-type");
    const src = thumb.getAttribute("data-src");
    const cap = thumb.getAttribute("data-caption");

    // Purana media clear karo
    mainDisplay.querySelectorAll("img, video").forEach(el => el.remove());

    if(type === "image"){
      const img = document.createElement("img");
      img.src = src;
      mainDisplay.insertBefore(img, caption);
 
    } // JS mein video load karne ka logic
// Purana media remove karo
mainDisplay.querySelectorAll("img, video, iframe").forEach(el => el.remove());

if(type === "image"){
  const img = document.createElement("img");
  img.src = src;
  mainDisplay.insertBefore(img, caption); // caption ke pehle
} else if(type === "video"){
  const iframe = document.createElement("iframe");
  iframe.src = src + "?rel=0&autoplay=1";
  iframe.frameBorder = "0";
  iframe.allow = "autoplay; encrypted-media";
  iframe.allowFullscreen = true;   
iframe.style.position = "absolute";
iframe.style.top = "0";
iframe.style.left = "0";
iframe.style.width = "100%";
iframe.style.height = "100%";
iframe.style.zIndex = "1"; // iframe peeche

  mainDisplay.insertBefore(iframe, caption); // caption ke pehle
}




    // Caption reset
    caption.textContent = cap;
    caption.className = "caption";

    //  Popunder only for first slide & only once
    const existingPop = document.querySelector(".popunder");
    if(existingPop) existingPop.remove(); // Pehle remove karo agar koi ho

    if(index === 0 && !popunderShown){
      const pop = document.createElement("div");
      pop.className = "popunder";
      pop.innerHTML = `
        <h2>MAKE YOUR YATCHING EXPERIENCE ABSOLUTE</h2>
        <p>Top Italian quality is a distinctive characteristic of Absolute Yachts design,
        all our products have refined beauty, great versatility, and uncompromised functionality.</p>
        <button class="hide-btn">HIDE</button>
      `;
      mainDisplay.appendChild(pop);

      setTimeout(() => pop.classList.add("show"), 50);

      pop.querySelector(".hide-btn").addEventListener("click", () => {
        pop.style.display = "none";
      });

      popunderShown = true; // 🔒 Dobara nahi show hoga
    }

    //  Sixth slide special caption/logo
    // if(index === 6){
      // caption.classList.add("last-slide");
      // caption.innerHTML = `
        // <img src="images/logo.png" alt="Logo" style="width:30px;  margin:23px auto 15px;">
        // <div>
          // <a ="https://www.absoluteyachts.com/en/" target="_blank" style="color:gold; text-decoration:none; font-size:22px; font-weight:bold;">
            // VISIT OUR WEBSITE FOR MORE INFORMATION
          // </a>
        // </div>
      // `;
    // }
if(index === 6){
  caption.classList.add("last-slide");
  caption.innerHTML = `
    <img src="images/logo.png" alt="Logo">
    <div>
      <a href="https://www.absoluteyachts.com/en/" target="_blank" 
         style="color:gold; text-decoration:none; font-size:22px; font-weight:bold;">
        VISIT OUR WEBSITE FOR MORE INFORMATION
      </a>
    </div>
  `;
}


    // Update radio dots
    navDots.forEach(dot => dot.checked = false);
    if(navDots[index]) navDots[index].checked = true;
  }

  // Arrow events
  prev.addEventListener("click", () => showSlide(currentIndex - 1));
  next.addEventListener("click", () => showSlide(currentIndex + 1));

  // Thumbnails click
  thumbnails.forEach((thumb, index) => {
    thumb.addEventListener("click", () => showSlide(index));
  });

  // Radio dots click
  navDots.forEach((dot, index) => {
    dot.addEventListener("change", () => showSlide(index));
  });

  // Initialize first slide
  showSlide(0);
});




