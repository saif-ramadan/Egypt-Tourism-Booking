let stars = document.getElementById('stars');
let moon = document.getElementById('moon');
let mountains3 = document.getElementById('mountains3');
let mountains4 = document.getElementById('mountains4');
let river = document.getElementById('river');
let boat = document.getElementById('boat');
let logo = document.getElementById('link-logo');
let welcome = document.querySelector('.welcome');

const form = document.querySelector("form");
const journeySelect = document.getElementById("journey");
const timeSelect = document.getElementById("time");

window.addEventListener("scroll", () => {
    let value = window.scrollY;
    let w = innerWidth;
    //smallest width
    if (w < 600) {
        stars.style.left = value * 1 + "px";
        moon.style.top = value * 2 + "px";
        mountains3.style.top = value * 1 + "px";
        mountains4.style.top = value * 1 + "px";
        river.style.top = value + "px";
        boat.style.top = value + "px";
        boat.style.left = value * 1.5 + "px";
        welcome.style.fontSize = value + "px";
        if (value >= 80) {
            welcome.style.fontSize = 70 + "px";
            welcome.style.position = "fixed";
            if (value >= 200) {
                welcome.style.display = "none";
            } else {
                welcome.style.display = "block";
            }
            if (value >= 400) {
                logo.style.display = "none";
            } else {
                logo.style.display = "block";
            }
        }
        // LIGHT and NIGHT
        if (value >= 100) {
            document.querySelector(".main").style.background = 'linear-gradient(#376281,#10001f)';
        } else {
            document.querySelector(".main").style.background = 'linear-gradient(#200016,#10001f)';
        }
        //activation of navbar
        document.querySelectorAll("header ul li a").forEach(link => {
            link.classList.remove("active");
        });

        // حط active حسب السكروول
        if (value >= 48800) {
            document.getElementById("link-contact").classList.add("active");
        } else if (value >= 47500) {
            document.getElementById("link-trip").classList.add("active");
        } else if (value >= 29500) {
            document.getElementById("link-gallery").classList.add("active");
        } else if (value >= 6000) {
            document.getElementById("link-attractions").classList.add("active");
        } else if (value >= 1500) {
            document.getElementById("link-destinations").classList.add("active");
        } else {
            document.getElementById("home").classList.add("active");
        }

    }
    //medium width
    else if (w < 992) {
        stars.style.left = value * 1.5 + "px";
        moon.style.top = value * 3 + "px";
        mountains3.style.top = value * 1.2 + "px";
        mountains4.style.top = value * 1.1 + "px";
        river.style.top = value + "px";
        boat.style.top = value + "px";
        boat.style.left = value * 1.5 + "px";
        welcome.style.fontSize = value + "px";
        if (value >= 80) {
            welcome.style.fontSize = 100 + "px";
            welcome.style.position = "fixed";
            if (value >= 220) {
                welcome.style.display = "none";
            } else {
                welcome.style.display = "block";
            }
            if (value >= 430) {
                logo.style.display = "none";
            } else {
                logo.style.display = "block";
            }
        }
        // LIGHT and NIGHT
        if (value >= 120) {
            document.querySelector(".main").style.background = 'linear-gradient(#376281,#10001f)';
        } else {
            document.querySelector(".main").style.background = 'linear-gradient(#200016,#10001f)';
        }
        //activation of navbar
        document.querySelectorAll("header ul li a").forEach(link => {
            link.classList.remove("active");
        });

        // حط active حسب السكروول
        if (value >= 54000) {
            document.getElementById("link-contact").classList.add("active");
        } else if (value >= 52500) {
            document.getElementById("link-trip").classList.add("active");
        } else if (value >= 31000) {
            document.getElementById("link-gallery").classList.add("active");
        } else if (value >= 6500) {
            document.getElementById("link-attractions").classList.add("active");
        } else if (value >= 1500) {
            document.getElementById("link-destinations").classList.add("active");
        } else {
            document.getElementById("home").classList.add("active");
        }
    }
    //full width
    else {
        stars.style.left = value * 2 + "px";
        moon.style.top = value * 4 + "px";
        mountains3.style.top = value * 1.3 + "px";
        mountains4.style.top = value * 1.2 + "px";
        river.style.top = value + "px";
        boat.style.top = value + "px";
        boat.style.left = value * 2 + "px";
        welcome.style.fontSize = value + "px";
        if (value >= 100) {
            welcome.style.fontSize = 100 + "px";
            welcome.style.position = "fixed";
            if (value >= 430) {
                welcome.style.display = "none";
            } else {
                welcome.style.display = "block";
            }
            if (value >= 620) {
                logo.style.display = "none";
            } else {
                logo.style.display = "block";
            }
        }
        // LIGHT and NIGHT
        if (value >= 150) {
            document.querySelector(".main").style.background = 'linear-gradient(#376281,#10001f)';
        } else {
            document.querySelector(".main").style.background = 'linear-gradient(#200016,#10001f)';
        }
        //activation of navbar
        document.querySelectorAll("header ul li a").forEach(link => {
            link.classList.remove("active");
        });

        // حط active حسب السكروول
        if (value >= 48000) {
            document.getElementById("link-contact").classList.add("active");
        } else if (value >= 47000) {
            document.getElementById("link-trip").classList.add("active");
        } else if (value >= 19000) {
            document.getElementById("link-gallery").classList.add("active");
        } else if (value >= 3500) {
            document.getElementById("link-attractions").classList.add("active");
        } else if (value >= 1150) {
            document.getElementById("link-destinations").classList.add("active");
        } else {
            document.getElementById("home").classList.add("active");
        }
    }
});

