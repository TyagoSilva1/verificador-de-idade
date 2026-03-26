function verificar() {
    var data = new Date()
    var ano = data.getFullYear()
    var fano = document.getElementById('txtano')
    var res = document.getElementById('res')

    if (fano.value.length == 0 || Number(fano.value) > ano) {
        window.alert('[ERRO] Verifique os dados e tente novamente')
    } else {
        var fsex = document.getElementsByName('radsex')
        var idade = ano - Number(fano.value)
        var genero = ''
        var fase = ''

        var img = document.createElement('img')
        img.setAttribute('id', 'foto')

        img.style.width = '200px'
        img.style.borderRadius = '50%' // opcional

        // HOMEM
        if (fsex[0].checked) {
            genero = 'Homem'

            if (idade < 10) {
                fase = 'criança'
                img.setAttribute('src', 'bebe,masculino.png')
            } else if (idade < 21) {
                fase = 'jovem'
                img.setAttribute('src', 'jovem,masculino.png')
            } else if (idade < 50) {
                fase = 'adulto'
                img.setAttribute('src', 'homen,adulto.png')
            } else {
                fase = 'idoso'
                img.setAttribute('src', 'idosoo.png')
            }

        // MULHER
        } else if (fsex[1].checked) {
            genero = 'Mulher'

            if (idade < 10) {
                fase = 'criança'
                img.setAttribute('src', 'bebe, menina.png')
            } else if (idade < 21) {
                fase = 'jovem'
                img.setAttribute('src', 'mulher,adulta.png')
            } else if (idade < 50) {
                fase = 'adulta'
                img.setAttribute('src', 'mulher,adulta.png')
            } else {
                fase = 'idosa'
                img.setAttribute('src', 'idosa.png')
            }
        }

        res.style.textAlign = 'center'
        res.innerHTML = `Detectamos ${genero} ${fase} com ${idade} anos`
        res.appendChild(img)
    }
}