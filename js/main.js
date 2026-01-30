
feather.replace();
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');
let isMenuOpen = false;

function toggleMenu() {
    isMenuOpen = !isMenuOpen;

    if (isMenuOpen) {
        mobileMenu.classList.remove('hidden');
        setTimeout(() => {
            mobileMenu.classList.remove('opacity-0');
            mobileMenu.classList.add('opacity-100');
        }, 10);

        document.body.classList.add('overflow-hidden');

        mobileBtn.innerHTML = feather.icons['x'].toSvg({ 
            class: 'w-8 h-8 text-corporate' 
        });

    } else {
        mobileMenu.classList.remove('opacity-100');
        mobileMenu.classList.add('opacity-0');
        setTimeout(() => {
            mobileMenu.classList.add('hidden');
        }, 300);
        document.body.classList.remove('overflow-hidden');
        mobileBtn.innerHTML = feather.icons['menu'].toSvg({ 
            class: 'w-8 h-8 text-corporate' 
        });
    }
}

if (mobileBtn) {
    mobileBtn.addEventListener('click', (e) => {
        e.stopPropagation(); 
        toggleMenu();
    });
}

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (isMenuOpen) toggleMenu(); 
    });
});


const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
    let current = "";
    const scrollY = window.scrollY;
    
    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 150) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active-link");
        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active-link");
        }
    });
});


const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (form) {
    form.addEventListener("submit", async function(event) {
        event.preventDefault();
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        const btn = form.querySelector("button");
        const originalText = btn.innerHTML;

        btn.innerHTML = "Enviando...";
        btn.disabled = true;

        try {
            const response = await fetch("https://formspree.io/f/xrekllkk", {
                method: "POST",
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                // Éxito
                formStatus.classList.remove("hidden", "text-red-500", "bg-red-50");
                formStatus.classList.add("text-emerald-600", "bg-emerald-50");
                formStatus.textContent = "¡Mensaje enviado! Nos pondremos en contacto pronto.";
                form.reset();
            } else {
                throw new Error("Error del servidor");
            }
        } catch (error) {
            formStatus.classList.remove("hidden", "text-emerald-600", "bg-emerald-50");
            formStatus.classList.add("text-red-500", "bg-red-50");
            formStatus.textContent = "Hubo un error. Por favor llámanos o intenta más tarde.";
        } finally {
            btn.innerHTML = originalText;
            btn.disabled = false;
            
            setTimeout(() => {
                formStatus.classList.add("hidden");
            }, 5000);
        }
    });
}