// ====== SCROLL ANIMATION FOR DESTINATIONS & ATTRACTIONS ======

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.remove("back");
            entry.target.classList.add("active");
        } else {
            entry.target.classList.remove("active");
            entry.target.classList.add("back");
        }
    });
}, { threshold: 0.3 });

reveals.forEach(el => observer.observe(el));

/*----------------slider---------------- */
function createSlider(images, imageId, nextClass, prevClass) {
    let index = 0;
    const img = document.getElementById(imageId);

    document.querySelector(nextClass).onclick = () => {
        index = (index + 1) % images.length;
        img.src = images[index];
    };

    document.querySelector(prevClass).onclick = () => {
        index = (index - 1 + images.length) % images.length;
        img.src = images[index];
    };
}

// --------- السلايدر الأول ----------
createSlider(
    ["images/Greater Cairo/Grand Egyptian Museum (GEM)/GED1.2.jpg", "images/Greater Cairo/Grand Egyptian Museum (GEM)/GED7.webp", "images/Greater Cairo/Grand Egyptian Museum (GEM)/GED6.jpg", "images/Greater Cairo/Grand Egyptian Museum (GEM)/GED2.jpg", "images/Greater Cairo/Grand Egyptian Museum (GEM)/GED3.jpg", "images/Greater Cairo/Grand Egyptian Museum (GEM)/GED4.jpg"],
    "slider-image",
    ".next",
    ".prev"
);

// --------- السلايدر الثاني ----------
createSlider(
    ["images/Greater Cairo/Egyptian Opera House/o1.avif", "images/Greater Cairo/Egyptian Opera House/o2.webp", "images/Greater Cairo/Egyptian Opera House/o3.jpg"],
    "slider-image1",
    ".next2",
    ".prev2"
);

// --------- السلايدر الثالث ----------
createSlider(
    ["images/Greater Cairo/National Museum of Civilization (NMEC)/n2.jpg", "images/Greater Cairo/National Museum of Civilization (NMEC)/n3.jpg", "images/Greater Cairo/National Museum of Civilization (NMEC)/n4.jpg", "images/Greater Cairo/National Museum of Civilization (NMEC)/n5.jpg", "images/Greater Cairo/National Museum of Civilization (NMEC)/n6.jpg", "images/Greater Cairo/National Museum of Civilization (NMEC)/n7.jpg"],
    "slider-image3",
    ".next3",
    ".prev3"
);

