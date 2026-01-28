const music1 = document.getElementById("music1");
const music2 = document.getElementById("music2");

const image = document.getElementById("sceneImage");
const text = document.getElementById("sceneText");
const nextBtn = document.getElementById("nextBtn");

/* SCENES */
const scenes = [
  { type: "text", content: "Hey Keerthana" },
  { type: "text", content: "Vanakam di Maplae...\nkovilpatti la irunthu" },
  { type: "text", content: "⚠️ Warning!!! If cringe detected please skip" },

  

  { type: "text", content: "Your journey with the most stupidest person in the world" },

  { type: "imageText", image: "assets/images/img8.jpeg", text: "This is you" },
  { type: "imageText", image: "assets/images/img9.jpeg", text: "This is me" },

  { type: "imageText", image: "assets/images/img1.jpeg", text: "Indha rendu moonji epdi meet pannathu\nTution la thana\n\nEna dha school la onna padichalum tuition la tha pesa aramichom\nNyamabagam ulladha thozhiye!!" },

  { type: "imageText", image: "assets/images/img2.jpeg", text: "Tution ku padika vanthom ah nu lam theriyathu\nANA nalla timepass panom\n\nAna ena oru nalla photo kuda ila di Venna" },

  { type: "imageText", image: "assets/images/img4.jpeg", text: "Idhu namma school tour la eduthathu\n\nTrip nalladha pochuu...\nBut edho onnu miss ana mathiri irunthathu" },

  { type: "imageText", image: "assets/images/img3.jpeg", text: "Idhuvum adhe trip\nKFC ulla iruntha ellarum nammala weird ah pathanga\n\nAdhuvum nalla tha irunthathu" },

  { type: "text", content: "Trip la ellarum jolly ah irunthapo\nna mattum edho theditu irunthen\n(unake theriyum enna)\n\nAnyway mudinchi pochu\nAnalum nalla tha irunthathu" },

  { type: "switchMusic" },

  
{ 
    type: "text", 
    content: "Aduthathu Farewell\nClass la Nisha mam dresscode ketapo\nVaya koduthu girls saree tha katitu varanum nu solli\nPora vara ponnelam ena thiti... Yappa!!!" 
  },
  
  /* 10 */
  { 
    type: "text", 
    content: "But pakurathuku nalla thana di irunthenga\nAntha time lam school eh mudiya poguthuu nu romba feel pannitu irunthen\nBut enamo unalam na miss eh pannala :)\n\nsaniyan innum pohala" 
  },
  
  /* 11 */
  { 
    type: "imageText", 
    image: "assets/images/img5.jpeg", 
    text: "Moonja paru\nethoo vazhakaya ve thozhachitu irukura mari\n\nna ena solren\nWell anaiki apdi tha irunthe" 
  },
  
  /* 12 */
  { 
    type: "text", 
    content: "Cringe Alert --->\nClick next at your own risk" 
  },
  
  /* 13 */
  { 
    type: "text", 
    content: "Na school time la oru ponnu pinnadi paithiyam ah suthitu iruntha apo\nIntha paithiyathu kuda ye innoru paithiyam pesitu iruntha thu\nYen nu therla ethuku nu therla\n\nna enamo kadavul ta ketathu yarayoo\n\nAna avaru apo enaku koduthathu nenga tha\napo enaku avalo vaa therla\nipo theriyuthu" 
  },
  
  /* 14 */
  { 
    type: "imageText", 
    image: "assets/images/img10.jpeg", 
    text: "But indha moonji en kooda yethuku pesicho\ninnum ennala therinjika mudila\n\nOruthar sonnaru \"Dont try to find a reason for somebody's love\" nu\nso adha apdiye vittachu" 
  },
  
  /* 15 */
  { 
    type: "imageText", 
    image: "assets/images/img6.jpeg", 
    text: "Ipo intha pilla velaiki poga pora\nena solla nu therla summa poduvom\n\nCongrats ah ila na \n Therla \n _______\nNeeye blank la fill panniko" 
  },
  
  /* 16 */
  { 
    type: "text", 
    content: "aduthu ena solla\nvera onnum ila\n\nSo avalotha mudinchii" 
  },
  
  /* 17 */
  { 
    type: "text", 
    content: "Idho unakaga oru kavitha" 
  },
  
  /* 18 */
  { 
    type: "text", 
    content: "Click next ---->" 
  },
  
  /* 19 */
  { 
    type: "text", 
    content: "Innum oru thadava click next ---->" 
  },
  
  /* 20 */
  { 
    type: "text", 
    content: "last ah oru thadava --->" 
  },
  
  /* 21 */
  { 
    type: "text", 
    content: "Promise idhu tha last --->" 
  },
  
  /* 22 FINAL */
  { 
    type: "imageText", 
    image: "assets/images/img7.jpeg", 
    text: "Unnai enni parkayil\nkavithai kottuthu\nAdha eludha nenacha spelling mistake varuthu\n\nAvalodha\n\nMudinchi Kelambu kelambu" 
  }
  
];

let index = 0;

/* SHOW SCENE */
function showScene() {
    // Reset everything
    nextBtn.style.display = "block";

    image.classList.remove("show");
    text.classList.remove("show");
    nextBtn.classList.remove("show");
  
    image.style.display = "none";
    text.style.display = "none";
  
    const scene = scenes[index];
  
    // TEXT ONLY
    if (scene.type === "text") {
      setTimeout(() => {
        text.textContent = scene.content;
        text.style.display = "block";
        text.classList.add("show");
  
        // show button after text animation
        setTimeout(() => nextBtn.classList.add("show"), 600);
      }, 400);
    }
  
    // IMAGE + TEXT
    if (scene.type === "imageText") {
      setTimeout(() => {
        image.src = scene.image;
        image.style.display = "block";
  
        text.textContent = scene.text;
        text.style.display = "block";
  
        image.classList.add("show");
        text.classList.add("show");
  
        // show button AFTER image + text animation
        setTimeout(() => nextBtn.classList.add("show"), 1000);
      }, 400);
    }
  
    // MUSIC SWITCH
    if (scene.type === "switchMusic") {
        music1.pause();
        music2.play();
      
        // no text, no animation, just continue
        setTimeout(() => nextBtn.classList.add("show"), 400);
      }
      
  }
  
/* START */
showScene();

nextBtn.addEventListener("click", () => {
  if (index === 0) music1.play();

  index++;

  if (index < scenes.length) {
    showScene();
  } else {
    nextBtn.style.display = "none";
  }
});
