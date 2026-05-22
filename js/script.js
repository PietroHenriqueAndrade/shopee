document.addEventListener('DOMContentLoaded', () => {
    // Captura das Telas
    const screenForm = document.getElementById('screen-form');
    const screenResult = document.getElementById('screen-result');
    
    // Elementos do Formulário e Saídas
    const form = document.getElementById('calc-form');
    const feeValueOutput = document.getElementById('fee-value');
    const finalProfitOutput = document.getElementById('final-profit');
    
    const priceInput = document.getElementById('product-price');
    const feeInput = document.getElementById('site-fee');
    const discountInput = document.getElementById('additional-discount');
    const btnBack = document.getElementById('btn-back');

    const formatDecimals = (e) => {
        let val = e.target.value.trim();
        if (val !== "") { 
            const num = parseFloat(val);
            if (!isNaN(num)) {
                e.target.value = num.toFixed(2);
            }
        }
    };

    priceInput.addEventListener('blur', formatDecimals);
    discountInput.addEventListener('blur', formatDecimals);


    feeInput.addEventListener('blur', (e) => {
        let val = e.target.value.trim();
        if (val !== "") {
            val = val.replace('%', '');
            const num = parseFloat(val);
            if (!isNaN(num)) {
                e.target.value = num + '%';
                e.target.closest('.form-group').classList.remove('invalid');
            }
        }
    });

    feeInput.addEventListener('focus', (e) => {
        e.target.value = e.target.value.replace('%', '');
    });

    /* EVENTO DE SUBMIT (IR PARA A OUTRA TELA)*/
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        let isFormValid = true;

        // Validar Preço de Venda
        const priceVal = parseFloat(priceInput.value);
        if (isNaN(priceVal) || priceVal <= 0) {
            priceInput.closest('.form-group').classList.add('invalid');
            isFormValid = false;
        } else {
            priceInput.closest('.form-group').classList.remove('invalid');
        }

        // Validar Taxa de Comissão 
        const rawFee = feeInput.value.replace('%', '').trim();
        const feeVal = parseFloat(rawFee);
        if (isNaN(feeVal) || feeVal < 0 || feeVal > 100) {
            feeInput.closest('.form-group').classList.add('invalid');
            isFormValid = false;
        } else {
            feeInput.closest('.form-group').classList.remove('invalid');
        }

        // Validar Desconto/Cupom 
        let discountVal = parseFloat(discountInput.value);
        if (discountInput.value.trim() === "") {
            discountVal = 0;
            discountInput.closest('.form-group').classList.remove('invalid');
        } else if (isNaN(discountVal) || discountVal < 0) {
            discountInput.closest('.form-group').classList.add('invalid');
            isFormValid = false;
        } else {
            discountInput.closest('.form-group').classList.remove('invalid');
        }

        // Se houver erros, interrompe
        if (!isFormValid) return;

        // Precisão Matemática dos cálculos financeiros
        const feeValue = Math.round((priceVal * (feeVal / 100)) * 100) / 100;
        const finalProfit = Math.round((priceVal - feeValue - discountVal) * 100) / 100;

        // Formatador Monetário Brasileiro
        const financeFormatter = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });

        // Injeta os dados nos campos correspondentes da tela de recibo
        feeValueOutput.textContent = "- " + financeFormatter.format(feeValue);
        finalProfitOutput.textContent = financeFormatter.format(finalProfit);

        // TRANSICIONAR DE TELA: Esconde o formulário e mostra o resultado
        screenForm.classList.add('hidden');
        screenResult.classList.remove('hidden');
    });

    /* BOTAO VOLTAR: Retorna para a tela de inputs permitindo novas simulações*/
    btnBack.addEventListener('click', () => {
        screenResult.classList.add('hidden');
        screenForm.classList.remove('hidden');
    });
});