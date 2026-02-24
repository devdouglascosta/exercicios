window.onload = function (e) {

    var btn1 = document.getElementById("btn1");

    var caixaNumero1 = document.getElementById("caixaNumero1");

    var caixaNumero2 = document.getElementById("caixaNumero2");

    btn1.onclick = function (e) {

        var valor1 = parseInt(caixaNumero1.value);

        var valor2 = parseInt(caixaNumero2.value);

        calcular(valor1, valor2);

    }

    function calcular(valor1, valor2) {

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {

                var soma = valor1 + valor2;

                var mensagem = "A soma dos números é: " + soma

                alert(mensagem);
            }
        });

        xhr.open("GET", "https://localhost:44348/api/aula8/somar?valor1=" + valor1 + "&valor2=" + valor2);

        xhr.send();
    }
}
