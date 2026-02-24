window.onload = function (e) {

    var btn1 = document.getElementById("btn1");

    var largura = document.getElementById("largura");
    var comprimento = document.getElementById("comprimento");
    var preco = document.getElementById("preco");

    btn1.onclick = function (e) {

        var largura = largura.value;
        var comprimento = comprimento.value;
        var preco = preco.value;

        calcular(largura, comprimento, preco);
    }

    function calcular(largura, comprimento, preco) {
        
        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {

                var area = largura * comprimento;
                var valorTerreno = area * preco;

                var mensagem = " O valor do Terreno com uma Area de: " + area + " é: " + valorTerreno;

                alert(mensagem);

            }
        });

        xhr.open("GET", "https://localhost:44348/api/aula8/terreno?largura=" + largura + "&comprimento=" + comprimento + "&preco=" * (preco));

        xhr.send();
    }
}