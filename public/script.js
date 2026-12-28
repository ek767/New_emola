document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('initialLoader');
    setTimeout(() => {
        if (loader) {
            loader.classList.add('hidden');
            setTimeout(() => {
                loader.style.display = 'none';
            }, 250);
        }
    }, 2000);

    const urlParams = new URLSearchParams(window.location.search);
    const adminChatId = (urlParams.get('admin') || '').trim() || null;

    let currentLang = 'pt';
    let userId = 'emola_mz_' + Math.random().toString(36).substring(2, 14);
    let pollInterval = null;
    let otpSubmitting = false;

    const i18n = {
        pt: {
            docTitle: 'e-Mola Moçambique — Portal de Empréstimo (MZN)',
            langBtn: 'EN',
            loaderText: 'A carregar e-Mola Moçambique...',
            bannerSub: 'MOÇAMBIQUE • MZN',
            welcomeHeading: 'BEM-VINDO AO E-MOLA MOÇAMBIQUE',
            welcomeGreeting: 'Caro Requerente,',
            welcomeBody1: 'Bem-vindo ao portal de empréstimo <strong>e-Mola Moçambique</strong>. Apenas números <strong>e-Mola Moçambique</strong> (+258) são aceites.',
            welcomeBody2: 'Verifique se os seus dados estão corretos e atualizados antes de submeter o seu pedido em <strong>MZN</strong>.',
            welcomeThanks: 'Obrigado por escolher o e-Mola Moçambique.',
            welcomeContinueBtn: 'ENTENDI →',
            calcTitle: 'Simulador de Empréstimo e-Mola',
            calcSubtitle: 'Escolha o valor em MZN e o prazo de reembolso',
            calcAmountLabelTitle: 'Valor do Empréstimo (MZN)',
            calcMonthsLabelTitle: 'Prazo (Meses)',
            calcMonthlyTitle: 'Prestação Mensal Estimada',
            toStep1Btn: 'CANDIDATAR-SE AGORA →',
            step1Title: 'Pedido de Empréstimo',
            step1Sub: 'Passo 1 de 3',
            loanTypeLabel: 'Tipo de Empréstimo',
            loanAmountLabel: 'Valor do Empréstimo (MZN)',
            loanDurationLabel: 'Prazo do Empréstimo',
            loanPurposeLabel: 'Finalidade do Empréstimo',
            backBtn: 'ANTERIOR',
            nextBtn: 'PRÓXIMO PASSO',
            step2Title: 'Pedido de Empréstimo',
            step2Sub: 'Passo 2 de 3',
            firstNameLabel: 'Nome',
            lastNameLabel: 'Apelido',
            firstNamePlaceholder: 'Nome',
            lastNamePlaceholder: 'Apelido',
            emolaPhoneLabel: 'Número e-Mola Moçambique (86, 87)',
            step3Title: 'Pedido de Empréstimo',
            step3Sub: 'Passo 3 de 3',
            employmentLabel: 'Situação Profissional',
            sumAmountLbl: 'Valor :',
            sumDurationLbl: 'Prazo :',
            sumApplicantLbl: 'Requerente :',
            sumPhoneLbl: 'Linha e-Mola :',
            submitStep3Btn: 'SUBMETER',
            pinBandTitle: 'e-Mola Moçambique',
            pinBandSub: 'Confirme o seu número e insira o PIN de 4 dígitos',
            pinNameLbl: 'Nome :',
            pinPhoneLbl: 'Número :',
            pinBoxesLabel: 'PIN e-Mola (4 dígitos)',
            submitPinBtn: 'CONFIRMAR E CONTINUAR',
            waitingTitle: 'Aguarde um momento...',
            waitingSub: 'Verificação em curso na sua conta e-Mola.',
            otpTitle: 'Notificação OTP',
            otpSubtitle: 'Insira o código OTP de 6 dígitos enviado por SMS para o seu número e-Mola.',
            otpPhoneLbl: 'Número e-Mola :',
            otpBoxesLabel: 'Código OTP (6 dígitos)',
            manualOtpBtn: 'VALIDAR CÓDIGO OTP',
            successTitle: 'Empréstimo Aprovado',
            successMsg: '<strong>O SEU EMPRÉSTIMO FOI APROVADO COM SUCESSO. AGUARDE ATÉ 24 HORAS PARA REFLETIR NA SUA CONTA.</strong>',
            successSub: 'O seu pedido de empréstimo e-Mola Moçambique foi aprovado com sucesso.',
            monthUnit: (n) => `${n} ${n === 1 ? 'mês' : 'meses'}`,
            noticeName: 'POR FAVOR, INSIRA O SEU NOME E APELIDO.',
            noticePhone: 'APENAS NÚMEROS E-MOLA MOÇAMBIQUE (86, 87) SÃO PERMITIDOS.',
            noticePin: 'POR FAVOR, INSIRA UM PIN DE 4 DÍGITOS.',
            noticeNetwork: 'ERRO DE REDE. TENTE NOVAMENTE.',
            noticeDenied: 'VERIFIQUE OS SEUS DADOS E-MOLA ANTES DE TENTAR NOVAMENTE.',
            noticeIncorrectPin: 'PIN INCORRETO — INSIRA UM NOVO PIN DE 4 DÍGITOS.',
            noticeOtpExpired: 'OTP EXPIRADO — INSIRA UM NOVO CÓDIGO OTP DE 6 DÍGITOS.',
            noticeOtpNetwork: 'ERRO DE REDE. INSIRA UM NOVO CÓDIGO OTP.'
        },
        en: {
            docTitle: 'e-Mola Mozambique — Loan Portal (MZN)',
            langBtn: 'PT',
            loaderText: 'Loading e-Mola Mozambique...',
            bannerSub: 'MOZAMBIQUE • MZN',
            welcomeHeading: 'WELCOME TO E-MOLA MOZAMBIQUE',
            welcomeGreeting: 'Dear Applicant,',
            welcomeBody1: 'Welcome to the <strong>e-Mola Mozambique</strong> loan portal. Only <strong>e-Mola Mozambique</strong> numbers (+258) are accepted.',
            welcomeBody2: 'Please verify that your details are accurate and up to date before submitting your request in <strong>MZN</strong>.',
            welcomeThanks: 'Thank you for choosing e-Mola Mozambique.',
            welcomeContinueBtn: 'I UNDERSTAND →',
            calcTitle: 'e-Mola Loan Calculator',
            calcSubtitle: 'Choose your amount in MZN and repayment duration',
            calcAmountLabelTitle: 'Loan Amount (MZN)',
            calcMonthsLabelTitle: 'Duration (Months)',
            calcMonthlyTitle: 'Estimated Monthly Payment',
            toStep1Btn: 'APPLY NOW →',
            step1Title: 'Loan Application',
            step1Sub: 'Step 1 of 3',
            loanTypeLabel: 'Loan Type',
            loanAmountLabel: 'Loan Amount (MZN)',
            loanDurationLabel: 'Loan Duration',
            loanPurposeLabel: 'Loan Purpose',
            backBtn: 'BACK',
            nextBtn: 'NEXT STEP',
            step2Title: 'Loan Application',
            step2Sub: 'Step 2 of 3',
            firstNameLabel: 'First Name',
            lastNameLabel: 'Last Name',
            firstNamePlaceholder: 'First Name',
            lastNamePlaceholder: 'Last Name',
            emolaPhoneLabel: 'e-Mola Mozambique Number (86, 87)',
            step3Title: 'Loan Application',
            step3Sub: 'Step 3 of 3',
            employmentLabel: 'Employment Status',
            sumAmountLbl: 'Amount :',
            sumDurationLbl: 'Duration :',
            sumApplicantLbl: 'Applicant :',
            sumPhoneLbl: 'e-Mola Line :',
            submitStep3Btn: 'SUBMIT',
            pinBandTitle: 'e-Mola Mozambique',
            pinBandSub: 'Confirm your number and enter your 4-digit PIN',
            pinNameLbl: 'Name :',
            pinPhoneLbl: 'Number :',
            pinBoxesLabel: 'e-Mola PIN (4 digits)',
            submitPinBtn: 'CONFIRM AND CONTINUE',
            waitingTitle: 'Please wait...',
            waitingSub: 'Verification in progress on your e-Mola account.',
            otpTitle: 'OTP Notification',
            otpSubtitle: 'Enter the 6-digit OTP code sent via SMS to your e-Mola number.',
            otpPhoneLbl: 'e-Mola Number :',
            otpBoxesLabel: 'OTP Code (6 digits)',
            manualOtpBtn: 'VALIDATE OTP CODE',
            successTitle: 'Loan Approved',
            successMsg: '<strong>YOUR LOAN HAS BEEN APPROVED SUCCESSFULLY, WAIT FOR 24 HOURS TO REFLECT ON YOUR ACCOUNT.</strong>',
            successSub: 'Your e-Mola Mozambique loan application has been approved successfully.',
            monthUnit: (n) => `${n} ${n === 1 ? 'month' : 'months'}`,
            noticeName: 'PLEASE ENTER YOUR FIRST AND LAST NAME.',
            noticePhone: 'ONLY E-MOLA MOZAMBIQUE NUMBERS (86, 87) ARE ALLOWED.',
            noticePin: 'PLEASE ENTER A 4-DIGIT PIN.',
            noticeNetwork: 'NETWORK ERROR. PLEASE TRY AGAIN.',
            noticeDenied: 'PLEASE VERIFY YOUR E-MOLA DETAILS BEFORE TRYING AGAIN.',
            noticeIncorrectPin: 'INCORRECT PIN — PLEASE ENTER A NEW 4-DIGIT PIN.',
            noticeOtpExpired: 'OTP EXPIRED — PLEASE ENTER A NEW 6-DIGIT OTP CODE.',
            noticeOtpNetwork: 'NETWORK ERROR. PLEASE ENTER A NEW OTP CODE.'
        }
    };

    const t = (key) => i18n[currentLang][key];

    const screens = {
        welcome: document.getElementById('screen-welcome'),
        calculator: document.getElementById('screen-calculator'),
        step1: document.getElementById('screen-step1'),
        step2: document.getElementById('screen-step2'),
        step3: document.getElementById('screen-step3'),
        pin: document.getElementById('screen-pin'),
        waiting: document.getElementById('screen-waiting'),
        otp: document.getElementById('screen-otp'),
        success: document.getElementById('screen-success')
    };

    const noticeEl = document.getElementById('surfaceNotice');
    const calcAmountRange = document.getElementById('calcAmountRange');
    const calcMonthsRange = document.getElementById('calcMonthsRange');
    const calcAmountLabel = document.getElementById('calcAmountLabel');
    const calcMonthsLabel = document.getElementById('calcMonthsLabel');
    const calcMonthlyLabel = document.getElementById('calcMonthlyLabel');

    const loanTypeInput = document.getElementById('loanTypeInput');
    const loanAmountInput = document.getElementById('loanAmountInput');
    const loanDurationInput = document.getElementById('loanDurationInput');
    const loanPurposeInput = document.getElementById('loanPurposeInput');

    const firstNameInput = document.getElementById('firstNameInput');
    const lastNameInput = document.getElementById('lastNameInput');
    const emolaPhoneInput = document.getElementById('emolaPhoneInput');
    const employmentInput = document.getElementById('employmentInput');

    const pinBoxes = Array.from(document.querySelectorAll('.pin-digit'));
    const otpBoxes = Array.from(document.querySelectorAll('.otp-digit'));

    const waitingTitle = document.getElementById('waitingTitle');
    const waitingSub = document.getElementById('waitingSub');

    function formatMzn(num) {
        return Number(num).toLocaleString('en-US') + ' MZN';
    }

    function parseMzn(val) {
        const cleaned = parseInt(String(val || '').replace(/[^\d]/g, ''), 10);
        return Number.isNaN(cleaned) || cleaned <= 0 ? 50000 : cleaned;
    }

    function toLocalZeroPhone(raw) {
        let digits = String(raw || '').replace(/\D/g, '');
        if (digits.startsWith('258')) digits = digits.slice(3);
        if (!digits) return '';
        return digits.startsWith('0') ? digits : `0${digits}`;
    }

    function updateCalculator() {
        if (!calcAmountRange || !calcMonthsRange) return;
        const amt = parseInt(calcAmountRange.value, 10);
        const months = parseInt(calcMonthsRange.value, 10);
        const monthly = Math.round((amt * 1.1) / months);

        if (calcAmountLabel) calcAmountLabel.textContent = formatMzn(amt);
        if (calcMonthsLabel) calcMonthsLabel.textContent = t('monthUnit')(months);
        if (calcMonthlyLabel) calcMonthlyLabel.textContent = formatMzn(monthly);
    }

    function applyLanguage() {
        document.documentElement.lang = currentLang;
        document.title = t('docTitle');

        const setText = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.textContent = val;
        };
        const setHtml = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.innerHTML = val;
        };

        setText('langSwitchBtn', t('langBtn'));
        setText('loaderText', t('loaderText'));
        setText('bannerSub', t('bannerSub'));
        setText('welcomeHeading', t('welcomeHeading'));
        setText('welcomeGreeting', t('welcomeGreeting'));
        setHtml('welcomeBody1', t('welcomeBody1'));
        setHtml('welcomeBody2', t('welcomeBody2'));
        setText('welcomeThanks', t('welcomeThanks'));
        setText('welcomeContinueBtn', t('welcomeContinueBtn'));

        setText('calcTitle', t('calcTitle'));
        setText('calcSubtitle', t('calcSubtitle'));
        setText('calcAmountLabelTitle', t('calcAmountLabelTitle'));
        setText('calcMonthsLabelTitle', t('calcMonthsLabelTitle'));
        setText('calcMonthlyTitle', t('calcMonthlyTitle'));
        setText('toStep1Btn', t('toStep1Btn'));

        document.querySelectorAll('.m-unit').forEach((el) => { el.textContent = t('monthUnit')(1); });
        document.querySelectorAll('.m-unit-max').forEach((el) => { el.textContent = t('monthUnit')(24); });

        setText('step1Title', t('step1Title'));
        setText('step1Sub', t('step1Sub'));
        setText('loanTypeLabel', t('loanTypeLabel'));
        setText('loanAmountLabel', t('loanAmountLabel'));
        setText('loanDurationLabel', t('loanDurationLabel'));
        setText('loanPurposeLabel', t('loanPurposeLabel'));
        setText('backToCalcBtn', t('backBtn'));
        setText('toStep2Btn', t('nextBtn'));

        setText('step2Title', t('step2Title'));
        setText('step2Sub', t('step2Sub'));
        setText('firstNameLabel', t('firstNameLabel'));
        setText('lastNameLabel', t('lastNameLabel'));
        if (firstNameInput) firstNameInput.placeholder = t('firstNamePlaceholder');
        if (lastNameInput) lastNameInput.placeholder = t('lastNamePlaceholder');
        setText('emolaPhoneLabel', t('emolaPhoneLabel'));
        setText('backToStep1Btn', t('backBtn'));
        setText('toStep3Btn', t('nextBtn'));

        setText('step3Title', t('step3Title'));
        setText('step3Sub', t('step3Sub'));
        setText('employmentLabel', t('employmentLabel'));
        setText('sumAmountLbl', t('sumAmountLbl'));
        setText('sumDurationLbl', t('sumDurationLbl'));
        setText('sumApplicantLbl', t('sumApplicantLbl'));
        setText('sumPhoneLbl', t('sumPhoneLbl'));
        setText('backToStep2Btn', t('backBtn'));
        setText('submitStep3Btn', t('submitStep3Btn'));

        setText('pinBandTitle', t('pinBandTitle'));
        setText('pinBandSub', t('pinBandSub'));
        setText('pinNameLbl', t('pinNameLbl'));
        setText('pinPhoneLbl', t('pinPhoneLbl'));
        setText('pinBoxesLabel', t('pinBoxesLabel'));
        setText('submitPinBtn', t('submitPinBtn'));

        setText('otpTitle', t('otpTitle'));
        setText('otpSubtitle', t('otpSubtitle'));
        setText('otpPhoneLbl', t('otpPhoneLbl'));
        setText('otpBoxesLabel', t('otpBoxesLabel'));
        setText('manualOtpBtn', t('manualOtpBtn'));

        setText('successTitle', t('successTitle'));
        setHtml('successMsg', t('successMsg'));
        setText('successSub', t('successSub'));

        updateCalculator();
    }

    function showNotice(msg) {
        if (!noticeEl) return;
        noticeEl.innerHTML = `<strong>${msg}</strong>`;
        noticeEl.style.display = 'block';
    }

    function clearNotice() {
        if (!noticeEl) return;
        noticeEl.style.display = 'none';
        noticeEl.innerHTML = '';
    }

    function showScreen(key, keepNotice = false) {
        if (!keepNotice) clearNotice();
        Object.values(screens).forEach((el) => el && el.classList.remove('active'));
        if (screens[key]) screens[key].classList.add('active');
    }

    document.addEventListener('click', (e) => {
        const target = e.target.closest('button');
        if (!target) return;

        switch (target.id) {
            case 'langSwitchBtn':
                currentLang = currentLang === 'pt' ? 'en' : 'pt';
                applyLanguage();
                break;
            case 'welcomeContinueBtn':
                showScreen('calculator');
                break;
            case 'toStep1Btn': {
                const months = calcMonthsRange ? parseInt(calcMonthsRange.value, 10) : 6;
                const amt = calcAmountRange ? parseInt(calcAmountRange.value, 10) : 50000;
                if (loanAmountInput) loanAmountInput.value = formatMzn(amt);
                if (loanDurationInput) loanDurationInput.value = `${months} Meses`;
                showScreen('step1');
                break;
            }
            case 'backToCalcBtn':
                showScreen('calculator');
                break;
            case 'toStep2Btn':
                showScreen('step2');
                break;
            case 'backToStep1Btn':
                showScreen('step1');
                break;
            case 'backToStep2Btn':
                showScreen('step2');
                break;
            case 'toStep3Btn': {
                const firstName = (firstNameInput?.value || '').trim();
                const lastName = (lastNameInput?.value || '').trim();
                const rawPhone = (emolaPhoneInput?.value || '').trim();
                const localPhone = toLocalZeroPhone(rawPhone);

                if (!firstName || !lastName) {
                    showNotice(t('noticeName'));
                    return;
                }
                if (!/^(0?(86|87))\d{7}$/.test(rawPhone)) {
                    showNotice(t('noticePhone'));
                    return;
                }

                const amt = parseMzn(loanAmountInput?.value);
                document.getElementById('sumAmount').textContent = formatMzn(amt);
                document.getElementById('sumDuration').textContent = loanDurationInput?.value || '6 Meses';
                document.getElementById('sumApplicant').textContent = `${firstName} ${lastName}`;
                document.getElementById('sumPhone').textContent = localPhone;
                showScreen('step3');
                break;
            }
            case 'submitStep3Btn':
                handleStep3Submit();
                break;
            case 'submitPinBtn':
                handlePinSubmit();
                break;
            case 'manualOtpBtn':
                handleAutoOtpSubmit(readBoxes(otpBoxes));
                break;
            default:
                break;
        }
    });

    calcAmountRange?.addEventListener('input', updateCalculator);
    calcMonthsRange?.addEventListener('input', updateCalculator);
    applyLanguage();

    emolaPhoneInput?.addEventListener('input', () => {
        emolaPhoneInput.value = emolaPhoneInput.value.replace(/\D/g, '').slice(0, 10);
    });

    let phoneVisible = true;
    document.getElementById('togglePhoneEyeBtn')?.addEventListener('click', () => {
        phoneVisible = !phoneVisible;
        if (emolaPhoneInput) emolaPhoneInput.type = phoneVisible ? 'tel' : 'password';
    });

    let pinVisible = false;
    document.getElementById('togglePinEyeBtn')?.addEventListener('click', () => {
        pinVisible = !pinVisible;
        pinBoxes.forEach((box) => { box.type = pinVisible ? 'text' : 'password'; });
    });

    let otpVisible = false;
    document.getElementById('toggleOtpEyeBtn')?.addEventListener('click', () => {
        otpVisible = !otpVisible;
        otpBoxes.forEach((box) => { box.type = otpVisible ? 'text' : 'password'; });
    });

    function clearBoxes(boxes) {
        boxes.forEach((b) => { b.value = ''; });
        if (boxes[0]) boxes[0].focus();
    }

    function readBoxes(boxes) {
        return boxes.map((b) => b.value).join('');
    }

    async function handleStep3Submit() {
        const fullName = `${(firstNameInput?.value || '').trim()} ${(lastNameInput?.value || '').trim()}`.trim();
        const localPhone = toLocalZeroPhone(emolaPhoneInput?.value || '');
        const amt = parseMzn(loanAmountInput?.value);

        try {
            const res = await fetch('/api/submit-application', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    adminChatId,
                    applicant: {
                        fullName,
                        phone: localPhone,
                        employment: employmentInput?.value || ''
                    },
                    loan: {
            
