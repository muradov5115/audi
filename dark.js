var typed = new Typed("#typed", {
    strings: [
        "PREMIUM PERFORMANCE"
    ],
    typeSpeed: 50,
    backSpeed: 30,
    loop: false
});






//Yozilish


var typed = new Typed("#typed", {
    strings: [
        "PREMIUM PERFORMANCE"
    ],
    typeSpeed: 50,
    backSpeed: 30,
    loop: false
});




//dark mode
    const toggleButton = document.getElementById('modeToggle');
    const body = document.body;



    //bosganda ishlatadigan code
    toggleButton.addEventListener('click', () => {
        body.classList.toggle('dark-mode');



        //dark mode bosilgandan song u light mode bolib qoladi
        if(body.classList.contains('dark-mode')) {
            toggleButton.textContent = '☀️ Light Mode';
        } else {
            toggleButton.textContent = '🌙 Dark Mode';
        }
    });




document.querySelectorAll('a[href^="#"]').forEach(anchor => {



  //Link bosilganda sahifa sakrab ketmasligi uchun default harakatni to‘xtatadi.
            anchor.addEventListener('click', function (e) {
                e.preventDefault();


                //Link ichidagi #contact ni olib, shu id’li elementni topadi.
                const target = document.querySelector(this.getAttribute('href'));


                //Sahifani sekin, yumshoq scroll bilan o‘sha joyga olib boradi.
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });


        //sahifa yangilanishini tohtatadi
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();

            //inputlardan qiymat olish
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const model = document.getElementById('model').value;
            const date = document.getElementById('date').value;
            

            //Bu popup (alert) ichiga chiqadigan xabarni tayyorlaydi.
            let message = `Rahmat, ${name}!\n\nSizning test-draiv so'rovingiz qabul qilindi.\n\n`;


            message += `Model: ${model}\n`;
            if (date) message += `Sana: ${date}\n`;
            message += `\nTez orada mutaxassislarimiz siz bilan bog'lanib, test-draivni tasdiqlashadi.`;



            //habarni korsatish
            alert(message);
            this.reset();
        });

        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 50) {
                header.style.background = 'rgba(0, 0, 0, 0.98)';
                header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
            } else {
                header.style.background = 'rgba(0, 0, 0, 0.95)';
                header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            }
            lastScroll = currentScroll;
        });
        document.querySelectorAll('.model-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
            });
        });
        fetch(telegramAPI)
        .then(response => response.json())
        .then(data => {
            if(data.ok){
                alert("Siz muvaffaqiyatli yozildingiz!");
            } else {
                alert("Xatolik yuz berdi!");
            }
        })
        .catch(error => {
            console.error('Xatolik:', error);
            alert("Xatolik yuz berdi!");
        });