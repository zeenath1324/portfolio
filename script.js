// Typing Effect
const texts = ["Full Stack Developer", "JavaScript Programmer", "UI/UX Builder"];
let i = 0, j = 0, isDeleting = false;

function type() {
    const t = texts[i];
    document.querySelector(".typing").textContent = t.substring(0, j);

    if (!isDeleting) {
        j++;
        if (j > t.length + 3) isDeleting = true;
    } else {
        j--;
        if (j < 0) {
            isDeleting = false;
            i = (i + 1) % texts.length;
        }
    }
    setTimeout(type, 120);
}
type();

// Scroll Button
document.querySelector(".hero-btn").onclick = () => {
    document.querySelector("#projects").scrollIntoView({ behavior: "smooth" });
};
