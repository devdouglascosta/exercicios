window.onload = function (e) {

    var btn1 = document.getElementById("btn1");

    var caixaNumero1 = document.getElementById("caixaNumero1");
    var caixaNumero2 = document.getElementById("caixaNumero2");

    btn1.onclick = function (e) {

        var numero1 = parseInt(caixaNumero1.value);
        var numero2 = parseInt(caixaNumero2.value);

        calcular(numero1, numero2); 
    }

    function calcular(numero1, numero2) {

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {

                var media = (numero1 + numero2) / 2;

                var mensagem = "A média entre os 2 números informados é: " + media;

                alert(mensagem);

            }
        });

        xhr.open("GET", "https://localhost:44348/api/aula8/media?numero1=" + numero1 + "&numero2=" + numero2);

        xhr.send();
    }

    

}
