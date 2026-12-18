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
            if (frequency === 'Yearly') {
                options = Array.from({ length: 16 }, (_, i) => ({ value: 2024 - i, text: 2024 - i }));

                // Hide third dropdown and label
                thirdDropdown.style.visibility = 'hidden';
                thirdDropdownLabel.style.visibility = 'hidden';
            } else if (frequency === 'Monthly' || frequency === 'Quarterly') {
                // Show third dropdown and label
                thirdDropdown.style.visibility = 'visible';
                thirdDropdownLabel.style.visibility = 'visible';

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

                options2 = Array.from({ length: 16 }, (_, i) => ({ value: 2024 - i, text: 2024 - i }));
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

        function updateSecondDropdown2() {
            const frequency2 = document.getElementById('frequency_2').value;
            const secondDropdown2 = document.getElementById('second_dropdown_2');
            const thirdDropdown2 = document.getElementById('third_dropdown_2');
            const thirdDropdownLabel2 = document.querySelector('label[for="third_dropdown_2"]'); // Label for the third dropdown

            // Clear existing options
            secondDropdown2.innerHTML = '';
            thirdDropdown2.innerHTML = '';

            let options = [];
            let options2 = [];

            if (frequency2 === 'Yearly') {
                options = Array.from({ length: 16 }, (_, i) => ({ value: 2024 - i, text: 2024 - i }));

                // Hide third dropdown and label
                thirdDropdown2.style.visibility = 'hidden';
                thirdDropdownLabel2.style.visibility = 'hidden';
            } else if (frequency2 === 'Monthly' || frequency2 === 'Quarterly') {
                // Show third dropdown and label
                thirdDropdown2.style.visibility = 'visible';
                thirdDropdownLabel2.style.visibility = 'visible';

                if (frequency2 === 'Monthly') {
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

                options2 = Array.from({ length: 16 }, (_, i) => ({ value: 2024 - i, text: 2024 - i }));
            }

            const selectedSecondDropdown_2 = document.currentScript.dataset.selectedSecondDropdown2; 

            options.forEach(option => {
                const opt = document.createElement('option');
                opt.value = option.value;
                opt.text = option.text;
                if (String(option.value) === selectedSecondDropdown_2) {
                    opt.selected = true;
                }
                secondDropdown2.appendChild(opt);
            });

            const selectedThirdDropdown_2 = document.currentScript.dataset.selectedThirdDropdown2;

            // Populate third dropdown if 'Monthly' or 'Quarterly'
            if (frequency2 === 'Monthly' || frequency2 === 'Quarterly') {
                options2.forEach(option => {
                    const opt = document.createElement('option');
                    opt.value = option.value;
                    opt.text = option.text;
                    if (String(option.value) === selectedThirdDropdown_2) {
                        opt.selected = true;
                    }
                    thirdDropdown2.appendChild(opt);
                });
            }
        }

        document.addEventListener('DOMContentLoaded', () => {
            updateSecondDropdown2();  // Initialize dropdowns for graph_2 on page load
        });

        document.getElementById('frequency').addEventListener('change', updateSecondDropdown);
        document.getElementById('frequency_2').addEventListener('change', updateSecondDropdown2);

        document.getElementById('import-form').addEventListener('submit', () => {
            window.location.hash = 'import-graph-anchor';
        });

        document.getElementById('export-form').addEventListener('submit', () => {
            window.location.hash = 'export-graph-anchor';
        });
