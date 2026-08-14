/* =====================================================
   ELEMENTS
===================================================== */

const introScreen =
  document.getElementById("intro-screen");

const profilesScreen =
  document.getElementById("profiles-screen");

const homeScreen =
  document.getElementById("home-screen");

const introVideo =
  document.getElementById("intro-video");

const skipIntro =
  document.getElementById("skip-intro");

// =====================================================
// INTRO SOUND
// =====================================================

introVideo.muted = false;

introVideo.volume = 1;

introVideo.play().catch(() => {

  console.log(
    "Browser blocked autoplay with sound."
  );

});


/* =====================================================
   PROFILE DATA
===================================================== */

const profiles = {


  /* ===================================================
     BIRTHDAY GIRL
  =================================================== */

  birthday: {

    name: "Birthday Girl",

    avatar: "img1.jpg",

    hero: "img2.jpg",

    title:
      "HAPPY<br>BIRTHDAY",

    description:
      "      Another year of you, another year of beautiful memories waiting to be made. <strong>Happy Birthday, my favourite person.</strong>",

    heading:
      "For the main character of today ❤️",

    message:
      "Happy Birthday! May your new season be filled with unforgettable moments, crazy adventures, beautiful memories, and everything you've been wishing for.",

    letterMessage:
      "If life were a Netflix series, you'd definitely be the character everyone waits for every week.",

    memories: [

      "img3.jpg",
      "img4.jpg",
      "img5.jpg",
      "img6.jpg",
      "img7.jpg",
      "img8.jpg"

    ],

    posters: [

      "img9.jpg",
      "img10.jpg",
      "img11.jpg",
      "img12.jpg",
      "img13.jpg"

    ],

    videos: [

      "vid1.mp4",
      "vid2.mp4",
      "vid3.mp4"

    ]

  },


  /* ===================================================
     KANIMAA
  =================================================== */

  kanimaa: {

    name: "Kanimaa",

    avatar: "imgKanimaa.jpg",

    hero: "kanimaaHero.jpg",

    title:
      "HAPPY<br>BIRTHDAY<br>KANIMAA",

    description:
      "Welcome to your very own Netflix Original. The season of Kanimaa and Thalapathy.",

    message:
      "Happy Birthday, Kanimaa! Here's to another beautiful season of your life, filled with laughter, unforgettable memories, crazy adventures and all the happiness you deserve.",

    letterMessage:
      "My Kanimaa ❤️ Happy Birthday to the woman who somehow manages to make my heart race with just a look, a smile, or the way she says my name. I don't just love the beautiful moments with you, I love the little things too. Your voice, your laugh, your attitude, the way you tease me, and that irresistible side of you that makes it impossible for me to stay away. You are beautiful in ways that go far beyond what I can put into words. And honestly, sometimes I just want to pull you close, look into your eyes, and remind you exactly how much you mean to me. On your birthday, I hope you feel as desired, adored, and loved as you truly are. Here's to another year of you being dangerously beautiful, irresistibly adorable, and completely impossible for me to get enough of. Happy Birthday, Kanimaa. ❤️‍🔥 Tonight, you're not just the birthday girl. You're my favorite person, my favorite temptation, and my favorite reason to smile.",

    memories: [

      "kanimaa1.jpg",
      "kanimaa2.jpg",
      "kanimaa3.png",
      "kanimaa4.png",
      "kanimaa5.jpg",
      "kanimaa6.jpg"

    ],

    posters: [

      "kanimaa7.jpg",
      "kanimaa8.jpg",
      "kanimaa9.jpg",
      "kanimaa10.jpg",
      "kanimaa11.jpg"

    ],

    videos: [

      "kanimaaVid1.mp4",
      "kanimaaVid2.mp4",
      "kanimaaVid3.mp4"

    ]

  }

};


/* =====================================================
   INTRO
===================================================== */

