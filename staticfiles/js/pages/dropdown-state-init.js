function updateSecondDropdown() {
            const frequency = document.getElementById('frequency').value;
            const secondDropdown = document.getElementById('second_dropdown');
            const thirdDropdown = document.getElementById('third_dropdown');
            const thirdDropdownLabel = document.querySelector('label[for="third_dropdown"]'); // Select the label for "Año"

            // Clear existing options
            secondDropdown.innerHTML = '';
            thirdDropdown.innerHTML = '';

            let options = [];
            let options2 = [];

            // Logic for second dropdown options
            if (frequency === 'Yearly' || frequency === 'Fiscal') {
                options = Array.from({ length: 16 }, (_, i) => ({ value: 2009 + i, text: 2009 + i }));

                // Hide third dropdown and label
                thirdDropdown.style.display = 'none';
                thirdDropdownLabel.style.display = 'none';
            } else if (frequency === 'Monthly' || frequency === 'Quarterly') {
                // Show third dropdown and label
                thirdDropdown.style.display = 'inline';
                thirdDropdownLabel.style.display = 'inline';

                if (frequency === 'Monthly') {
                    options = [
                        { value: 1, text: 'January' },
                        { value: 2, text: 'February' },
                        { value: 3, text: 'March' },
                        { value: 4, text: 'April' },
                        { value: 5, text: 'May' },
                        { value: 6, text: 'June' },
                        { value: 7, text: 'July' },
                        { value: 8, text: 'August' },
                        { value: 9, text: 'September' },
                        { value: 10, text: 'October' },
                        { value: 11, text: 'November' },
                        { value: 12, text: 'December' }
                    ];
                } else {
                    options = [
                        { value: 1, text: 'Qtr 1' },
                        { value: 2, text: 'Qtr 2' },
                        { value: 3, text: 'Qtr 3' },
                        { value: 4, text: 'Qtr 4' }
                    ];
                }

                options2 = Array.from({ length: 16 }, (_, i) => ({ value: 2009 + i, text: 2009 + i }));
            }

            // Populate second dropdown
            const selectedSecondDropdown = document.currentScript.dataset.selectedSecondDropdown; 

            options.forEach(option => {
                const opt = document.createElement('option');
                opt.value = option.value;
                opt.text = option.text;
                if (String(option.value) === selectedSecondDropdown) {
                    opt.selected = true;
                }
                secondDropdown.appendChild(opt);
            });

            const selectedThirdDropdown = document.currentScript.dataset.selectedThirdDropdown; 

            // Populate third dropdown if 'Monthly' or 'Quarterly'
            if (frequency === 'Monthly' || frequency === 'Quarterly') {
                options2.forEach(option => {
                    const opt = document.createElement('option');
                    opt.value = option.value;
                    opt.text = option.text;
                    if (String(option.value) === selectedThirdDropdown) {
                        opt.selected = true;
                    }
                    thirdDropdown.appendChild(opt);
                });
            }
        }

        document.addEventListener('DOMContentLoaded', () => {
            updateSecondDropdown();  // Initialize dropdowns on page load
        });

        document.getElementById('frequency').addEventListener('change', updateSecondDropdown);