// --------- السلايدر الرابع ----------
createSlider(
    ["images/Greater Cairo/Khan Al-Khalili/k1.jpg", "images/Greater Cairo/Khan Al-Khalili/k2.jpg", "images/Greater Cairo/Khan Al-Khalili/k3.jpg", "images/Greater Cairo/Khan Al-Khalili/k4.jpg", "images/Greater Cairo/Khan Al-Khalili/k5.jpg"],
    "slider-image4",
    ".next4",
    ".prev4"
);

// --------- السلايدر الخامس ----------
createSlider(
    ["images/Greater Cairo/The Pyramids of Giza and the Sphinx/p1.jpg", "images/Greater Cairo/The Pyramids of Giza and the Sphinx/p3.jpg", "images/Greater Cairo/The Pyramids of Giza and the Sphinx/p2.webp"],
    "slider-image5",
    ".next5",
    ".prev5"
);
createSlider(
    ["images/Alexandria/Library of Alexandria/l1.webp", "images/Alexandria/Library of Alexandria/l3.webp", "images/Alexandria/Library of Alexandria/l2.jpg"],
    "slider-image6",
    ".next6",
    ".prev6"
);
createSlider(
    ["images/Alexandria/National Museum/na1.jpg", "images/Alexandria/National Museum/na2.jpg", "images/Alexandria/National Museum/na3.jpg", "images/Alexandria/National Museum/na4.jpg"],
    "slider-image7",
    ".next7",
    ".prev7"
);
createSlider(
    ["images/Alexandria/Qaitbay Citadel/qa1.webp", "images/Alexandria/Qaitbay Citadel/qa2.jpg", "images/Alexandria/Qaitbay Citadel/qa3.jpg", "images/Alexandria/Qaitbay Citadel/qa4.JPG"],
    "slider-image8",
    ".next8",
    ".prev8"
);
createSlider(
    ["images/Alexandria/Pompey_s Pillar/pa1.jpg", "images/Alexandria/Pompey_s Pillar/pa2.jpg", "images/Alexandria/Pompey_s Pillar/pa3.jpg"],
    "slider-image9",
    ".next9",
    ".prev9"
);
createSlider(
    ["images/Alexandria/Roman theatre/ra1.jpg", "images/Alexandria/Roman theatre/ra2.jpeg", "images/Alexandria/Roman theatre/ra3.jpeg"],
    "slider-image10",
    ".next10",
    ".prev10"
);
createSlider(
    ["images/Alexandria/Catacombs of Kom El Shoqafa/ca1.jpg", "images/Alexandria/Catacombs of Kom El Shoqafa/ca2.jpg", "images/Alexandria/Catacombs of Kom El Shoqafa/ca3.jpg", "images/Alexandria/Catacombs of Kom El Shoqafa/ca4.jpg"],
    "slider-image11",
    ".next11",
    ".prev11"
);
createSlider(
    ["images/Luxor/Valley of the Kings/kl1.jpg", "images/Luxor/Valley of the Kings/kl2.webp", "images/Luxor/Valley of the Kings/kl3.jpg"],
    "slider-image12",
    ".next12",
    ".prev12"
);
createSlider(
    ["images/Luxor/Valley of the Queens/ql0.jpg", "images/Luxor/Valley of the Queens/ql1.jpg", "images/Luxor/Valley of the Queens/ql2.jpg", "images/Luxor/Valley of the Queens/ql3.jpg"],
    "slider-image13",
    ".next13",
    ".prev13"
);
createSlider(
    ["images/Luxor/Tombs of the Nobles/tl1.webp", "images/Luxor/Tombs of the Nobles/tl2.webp"],
    "slider-image14",
    ".next14",
    ".prev14"
);
createSlider(
    ["images/Aswan/The Aswan High Dam/da1.jpg", "images/Aswan/The Aswan High Dam/da2.jpg"],
    "slider-image15",
    ".next15",
    ".prev15"
);
createSlider(
    ["images/Aswan/Abu Simbel Temples/aa1.jpeg", "images/Aswan/Abu Simbel Temples/aa2.webp", "images/Aswan/Abu Simbel Temples/aa3.webp"],
    "slider-image16",
    ".next16",
    ".prev16"
);
createSlider(
    ["images/Aswan/Nubian Museum/ns1.jpeg", "images/Aswan/Nubian Museum/ns2.jpg", "images/Aswan/Nubian Museum/ns3.jpg", "images/Aswan/Nubian Museum/ns4.jpg"],
    "slider-image17",
    ".next17",
    ".prev17"
);
createSlider(
    ["images/Aswan/Aswan Botanical Garden/gs2.jpeg", "images/Aswan/Aswan Botanical Garden/gs4.webp", "images/Aswan/Aswan Botanical Garden/gs3.webp", "images/Aswan/Aswan Botanical Garden/gs1.webp"],
    "slider-image18",
    ".next18",
    ".prev18"
);
createSlider(
    ["images/Sharm Elsheikh/Hollywood/c5.webp", "images/Sharm Elsheikh/Hollywood/c6.jpg", "images/Sharm Elsheikh/Hollywood/Hollywood Sharm El Sheikh.png"],
    "slider-image22",
    ".next22",
    ".prev22"
);
createSlider(
    ["images/Sharm Elsheikh/Gennal mall/c10.webp", "images/Sharm Elsheikh/Gennal mall/c9.jpg", "images/Sharm Elsheikh/Gennal mall/Genena Mall.png"],
    "slider-image29 ",
    ".next29 ",
    ".prev29 "
);
createSlider(
    ["images/Sharm Elsheikh/Soho squar/c11.webp", "images/Sharm Elsheikh/Soho squar/c12.webp", "images/Sharm Elsheikh/Soho squar/Soho Square.png"],
    "slider-image30 ",
    ".next30 ",
    ".prev30 "
);
createSlider(
    ["images/Hurghada/Dolphin House/Dolphin House1.png", "images/Hurghada/Dolphin House/Dolphin House2.png", "images/Hurghada/Dolphin House/Dolphin House3.png"],
    "slider-image31 ",
    ".next31 ",
    ".prev31 "
);
createSlider(
    ["images/Hurghada/Giftun Island/Giftun Islands1.png", "images/Hurghada/Giftun Island/Giftun Islands2.png"],
    "slider-image32 ",
    ".next32 ",
    ".prev32 "
);
createSlider(
    ["images/Hurghada/Sharm El Naga/Sharm El Naga.png", "images/Hurghada/Sharm El Naga/Sharm El Naga2.png"],
    "slider-image33 ",
    ".next33 ",
    ".prev33 "
);
createSlider(
    ["images/Al-Faiyum/Wadi El Hitan (Valley of the Whales)/n1.webp", "images/Al-Faiyum/Wadi El Hitan (Valley of the Whales)/n22.jpg", "images/Al-Faiyum/Wadi El Hitan (Valley of the Whales)/n3.webp"],
    "slider-image34 ",
    ".next34 ",
    ".prev34 "
);
createSlider(
    ["images/Al-Faiyum/Lake Qarun/c3.webp", "images/Al-Faiyum/Lake Qarun/c1.webp", "images/Al-Faiyum/Lake Qarun/c2.webp"],
    "slider-image35 ",
    ".next35 ",
    ".prev35 "
);
createSlider(
    ["images/Al-Faiyum/Waterwheels of Fayoum (Al-Sawaqi)/m1.webp", "images/Al-Faiyum/Waterwheels of Fayoum (Al-Sawaqi)/m4.webp", "images/Al-Faiyum/Waterwheels of Fayoum (Al-Sawaqi)/m3.jpg"],
    "slider-image36 ",
    ".next36 ",
    ".prev36 "
);
createSlider(
    ["images/port said/Suez Canal Entrance/ss1.webp", "images/port said/Suez Canal Entrance/ss2.jpg", "images/port said/Suez Canal Entrance/ss3.avif"],
    "slider-image37 ",
    ".next37 ",
    ".prev37 "
);
createSlider(
    ["images/South Sinai/Ras Mohammed National Park/x1.webp", "images/South Sinai/Ras Mohammed National Park/x2.webp", "images/South Sinai/Ras Mohammed National Park/x4.webp", "images/South Sinai/Ras Mohammed National Park/x3.jpeg"],
    "slider-image38 ",
    ".next38 ",
    ".prev38 "
);
createSlider(
    ["images/South Sinai/St. Catherine_s Monastery & Mount Sinai/c4.webp", "images/South Sinai/St. Catherine_s Monastery & Mount Sinai/a2.webp", "images/South Sinai/St. Catherine_s Monastery & Mount Sinai/a3.webp"],
    "slider-image39 ",
    ".next39 ",
    ".prev39 "
);
createSlider(
    ["images/South Sinai/Dahab & The Blue Hole/w1.jpg", "images/South Sinai/Dahab & The Blue Hole/w2.webp", "images/South Sinai/Dahab & The Blue Hole/w3.webp"],
    "slider-image40 ",
    ".next40 ",
    ".prev40 "
);

