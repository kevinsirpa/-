
let endereco = "https://api.groq.com/openai/v1/chat/completions"


async function gerarCodigo() {


    let textarea = document.querySelector(".texto-pagina").value

    let resposta = await fetch(endereco, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer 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"
        },
        body: JSON.stringify({
            "model": "openai/gpt-oss-120b",
            "messages": [
                {
                    "role": "user",
                    "content": textarea
                },
                {
                    "role": "system",
                    "content": "Você é um Programador. Você recebe uma tema de negócio e cria uma pagina com HTML e CSS. Responda apenas com código. A pagina é em Portugues do Brasil"

                }
            ],

        })
    })


    let dados = await resposta.json()
    let resultado = dados.choices[0].message.content
   
    let espacoCodigo = document.querySelector(".bloco-codigo")
    let espacoSite = document.querySelector(".bloco-site")

    espacoCodigo.textContent = resultado
    espacoSite.srcdoc = resultado
   
    console.log(resultado)



}