document.addEventListener('DOMContentLoaded', () => {
            const frequencyDropdown = document.getElementById('frequency');
            const timeCodeDropdown = document.getElementById('naics_time');
        
            // Initialize dropdowns on page load
            updatetimeCodeDropdown();
        
            // Update HTS Code dropdown when frequency changes
            frequencyDropdown.addEventListener('change', () => {
                updatetimeCodeDropdown();
            });
        });
        
        function updatetimeCodeDropdown() {
            const frequency = document.getElementById('frequency').value;
            const timeCodeDropdown = document.getElementById('naics_time');
        
            // Clear existing options
            timeCodeDropdown.innerHTML = '';
        
            let options = [];
        
            // Logic for HTS Code dropdown options
            if (frequency === 'Yearly') {
                options = Array.from({ length: 16 }, (_, i) => ({ value: 2009 + i, text: 2009 + i }));
            } else if (frequency === 'Quarterly') {
                options = [
                    { value: 'Q1', text: 'Qtr 1' },
                    { value: 'Q2', text: 'Qtr 2' },
                    { value: 'Q3', text: 'Qtr 3' },
                    { value: 'Q4', text: 'Qtr 4' }
                ];
            }
        
            // Populate the HTS Code dropdown
            options.forEach(option => {
                const opt = document.createElement('option');
                opt.value = option.value;
                opt.text = option.text;
                timeCodeDropdown.add(opt);
            });
        }