// -----------------booking section-------------------------------

// -----------------booking section-------------------------------

// القيم هنا (1..9) مطابقة تماماً للـ value في <select id="journey"> في tourist.html
const journeyTimes = {
    "1": ["Sunday 10:00 AM", "Tuesday 12:00 PM", "Thursday 5:00 PM"],   // Greater Cairo
    "2": ["Saturday 10:00 AM", "Monday 2:00 PM", "Wednesday 6:00 PM"],  // Alexandria
    "3": ["Saturday 6:00 AM", "Tuesday 3:00 PM"],                       // Luxor
    "4": ["Sunday 6:00 AM", "Wednesday 3:00 PM"],                       // Aswan
    "5": ["Sunday 1:00 PM", "Wednesday 8:00 AM"],                       // Sharm-El-Sheikh
    "6": ["Sunday 5:00 PM", "Tuesday 10:00 AM", "Thursday 8:00 AM"],    // Hurghada
    "7": ["Saturday 1:00 PM", "Tuesday 8:00 AM"],                       // Faiyum
    "8": ["Monday 9:00 AM", "Thursday 10:00 AM"],                       // Port-Said
    "9": ["Monday 12:00 PM", "Thursday 2:00 PM"]                        // South-Sinai
};

journeySelect.addEventListener("change", function () {
    timeSelect.innerHTML = '<option value="">Select a time</option>';

    if (this.value !== "" && journeyTimes[this.value]) {
        journeyTimes[this.value].forEach(time => {
            const option = document.createElement("option");
            option.textContent = time;
            option.value = time;
            timeSelect.appendChild(option);
        });
    }
});

