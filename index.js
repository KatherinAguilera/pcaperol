
        const wizard = document.getElementById('wizard');
        const sections = document.querySelectorAll('.wizard-section');
        const totalSteps = sections.length;
        let currentStep = 0;

        const phoneInput = document.getElementById('mobilephone-1761678862554');
        const phoneFieldBlock = phoneInput.closest('.textFormFieldBlock');

        const zipInput = document.getElementById('address1_postalcode-1761678887826');
        const zipFieldBlock = zipInput.closest('.textFormFieldBlock');

        const birthdateInput = document.getElementById('birthdate-1761678879022');
        const birthdateFieldBlock = birthdateInput.closest('.dateTimeFormFieldBlock');

        const emailInput = document.getElementById('emailaddress1-1761678872138');
        const emailFieldBlock = emailInput.closest('.textFormFieldBlock');

        for (let i = 0; i < totalSteps; i++) {
            const step = document.createElement('div');
            step.classList.add('wizard-step');
            if (i === currentStep) step.classList.add('active');
            wizard.appendChild(step);
        }

        function validateCheckboxSection(sectionId) {
            const checkboxes = document.querySelectorAll(`#${sectionId} input[type="checkbox"]`);
            let atLeastOneChecked = false;

            checkboxes.forEach(checkbox => {
                if (checkbox.checked) {
                    atLeastOneChecked = true;
                }
            });

            return atLeastOneChecked;
        }

        const section2Checkboxes = document.querySelectorAll('#section2 input[type="checkbox"]');
        section2Checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                const btnNext = document.querySelector('#section2 .btn_next');
                btnNext.disabled = !validateCheckboxSection('section2');
            });
        });

        const section4Checkboxes = document.querySelectorAll('#section4 input[type="checkbox"]');
        section4Checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                const btnNext = document.querySelector('#section4 .btn_next');
                btnNext.disabled = !validateCheckboxSection('section4');
            });
        });

        const section5Checkboxes = document.querySelectorAll('#section5 input[type="checkbox"]');
        section5Checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                const btnNext = document.querySelector('#section5 .btn_next');
                btnNext.disabled = !validateCheckboxSection('section5');
            });
        });

        const section6Checkboxes = document.querySelectorAll('#section6 input[type="checkbox"]');
        section6Checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                const btnNext = document.querySelector('#section6 .btn_next');
                btnNext.disabled = !validateCheckboxSection('section6');
            });
        });

        document.querySelector('#section2 .btn_next').disabled = true;
        document.querySelector('#section4 .btn_next').disabled = true;
        document.querySelector('#section5 .btn_next').disabled = true;
        document.querySelector('#section6 .btn_next').disabled = true;

        var isCheckboxChecked = function(fieldName) {
            let fld = document.getElementsByName(fieldName);
            let total = fld.length;
            for (let i = 0; i < total; i++) {
                if (fld[i].checked) {
                    return true;
                }
            }

            return false;
        };

        var isHowOftenComplete = function () {
            let fldRange = document.getElementById("rngdemo");
            let fld = document.getElementsByName('cam_aqhowoftendoyouenjoythebrand')[0];
            if (!fld.value) {
                return false;
            }

            let rangeIds = {
                "Never": 0,
                "Yearly": 1,
                "Monthly": 2,
                "Weekly": 3
            };

            let selectedValue = rangeIds[fld.value];
            if (selectedValue === undefined) {
                return false;
            }

            fldRange.value = selectedValue;
            return true;
        };

        var isSectionComplete = function(sectionId) {
            // 2 - cam_interestedaboutthebrand
            // 3 - cam_aqhowoftendoyouenjoythebrand  / hidden
            // 4 - cam_wheredoyouprefertoenjoyourbrand
            // 5 - cam_forwhatoccasiondoyouchoosethebrand
            // 6 - cam_wheredoyoupurchasethebrand

            let sectionComplete = false;
            if (sectionId == 2) {
                sectionComplete = isCheckboxChecked('cam_interestedaboutthebrand');
                document.querySelector('#section2 .btn_next').disabled = !sectionComplete;
            }

            if (sectionId == 3) {
                sectionComplete = isHowOftenComplete();
                document.querySelector('#section2 .btn_next').disabled = !sectionComplete;
            }

            if (sectionId == 4) {
                sectionComplete = isCheckboxChecked('cam_wheredoyouprefertoenjoyourbrand');
                document.querySelector('#section4 .btn_next').disabled = !sectionComplete;
            }

            if (sectionId == 5) {
                sectionComplete = isCheckboxChecked('cam_forwhatoccasiondoyouchoosethebrand');
                document.querySelector('#section5 .btn_next').disabled = !sectionComplete;
            }

            if (sectionId == 6) {
                sectionComplete = isCheckboxChecked('cam_wheredoyoupurchasethebrand');
                document.querySelector('#section6 .btn_next').disabled = !sectionComplete;
            }

            return sectionComplete;
        };

        function validatePhoneField() {
            const phoneValue = phoneInput.value.trim();

            if (!phoneValue) {
                phoneFieldBlock.classList.remove('error');
                return true;
            }

            if (!phoneValue.startsWith('+')) {
                phoneFieldBlock.classList.add('error');
                phoneFieldBlock.querySelector('.error-message').textContent = 'Oops! Phone number must start with +';
                return false;
            }
            const afterPlus = phoneValue.substring(1);

            if (/[^0-9\s\(\)\-]/.test(afterPlus)) {
                phoneFieldBlock.classList.add('error');
                phoneFieldBlock.querySelector('.error-message').textContent = 'Oops! Invalid phone number, please fix it';
                return false;
            }

            const digits = phoneValue.substring(1).replace(/\D/g, '');

            if (digits.length < 10 || digits.length > 13) {
                phoneFieldBlock.classList.add('error');
                phoneFieldBlock.querySelector('.error-message').textContent = 'Oops! Enter + followed by 10-13 digits';
                return false;
            }

            phoneFieldBlock.classList.remove('error');
            return true;
        }

        function validateEmailField() {
            const isValid = emailInput.checkValidity();

            if (emailInput.value.trim() && !isValid) {
                emailFieldBlock.classList.add('error');
                emailFieldBlock.querySelector('.error-message').textContent = 'Oops! Invalid email address, please fix it.';
                return false;
            } else {
                emailFieldBlock.classList.remove('error');
                return true;
            }
        }

        function validateZipCodeField() {
            const isValid = /^\d+$/.test(zipInput.value.trim());

            if (zipInput.value.trim() && !isValid) {
                zipFieldBlock.classList.add('error');
                zipFieldBlock.querySelector('.error-message').textContent = 'Oops! Invalid ZIP code, please check.';
                return false;
            } else {
                zipFieldBlock.classList.remove('error');
                return true;
            }
        }

        function validateBirthdateField() {
            if (!birthdateInput.value.trim()) return true;

            const birthDate = new Date(birthdateInput.value);
            const today = new Date();

            // Calcular edad
            let age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();

            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }

            if (age < 18 || age > 100) {
                birthdateFieldBlock.classList.add('error');
                birthdateFieldBlock.querySelector('.error-message').textContent = 'Oops! Invalid date, please fix it.';
                return false;
            } else {
                birthdateFieldBlock.classList.remove('error');
                return true;
            }
        }

        phoneInput.addEventListener('input', validatePhoneField);
        emailInput.addEventListener('input', validateEmailField);
        zipInput.addEventListener('input', validateZipCodeField);
        birthdateInput.addEventListener('input', validateBirthdateField);

        function updateWizard() {
            const steps = document.querySelectorAll('.wizard-step');

            steps.forEach((step, index) => {
                step.classList.toggle('active', index === currentStep);
                step.classList.toggle('completed', index < currentStep);
            });

            sections.forEach((section, index) => {
                section.classList.toggle('active', index === currentStep);
            });

            isSectionComplete(currentStep + 1);
            sections[currentStep].scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        function validateCurrentStep() {
            switch(currentStep) {
                case 0:
                    let isValid = true;
                    const requiredInputs = sections[currentStep].querySelectorAll('input[required]');

                    requiredInputs.forEach(input => {
                        const formFieldBlock = input.closest('.textFormFieldBlock, .dateTimeFormFieldBlock');

                        if (!input.value.trim()) {
                            formFieldBlock.classList.add('error');
                            isValid = false;
                        } else {
                            formFieldBlock.classList.remove('error');
                        }
                    });

                    if (phoneInput.value.trim()) {
                        isValid = isValid && validatePhoneField();
                    }

                    if (emailInput.value.trim()) {
                        isValid = isValid && validateEmailField();
                    }

                    if (zipInput.value.trim()) {
                        isValid = isValid && validateZipCodeField();
                    }

                    if (birthdateInput.value.trim()) {
                        isValid = isValid && validateBirthdateField();
                    }

                    if (!isValid) {
                        const firstError = sections[currentStep].querySelector('.error');
                        if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                    return isValid;

                case 1:
                    return validateCheckboxSection('section2');

                case 2:
                    return true;

                case 3:
                    return validateCheckboxSection('section4');

                case 4:
                    return validateCheckboxSection('section5');

                case 5:
                    return validateCheckboxSection('section6');

                default:
                    return true;
            }
        }

        window.nextStep = function(e) {
            if (e) e.preventDefault();

            if (!validateCurrentStep()) return false;

            if (currentStep < totalSteps - 1) {
                currentStep++;
                updateWizard();

                // const btnNext = document.querySelector('#section' + (currentStep+1) + ' .btn_next');
                // btnNext.disabled = false;
            } else {
                document.querySelector('form').submit();
            }

            return false;
        };

        window.prevStep = function(e) {
            if (e) e.preventDefault();

            if (currentStep > 0) {
                currentStep--;
                updateWizard();
            }
            return false;
        };

        const requiredInputs = document.querySelectorAll('#section1 input[required]');
        requiredInputs.forEach(input => {
            input.addEventListener('input', function() {
                const formFieldBlock = this.closest('.textFormFieldBlock, .dateTimeFormFieldBlock');
                if (this.value.trim()) {
                    formFieldBlock.classList.remove('error');
                } else {
                    formFieldBlock.classList.add('error');
                }
            });
        });

        const rangeInput = document.getElementById('rngdemo');
        const hiddenInput = document.getElementById('ec98577b-d8f2-45c4-8f41-aa7d9ffe8a6d');
        const optionLabels = document.querySelectorAll('.option');
        var pcAperolValueMap = {
            "0": "", // Never
            "1": "", // Yearly
            "2": "", // Monthly
            "3": "", // Weekly
        };
        var pcAperolValueMapStatic = {
            "0": "Never",
            "1": "Yearly",  // <1/MO
            "2": "Monthly",  // 2+/WK
            "3": "Weekly",  // 1/WK
        };

        function updateRangeSelection() {
            const value = rangeInput.value;
            hiddenInput.value = pcAperolValueMapStatic[value];
            hiddenInput.setAttribute('data-value', pcAperolValueMap[value]);

            optionLabels.forEach((label, index) => {
                label.classList.toggle('active', index == value);
            });
        }

        var getOftenBrandValues = function () {
            // PROD
            const fldApiUrl = 'https://public-usa.mkt.dynamics.com/api/v1.0/orgs/50eb7618-5ab6-4039-b52c-e78a3c9a40b4/landingpageforms/forms/162b0ff3-32b4-f011-bbd3-7c1e525c492d/lookup/ec98577b-d8f2-45c4-8f41-aa7d9ffe8a6d';
            const payload = {"searchText": "", "page":1, "pagingInfos":null};
            fetch(fldApiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Sec-Fetch-Dest': 'empty',
                    'Sec-Fetch-Mode': 'cors',
                    'Sec-Fetch-Site': 'cross-site',
                    'Origin': 'https://assets-usa.mkt.dynamics.com',
                    'Cache-Control': 'no-cache'
                },
                body: JSON.stringify(payload)
                })
            .then(data => {
                if (!data.ok) {
                    throw new Error(`HTTP error, status: ${data.status}`);
                }
                return data.json();
            })
            .then(data => {
                console.log('Query successful! Data:', data);

                if (data && data.items && data.items.length > 0 && data.items[0].items) {
                    const brandValues = data.items[0].items;
                    const fildName = data.items[0].entityName;
                    brandValues.forEach(item => {
                        if (item.value == "Never") {
                            pcAperolValueMap["0"] = fildName + "," + item.entityId;
                        } else if (item.value == "Yearly") {
                            pcAperolValueMap["1"] = fildName + "," + item.entityId;
                        } else if (item.value == "Monthly") {
                            pcAperolValueMap["2"] = fildName + "," + item.entityId;
                        } else if (item.value == "Weekly") {
                            pcAperolValueMap["3"] = fildName + "," + item.entityId;
                        } else if (item.value == "Infrequently") {
                            pcAperolValueMap["1"] = fildName + "," + item.entityId;
                        }

                    });
                }
            })
            .catch(error => {
                console.error('Error during fetch operation:', error);
            });
        }

        rangeInput.addEventListener('input', updateRangeSelection);
        //updateRangeSelection();
        updateWizard();
        getOftenBrandValues();
        console.log("Aperol Preference Center Pv32 - Init");