window.addEventListener("scroll", () => {
  const nav = document.getElementById("navbar")
  if (window.scrollY > 50) {
    nav.classList.add("scrolled")
  } else {
    nav.classList.remove("scrolled")
  }
})

const reveals = document.querySelectorAll(".reveal")

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active")
    }
  })
}, {
  threshold: 0.2
})

reveals.forEach(el => observer.observe(el))
