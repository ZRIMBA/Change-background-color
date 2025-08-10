
    const translateHeader = document.querySelector('.translate');
    const head = document.getElementById('titre');
    const changeBtn = document.querySelector('.change');
    let test = false;

    translateHeader.addEventListener('click', function() {
        if(!test) {
            head.style.transform = 'translateY(-55px)';
            translateHeader.innerHTML = 'down';
            translateHeader.style.transform = 'translateY(-55px)';
            translateHeader.style.width = '90px';
            test = true;
        }else {
            head.style.transform = 'translateY(0)';
            translateHeader.innerHTML = 'up';
            translateHeader.style.transform = 'translateY(0)';
            translateHeader.style.width = '40px';
            test = false
        }
    });

    let code = document.querySelector('.code-hexadecimal');
    
    changeBtn.addEventListener('click', function () {
        const random = (Math.random() * 0xFFFFFF << 0).toString(16);
        document.body.style.backgroundColor = '#' + random;
        code.innerHTML = '#' + random;
    });

    const copier = document.querySelector(".copy");
    const msg = document.querySelector(".CustomAlert");

    copier.addEventListener("click", function() {
        let texte = document.querySelector(".code-hexadecimal").textContent;
        navigator.clipboard.writeText(texte);
        msg.style.display = "flex";
    });

    const valideBtn = document.getElementById("OK");

    valideBtn.addEventListener("click", function() {
        msg.style.display = "none";
    });