// إرسال الحجز لـ FastAPI (pyodbc) وعرض رسالة النجاح
if (form) {
    form.addEventListener("submit", async function (e) {
        e.preventDefault(); // يمنع reload الصفحة

        const nationality = document.getElementById("nationality").value;
        const idOrPassport = document.getElementById("national_id").value.trim();
        const isEgyptian = nationality === "Egyptian";

        const payload = {
            full_name: document.getElementById("full_name").value.trim(),
            email: document.getElementById("email").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            nationality: nationality,
            national_id: isEgyptian ? idOrPassport : null,
            passport: isEgyptian ? null : idOrPassport,
            schedule_id: parseInt(document.getElementById("journey").value) || 1,
            num_adults: parseInt(document.getElementById("adults").value) || 1,
            num_children: parseInt(document.getElementById("children").value) || 0
        };

        try {
            const response = await fetch("http://127.0.0.1:8000/api/bookings", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            const result = await response.json();

            if (!response.ok) {
                alert("❌ Booking Failed:\n" + (result.detail || "Something went wrong."));
                return;
            }

            // رسالة النجاح
            alert(
                "🎉 Congratulations! Your trip has been booked successfully!\n\n" +
                "Booking Reference: " + result.booking_reference + "\n" +
                "Total Amount: " + result.total_amount + " " + result.currency + "\n" +
                "Status: " + result.status
            );

            form.reset(); // يفضي الفورم بعد الحجز
            timeSelect.innerHTML = '<option value="">Select a time</option>';
        } catch (error) {
            alert("❌ Cannot connect to server.\nMake sure FastAPI (uvicorn app:app --reload) is running.");
            console.error("Booking error:", error);
        }
    });
}

window.onscroll = function() {
    if (window.scrollY === 0) {
        location.reload();
    }
};