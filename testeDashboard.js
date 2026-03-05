const { Builder, Browser, By } = require('selenium-webdriver');


function gerarDataAleatoria() {

    const hoje = new Date();

    // número aleatório entre 0 e 7 (últimos 7 dias)
    const diasAtras = Math.floor(Math.random() * 7);

    hoje.setDate(hoje.getDate() - diasAtras);

    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, '0');
    const dia = String(hoje.getDate()).padStart(2, '0');

    return `${ano}-${mes}-${dia}`;
}

// =======================
// TESTE 1 - TESTE DE DADOS
// =======================

async function testeDados() {

    let driver = await new Builder()
        .forBrowser(Browser.CHROME)
        .build();

    try {

        await driver.get("http://localhost:8100");

        await driver.sleep(3000);

        console.log("Dashboard carregada");

        const campoData = await driver.findElement(By.css(".custom-date-input"));

        const dataTeste = gerarDataAleatoria();

        console.log("📅 Data escolhida para teste:", dataTeste);

        await driver.executeScript(
            "arguments[0].value = arguments[1]; arguments[0].dispatchEvent(new Event('change'))",
            campoData,
            dataTeste
        );
        
        // esperar a página atualizar os dados
        await driver.sleep(2000);
        
        // pegar a data que realmente ficou no input
        const dataSelecionada = await campoData.getAttribute("value");
        
        console.log("📅 Data analisada:", dataSelecionada);
        
        // agora sim pegar os registros atualizados
        const registros = await driver.findElements(By.css(".record-item"));
        
        if (registros.length > 0) {
        
            console.log(`✅ Existem ${registros.length} registro(s) de PH`);
        
        } else {
        
            console.log("❌ Nenhum registro encontrado para essa data");
        
        }

    } catch (erro) {

        console.log("Erro no teste de dados:", erro);

    } finally {

        await driver.quit();

    }
}



// =======================
// TESTE 2 - TESTE DE BOTÕES
// =======================

async function testeBotoes() {

    let driver = await new Builder()
        .forBrowser(Browser.CHROME)
        .build();

    try {

        await driver.get("http://localhost:8100");

        await driver.sleep(3000);

        console.log("Dashboard carregada");


        const campoData = await driver.findElement(By.css(".custom-date-input"));

        const dataInicial = await campoData.getAttribute("value");

        console.log("Data inicial:", dataInicial);


        const botoes = await driver.findElements(By.css(".nav-button"));

        const botaoAnterior = botoes[0];
        const botaoProximo = botoes[1];


        // TESTE BOTÃO PRÓXIMO

        await botaoProximo.click();

        await driver.sleep(2000);

        const dataDepoisProximo = await campoData.getAttribute("value");

        if (dataDepoisProximo !== dataInicial) {
            console.log("✅ Botão Próximo mudou a data");
        } else {
            console.log("❌ Botão Próximo NÃO mudou a data");
        }


        // TESTE BOTÃO ANTERIOR

        await botaoAnterior.click();

        await driver.sleep(2000);

        const dataDepoisAnterior = await campoData.getAttribute("value");

        if (dataDepoisAnterior !== dataDepoisProximo) {
            console.log("✅ Botão Anterior mudou a data");
        } else {
            console.log("❌ Botão Anterior NÃO mudou a data");
        }

    } catch (erro) {

        console.log("Erro no teste de botões:", erro);

    } finally {

        await driver.quit();

    }
}


// =======================
// ESCOLHER QUAL TESTE RODAR
// =======================

testeDados();
//testeBotoes();