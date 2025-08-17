function generateNamber() {


    const min = Math.ceil(document.querySelector(".input-min").value)
    const max = Math.floor(document.querySelector(".input-max").value)

    if (max > min) {
        const result = Math.floor(Math.random() * (max - min + 1)) + min;


        const SortearUmNúmero = document.querySelector("h2")


        SortearUmNúmero.innerHTML = result

    }
    else {
        alert("O valor minino tem que ser MENOR que o valor máximo")


    }



}