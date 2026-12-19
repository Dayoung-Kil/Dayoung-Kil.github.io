// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Journal articles, conference papers, and preprints.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-awards",
          title: "Awards",
          description: "Academic honors and competition awards",
          section: "Navigation",
          handler: () => {
            window.location.href = "/awards/";
          },
        },{id: "nav-patents",
          title: "Patents",
          description: "Patents and software registrations",
          section: "Navigation",
          handler: () => {
            window.location.href = "/patents/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Education, research, publications, awards, and academic service.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-the-paper-one-cycle-structured-pruning-via-stability-driven-subnetwork-search-has-been-accepted-to-wacv-2026",
          title: 'The paper One-Cycle Structured Pruning via Stability-Driven Subnetwork Search has been accepted to...',
          description: "",
          section: "News",},{id: "news-team-ssuper-power-finished-2nd-place-in-track-3-ai-generated-images-detection-of-the-2026-ieee-low-power-computer-vision-challenge-held-at-the-ecv-workshop-at-cvpr-2026-denver-co-sponsored-by-qualcomm",
          title: 'Team SSUPER_POWER finished 2nd place in Track 3 (AI Generated Images Detection) of...',
          description: "",
          section: "News",},{id: "news-filed-two-korean-patent-applications-추론-인식-프루닝-및-질의-유도-복원을-이용한-시각-언어-모델-추론-시스템-및-방법-application-no-10-2026-0101880-and-원-사이클-기반의-신경망-모델의-가지치기-방법-및-이를-수행하기-위한-컴퓨팅-장치-application-no-10-2026-0081765",
          title: 'Filed two Korean patent applications: 추론 인식 프루닝 및 질의 유도 복원을 이용한...',
          description: "",
          section: "News",},{id: "news-achieved-1st-place-in-the-mumu-mobile-unified-multimodal-understanding-track-of-the-8th-lsvos-challenge-at-eccv-2026-with-eumu-a-single-239m-parameter-model-that-jointly-performs-multi-concept-tagging-open-vocabulary-detection-and-captioning",
          title: 'Achieved 1st place in the MUMU (Mobile Unified Multimodal Understanding) Track of the...',
          description: "",
          section: "News",},{id: "news-two-first-author-papers-accepted-to-iclr-2027-beyond-2d-artifacts-geometric-cues-for-ai-generated-image-detection-and-mind-the-evidence-llm-aligned-visual-token-compression-for-vlms-both-with-dayoung-kil-as-first-author",
          title: 'Two first-author papers accepted to ICLR 2027! Beyond 2D Artifacts: Geometric Cues for...',
          description: "",
          section: "News",},{id: "projects-efficient-unified-multimodal-understanding",
          title: 'Efficient Unified Multimodal Understanding',
          description: "One compact model that tags images, detects open-vocabulary objects, and writes captions by sharing visual features and refining predictions across tasks.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/eumu/";
            },},{id: "projects-face-out",
          title: 'Face Out',
          description: "A web app that keeps a selected person visible while applying a mosaic to everyone else&#39;s face in a photo or video.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/face-out/";
            },},{id: "projects-ai-generated-image-detection-on-edge",
          title: 'AI-Generated Image Detection on Edge',
          description: "Our entry, SSUPER-AIGID, detects AI-generated images and explains its verdict entirely on a phone.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/lpcv-2026-aigid/";
            },},{id: "projects-lightweight-room-layout-estimation",
          title: 'Lightweight Room Layout Estimation',
          description: "A compact model that reconstructs the 3D layout of a room from a single panorama.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/room-layout-lightweight/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%64%61%79%6F%75%6E%67%6B%69%6C@%73%6F%6F%6E%67%73%69%6C.%61%63.%6B%72", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-1341-4734", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=UhhLl8AAAAAJ", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/Dayoung-Kil", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/dayoung-kil", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