function showProfiles() {

  introScreen.classList.add("hidden");

  profilesScreen.classList.remove("hidden");


  profilesScreen.animate(

    [

      {
        opacity: 0,
        transform: "scale(1.03)"
      },

      {
        opacity: 1,
        transform: "scale(1)"
      }

    ],

    {

      duration: 600,

      easing: "ease-out"

    }

  );

}


introVideo.addEventListener(
  "ended",
  showProfiles
);


skipIntro.addEventListener(
  "click",
  () => {

    introVideo.pause();

    showProfiles();

  }
);


/* =====================================================
   LOAD SELECTED PROFILE
===================================================== */

function loadProfile(profileID) {


  const profile =
    profiles[profileID];


  if (!profile) {

    console.error(
      "Profile not found:",
      profileID
    );

    return;

  }

  /* =====================================================
   BACK TO PROFILE SELECTION
===================================================== */

const backToProfiles =
  document.getElementById("back-to-profiles");


backToProfiles.addEventListener(
  "click",
  () => {

    // Hide home
    homeScreen.classList.add("hidden");

    // Show profile screen
    profilesScreen.classList.remove("hidden");

    // Go to top
    window.scrollTo(0, 0);

  }
);


  /* ===================================================
     NAVBAR
  =================================================== */

  document.getElementById(
    "nav-avatar"
  ).src =
    profile.avatar;


  /* ===================================================
     HERO
  =================================================== */

  document.getElementById(
    "hero-image"
  ).src =
    profile.hero;


  document.getElementById(
    "birthday-title"
  ).innerHTML =
    profile.title;


  document.getElementById(
    "hero-description"
  ).innerHTML =
    profile.description;


  /* ===================================================
     BIRTHDAY MESSAGE
  =================================================== */

  document.getElementById(
    "birthday-heading"
  ).textContent =
    profile.heading;


  document.getElementById(
    "birthday-description"
  ).textContent =
    profile.message;


  /* ===================================================
     MEMORY IMAGES
  =================================================== */

  profile.memories.forEach(
    (image, index) => {

      const element =
        document.getElementById(
          `memory${index + 1}`
        );


      if (element) {

        element.src = image;

      }

    }
  );


  /* ===================================================
     POSTER IMAGES
  =================================================== */

  profile.posters.forEach(
    (image, index) => {

      const element =
        document.getElementById(
          `poster${index + 1}`
        );


      if (element) {

        element.src = image;

      }

    }
  );


 /* =====================================================
   VIDEOS + THUMBNAILS
===================================================== */

document
  .querySelectorAll(".video-card")
  .forEach(
    (card, index) => {

      const videoFile =
        profile.videos[index];


      if (!videoFile) return;


      /* ---------------------------------------------
         Update actual video that opens
      --------------------------------------------- */

      card.dataset.video =
        videoFile;


      /* ---------------------------------------------
         Update thumbnail video
      --------------------------------------------- */

      const thumbnail =
        card.querySelector(
          ".video-thumb video"
        );


      if (!thumbnail) return;


      // Stop old video
      thumbnail.pause();


      // Remove old video source
      thumbnail.removeAttribute(
        "src"
      );

      thumbnail.load();


      // Add current profile's video
      thumbnail.src =
        videoFile;


      thumbnail.muted = true;

      thumbnail.preload =
        "metadata";


      // Load new video
      thumbnail.load();


      // Show first frame
      thumbnail.addEventListener(
        "loadedmetadata",
        () => {

          try {

            thumbnail.currentTime = 0;

          } catch (error) {

            console.log(
              "Could not load video thumbnail."
            );

          }

        },
        {
          once: true
        }
      );

    }
  );


  /* ===================================================
     LETTER
  =================================================== */

  document.getElementById(
    "letter-name"
  ).textContent =
    `Dear ${profile.name},`;


  document.getElementById(
    "letter-message"
  ).textContent =
    profile.letterMessage;


  /* ===================================================
     SHOW HOME
  =================================================== */

  profilesScreen.classList.add(
    "hidden"
  );

  homeScreen.classList.remove(
    "hidden"
  );


  window.scrollTo(
    0,
    0
  );


  homeScreen.animate(

    [

      {
        opacity: 0
      },

      {
        opacity: 1
      }

    ],

    {

      duration: 700,

      easing: "ease-out"

    }

  );

}


