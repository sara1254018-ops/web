// singers.js - יצירת כרטיסי זמרים מתוך המערך singers (בקובץ singers-data.js) וסינון לפי כפתורים


// בניית כרטיס אחד (article) עבור זמר
function createSingerCard(singer) {
    // א. יצירת תגית article והגדרת ה-class שלה לעיצוב
    const article = document.createElement("article");
    article.className = "gbox";

    // ב. יצירת כותרת h2 עם שם הזמר
    const title = document.createElement("h2");
    title.textContent = singer.name;

    // ג. יצירת פסקה עם תיאור קורות החיים של הזמר
    const description = document.createElement("p");
    description.textContent = singer.descripsion;

    // ד. יצירת תמונה עם מקור (URL), טקסט חלופי (alt) וגודל 200x200
    const img = document.createElement("img");
    img.src = singer.pic;
    img.alt = singer.name;
    img.width = 200;
    img.height = 200;

    // ה. הכנסת הכותרת, הפסקה והתמונה לתוך ה-article
    article.appendChild(title);
    article.appendChild(description);
    article.appendChild(img);

    // החזרת הכרטיסייה המוכנה למי שיקרא לפונקציה
    return article;
}


function displaySingers(singersList, titleText) {
    // א. קבלת האלמנט מה-HTML לתוכו יוכנסו הכרטיסיות
    const container = document.getElementById("singers-container");

    // ב. ניקוי התוכן הקיים במידה ויש
    container.innerHTML = "";

    // עדכון כותרת המשנה עם שם הסינון וכמות הזמרים בסוגריים
    const statusTitle = document.getElementById("status-title");
    statusTitle.textContent = titleText + " (" + singersList.length + ")";

    // ג. מעבר על כל הרשימה, יצירת כרטיס בעזרת פונקציה 1 והכנסתו למסך
    singersList.forEach(function (singleSinger) {
        container.appendChild(createSingerCard(singleSinger));
    });
}

// קריאה לפונקציה כדי להציג את כל הזמרים מיד כשהדף נטען
displaySingers(singers, "כל הזמרים והזמרות");



// כפתור 1: כל הזמרים - ללא סינון
document.getElementById("btn1").addEventListener("click", function () {
    setActiveButton(this);
    displaySingers(singers,"כל הזמרים והזמרות");
});

// כפתור 2: זמרות בלבד
document.getElementById("btn2").addEventListener("click", function () {
    setActiveButton(this);
    const femaleSingers = singers.filter(function (singer) {
        return singer.gentar === "female";
    });
    displaySingers(femaleSingers, "זמרות");
});

// כפתור 3: זמרים בלבד
document.getElementById("btn3").addEventListener("click", function () {
    setActiveButton(this);
    const maleSingers = singers.filter(function (singer) {
        return singer.gentar === "male";
    });
    displaySingers(maleSingers, "זמרים");
});


function getAge(singer) {
    return 2026 - singer.year;
}

// // כפתור 4: מתחת לגיל 30
document.getElementById("btn4").addEventListener("click", function () {
    setActiveButton(this);
    const under30 = singers.filter(function (singer) {
        return getAge(singer) < 30;
    });
    displaySingers(under30, "מתחת לגיל 30");
});

// כפתור 5: זמרים מעל גיל 30
document.getElementById("btn5").addEventListener("click", function () {
    setActiveButton(this);
    const maleOver30 = singers.filter(function (singer) {
        return singer.gentar === "male" && getAge(singer) > 30;
    });
    displaySingers(maleOver30, "זמרים מעל גיל 30");
});

// כפתור 6: זמרות מעל גיל 28
document.getElementById("btn6").addEventListener("click", function () {
    setActiveButton(this);
    const femaleOver28 = singers.filter(function (singer) {
        return singer.gentar === "female" && getAge(singer) > 28;
    });
    displaySingers(femaleOver28, "זמרות מעל גיל 28");
});

// פונקציית עזר לסימון הכפתור הפעיל
function setActiveButton(clickedBtn) {
    document.querySelectorAll(".buttons-container button").forEach(function (btn) {
        btn.classList.remove("active");
    });
    clickedBtn.classList.add("active");
}