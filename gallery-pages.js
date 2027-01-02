/*
  Nabodiganta Coaching Center - Gallery Pages
  Add real photos/videos in the matching folders using the exact filenames below.
  Until a file exists, a helpful placeholder is shown automatically.
*/
(() => {
  const galleryRoot = document.querySelector("[data-gallery-page]");
  const galleryContainer = document.getElementById("galleryItems");
  if (!galleryRoot || !galleryContainer) return;

  const achievementItems = [
    {
      title: "পরীক্ষার ফলাফল",
      category: "একাডেমিক সাফল্য",
      type: "image",
      file: "achievements/achievement-01.webp",
      alt: "শিক্ষার্থীর পরীক্ষার ফলাফলের ছবি",
      summary: "এখানে শিক্ষার্থীর নাম, শ্রেণি, পরীক্ষার নাম ও ফলাফলের সংক্ষিপ্ত বিবরণ যোগ করুন।",
      details: "শিক্ষার্থীর নাম: [নাম যোগ করুন]\nশ্রেণি: [শ্রেণি যোগ করুন]\nপরীক্ষা: [পরীক্ষার নাম]\nফলাফল/অর্জন: [বিস্তারিত লিখুন]"
    },
    {
      title: "বিষয়ভিত্তিক অগ্রগতি",
      category: "শেখার অগ্রগতি",
      type: "image",
      file: "achievements/achievement-02.webp",
      alt: "বিষয়ভিত্তিক শিক্ষাগত অগ্রগতির ছবি",
      summary: "কোন বিষয়ে কী অগ্রগতি হয়েছে, সেই বিবরণ ও সংশ্লিষ্ট ছবি এখানে যোগ করুন।",
      details: "শিক্ষার্থীর নাম: [নাম যোগ করুন]\nবিষয়: [বিষয়ের নাম]\nঅর্জন: [অগ্রগতির বিবরণ লিখুন]\nসময়কাল: [সময়/শিক্ষাবর্ষ]"
    },
    {
      title: "বিশেষ অর্জন ও পুরস্কার",
      category: "বিশেষ স্বীকৃতি",
      type: "image",
      file: "achievements/achievement-03.webp",
      alt: "শিক্ষার্থীর পুরস্কার বা স্বীকৃতির ছবি",
      summary: "প্রতিযোগিতা, পুরস্কার বা বিশেষ স্বীকৃতির তথ্য ও ছবি এখানে যোগ করুন।",
      details: "শিক্ষার্থীর নাম: [নাম যোগ করুন]\nঅর্জন/পুরস্কার: [বিবরণ]\nআয়োজক/প্রতিযোগিতা: [নাম]\nতারিখ: [তারিখ]"
    },
    {
      title: "অন্যান্য সাফল্যের মুহূর্ত",
      category: "অনুপ্রেরণার গল্প",
      type: "image",
      file: "achievements/achievement-04.webp",
      alt: "শিক্ষার্থীদের সাফল্যের মুহূর্ত",
      summary: "শিক্ষার্থীদের অন্য কোনো অর্জন বা অনুপ্রেরণার গল্প এখানে যোগ করুন।",
      details: "শিক্ষার্থী/দল: [নাম]\nসাফল্যের বিবরণ: [বিস্তারিত]\nতারিখ: [তারিখ]"
    }
  ];

  const coachingItems = [
    {
      title: "কোচিং সেন্টারের পরিবেশ",
      category: "প্রতিষ্ঠান পরিচিতি",
      type: "image",
      file: "coaching-gallery/center-front.webp",
      alt: "নবদিগন্ত কোচিং সেন্টারের ছবি",
      summary: "কোচিং সেন্টারের পরিবেশ ও সামগ্রিক পরিচিতির ছবি এখানে যোগ করুন।",
      details: "ছবির বিবরণ: [বিস্তারিত লিখুন]\nস্থান: কিশামত করলা (দোলের পাঠ), দিনহাটা।"
    },
    {
      title: "শ্রেণিকক্ষ",
      category: "পাঠদানের পরিবেশ",
      type: "image",
      file: "coaching-gallery/classroom-01.webp",
      alt: "কোচিং সেন্টারের শ্রেণিকক্ষ",
      summary: "শ্রেণিকক্ষের ছবি এবং ব্যবস্থাপনা সম্পর্কে সংক্ষিপ্ত তথ্য এখানে যোগ করুন।",
      details: "শ্রেণিকক্ষের বিবরণ: [বিস্তারিত লিখুন]\nছবির তারিখ: [তারিখ যোগ করুন]"
    },
    {
      title: "শিক্ষার্থীদের কার্যক্রম",
      category: "শিক্ষামূলক কার্যক্রম",
      type: "image",
      file: "coaching-gallery/student-activity.webp",
      alt: "শিক্ষার্থীদের কার্যক্রমের ছবি",
      summary: "ক্লাস, অনুশীলন বা শিক্ষামূলক কার্যক্রমের ছবি এখানে যোগ করুন।",
      details: "কার্যক্রমের নাম: [নাম]\nবিবরণ: [বিস্তারিত]\nতারিখ: [তারিখ]"
    },
    {
      title: "ক্লাসের ভিডিও",
      category: "ভিডিও গ্যালারি",
      type: "video",
      file: "coaching-gallery/class-session-01.mp4",
      alt: "ক্লাসের ভিডিও",
      summary: "ক্লাসের ভিডিও ও সেই ক্লাসের বিষয়বস্তু সম্পর্কে তথ্য এখানে যোগ করুন।",
      details: "ভিডিওর বিষয়: [বিষয়]\nশ্রেণি: [শ্রেণি]\nবিবরণ: [বিস্তারিত লিখুন]"
    },
    {
      title: "বিশেষ শিক্ষামূলক আয়োজন",
      category: "ভিডিও গ্যালারি",
      type: "video",
      file: "coaching-gallery/learning-activity-01.mp4",
      alt: "বিশেষ শিক্ষামূলক আয়োজনের ভিডিও",
      summary: "বিশেষ ক্লাস, অনুষ্ঠান বা শিক্ষামূলক আয়োজনের ভিডিও এখানে যোগ করুন।",
      details: "আয়োজনের নাম: [নাম]\nতারিখ: [তারিখ]\nবিবরণ: [বিস্তারিত লিখুন]"
    }
  ];

  const items = galleryRoot.dataset.galleryPage === "achievements"
    ? achievementItems
    : coachingItems;

  const placeholder = (file, type) => {
    const frame = document.createElement("div");
    frame.className = "gallery-media-frame";

    const empty = document.createElement("div");
    empty.className = "gallery-media-placeholder";

    const icon = document.createElement("span");
    icon.className = "gallery-placeholder-icon";
    icon.textContent = type === "video" ? "▶" : "▧";

    const label = document.createElement("strong");
    label.textContent = type === "video" ? "ভিডিও যোগ করুন" : "ছবি যোগ করুন";

    const fileName = document.createElement("code");
    fileName.textContent = file;

    empty.append(icon, label, fileName);
    frame.appendChild(empty);

    if (type === "video") {
      const video = document.createElement("video");
      video.controls = true;
      video.preload = "metadata";
      video.setAttribute("aria-label", "গ্যালারি ভিডিও");
      const source = document.createElement("source");
      source.src = file;
      source.type = "video/mp4";
      video.appendChild(source);
      video.addEventListener("loadeddata", () => frame.classList.add("media-loaded"), { once: true });
      video.addEventListener("error", () => frame.classList.remove("media-loaded"));
      frame.appendChild(video);
      video.load();
    } else {
      const image = document.createElement("img");
      image.alt = "";
      image.loading = "lazy";
      image.addEventListener("load", () => frame.classList.add("media-loaded"), { once: true });
      image.addEventListener("error", () => frame.classList.remove("media-loaded"));
      image.src = file;
      frame.appendChild(image);
    }

    return frame;
  };

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "gallery-media-card";
    card.appendChild(placeholder(item.file, item.type));

    const body = document.createElement("div");
    body.className = "gallery-media-body";

    const category = document.createElement("span");
    category.className = "gallery-media-category";
    category.textContent = item.category;

    const title = document.createElement("h2");
    title.textContent = item.title;

    const summary = document.createElement("p");
    summary.textContent = item.summary;

    const more = document.createElement("button");
    more.type = "button";
    more.className = "gallery-more-btn";
    more.textContent = "Know More →";
    more.addEventListener("click", () => openDetails(item));

    body.append(category, title, summary, more);
    card.appendChild(body);
    galleryContainer.appendChild(card);
  });

  const modal = document.getElementById("galleryDetailModal");
  const modalTitle = document.getElementById("galleryModalTitle");
  const modalBody = document.getElementById("galleryModalBody");
  const closeButton = document.getElementById("galleryModalClose");
  let previousFocus = null;

  function openDetails(item) {
    if (!modal || !modalTitle || !modalBody) return;
    previousFocus = document.activeElement;
    modalTitle.textContent = item.title;
    modalBody.textContent = item.details;
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("gallery-modal-open");
    if (closeButton) closeButton.focus();
  }

  function closeDetails() {
    if (!modal) return;
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("gallery-modal-open");
    if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
  }

  if (closeButton) closeButton.addEventListener("click", closeDetails);
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeDetails();
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && modal.classList.contains("show")) closeDetails();
  });
})();