/* =====================================================
   PROFILE SELECTION
===================================================== */

document
  .querySelectorAll(".profile-choice")
  .forEach(
    profile => {

      profile.addEventListener(
        "click",
        () => {

          const selectedProfile =
            profile.dataset.profile;


          loadProfile(
            selectedProfile
          );

        }
      );

    }
  );


/* =====================================================
   NAVBAR SCROLL
===================================================== */

window.addEventListener(
  "scroll",
  () => {

    const navbar =
      document.querySelector(
        ".navbar"
      );


    if (!navbar) return;


    navbar.classList.toggle(
      "scrolled",
      window.scrollY > 40
    );

  }
);


/* =====================================================
   IMAGE MODAL
===================================================== */

const mediaModal =
  document.getElementById(
    "media-modal"
  );

const modalImage =
  document.getElementById(
    "modal-image"
  );

const modalVideo =
  document.getElementById(
    "modal-video"
  );

const closeModal =
  document.getElementById(
    "close-modal"
  );


/* =====================================================
   MEMORY CLICK
===================================================== */

document
  .querySelectorAll(
    ".media-card, .poster-card"
  )
  .forEach(
    card => {

      card.addEventListener(
        "click",
        () => {

          const image =
            card.querySelector(
              "img"
            );


          if (!image) return;


          mediaModal.classList.remove(
            "hidden"
          );


          modalImage.src =
            image.src;


          modalImage.classList.remove(
            "hidden"
          );


          modalVideo.classList.add(
            "hidden"
          );


          modalVideo.pause();

        }
      );

    }
  );


/* =====================================================
   VIDEO CLICK
===================================================== */

document
  .querySelectorAll(
    ".video-card"
  )
  .forEach(
    card => {

      card.addEventListener(
        "click",
        () => {

          const video =
            card.dataset.video;


          if (!video) return;


          mediaModal.classList.remove(
            "hidden"
          );


          modalImage.classList.add(
            "hidden"
          );


          modalVideo.classList.remove(
            "hidden"
          );


          modalVideo.src =
            video;


          modalVideo.play()
            .catch(
              () => {}
            );

        }
      );

    }
  );


/* =====================================================
   CLOSE MEDIA MODAL
===================================================== */

function closeMediaModal() {

  mediaModal.classList.add(
    "hidden"
  );


  modalImage.removeAttribute(
    "src"
  );


  modalVideo.pause();


  modalVideo.removeAttribute(
    "src"
  );

}


closeModal.addEventListener(
  "click",
  closeMediaModal
);


mediaModal.addEventListener(
  "click",
  event => {

    if (
      event.target ===
      mediaModal
    ) {

      closeMediaModal();

    }

  }
);


/* =====================================================
   BIRTHDAY MESSAGE MODAL
===================================================== */

const messageModal =
  document.getElementById(
    "message-modal"
  );

const playMessage =
  document.getElementById(
    "play-message"
  );

const moreInfo =
  document.getElementById(
    "more-info"
  );

const closeMessage =
  document.getElementById(
    "close-message"
  );


playMessage.addEventListener(
  "click",
  () => {

    messageModal.classList.remove(
      "hidden"
    );

  }
);


moreInfo.addEventListener(
  "click",
  () => {

    messageModal.classList.remove(
      "hidden"
    );

  }
);


closeMessage.addEventListener(
  "click",
  () => {

    messageModal.classList.add(
      "hidden"
    );

  }
);


messageModal.addEventListener(
  "click",
  event => {

    if (
      event.target ===
      messageModal
    ) {

      messageModal.classList.add(
        "hidden"
      );

    }

  }
);


/* =====================================================
   ESC KEY
===================================================== */

document.addEventListener(
  "keydown",
  event => {

    if (
      event.key === "Escape"
    ) {

      closeMediaModal();

      messageModal.classList.add(
        "hidden"
      );

    }

  }
);