// Question 1
//     document.addEventListener('DOMContentLoaded', function () {
//     const caseSelection = document.getElementById('caseSelection');

//     // Divs for each question set
//     const visitorQuestions = document.getElementById('visitorQuestions');
//     const residentQuestions = document.getElementById('residentQuestions');
//     const layoverQuestions = document.getElementById('layoverQuestions');
//     const movingToPR = document.getElementById('movingToPR');
//     const movingOutPR = document.getElementById('movingOutPR');

//     caseSelection.addEventListener('change', function () {
//         // Hide all question sets initially
//         visitorQuestions.style.display = 'none';
//         residentQuestions.style.display = 'none';
//         layoverQuestions.style.display = 'none';
//         movingToPR.style.display = 'none';
//         movingOutPR.style.display = 'none';

//         // Show the relevant questions based on the selected value
//         if (caseSelection.value === 'visitor') {
//             visitorQuestions.style.display = 'block';
//         } else if (caseSelection.value === 'resident_PR') {
//             residentQuestions.style.display = 'block';
//         } else if (caseSelection.value === 'moving_to_pr') {
//             movingToPR.style.display = 'block';
//         } else if (caseSelection.value === 'moving_from_pr') {
//             movingOutPR.style.display = 'block';
//         } else if (caseSelection.value === 'layover') {
//             layoverQuestions.style.display = 'block';
//         }
//     });
// });

// Question 1
    document.addEventListener('DOMContentLoaded', function () {
    const caseSelection = document.getElementById('caseSelection');

    // Divs for each question set
    const visit_other_questions = document.getElementById('visit_other_questions');
    const visited_other_questions = document.getElementById('visited_other_questions');
    const moving_other_questions = document.getElementById('moving_other_questions');
    const layoverQuestions = document.getElementById('layoverQuestions');
    // const moving_to_PR_questions = document.getElementById('moving_to_PR_questions');
    // const return_other_questions = document.getElementById('return_other_questions');
    // const visit_PR_questions = document.getElementById('visit_PR_questions');

    caseSelection.addEventListener('change', function () {
        // Hide all question sets initially
        visit_other_questions.style.display = 'none';
        visited_other_questions.style.display = 'none';
        moving_other_questions.style.display = 'none';
        layoverQuestions.style.display = 'none';

        // Show the relevant questions based on the selected value
        if (caseSelection.value === 'visit_other') {
            visit_other_questions.style.display = 'block';
        } else if (caseSelection.value == 'visited_other') {
            visited_other_questions.style.display = 'block';
        } else if (caseSelection.value == 'moving_other') {
            moving_other_questions.style.display = 'block';
        } else if (caseSelection.value == 'layover') {
            layoverQuestions.style.display = 'block';
        } 
        
    });
});


    document.addEventListener("DOMContentLoaded", () => {
        const caseSelection = document.getElementById("caseSelection");
        const ageInput = document.getElementById("age");
        const confirmAgeBtn = document.getElementById("confirmAgeBtn");
        const submitButton = document.getElementById("submitButton");

        // Check the case selection
        caseSelection.addEventListener("change", () => {
            if (caseSelection.value === "layover") {
                alert("Gracias por su tiempo. El cuestionario ha terminado.");
                submitButton.disabled = true; // Disable submit button
            } else {
                submitButton.disabled = false; // Enable submit button
            }
        });

        // Age validation when Confirm button is clicked
        confirmAgeBtn.addEventListener("click", () => {
            const age = parseInt(ageInput.value, 10);
            if (!isNaN(age) && age < 16) {
                alert("Gracias por su tiempo. El cuestionario ha terminado.");
                submitButton.disabled = true; // Disable submit button
            } else if (isNaN(age) || age <= 0) {
                alert("Por favor, ingrese una edad válida.");
            } else {
                submitButton.disabled = false; // Enable submit button if previously disabled
            }
        });
    });

    // Question 9 -> if 9 == 0, do not show 10, else, show 10


    document.addEventListener("DOMContentLoaded", () => {
        const numberOfCompanionsInput = document.getElementById("number_of_companions");
        const confirmCompanionsContainer = document.getElementById("confirmCompanionsContainer");
        const confirmCompanionsButton = document.getElementById("confirmCompanionsButton");

        numberOfCompanionsInput.addEventListener("input", () => {
            const companions = parseInt(numberOfCompanionsInput.value, 10);
            if (companions >= 20) {
                confirmCompanionsContainer.style.display = "block";
            } else {
                confirmCompanionsContainer.style.display = "none";
            }
        });

        document.addEventListener("DOMContentLoaded", () => {
        const otherRadio = document.getElementById("accommodation_other");
        const otherSpecifyInput = document.getElementById("accommodation_other_specify");

        otherRadio.addEventListener("change", () => {
            if (otherRadio.checked) {
                otherSpecifyInput.disabled = false;
                otherSpecifyInput.focus();
            }
        });

        const allRadios = document.querySelectorAll('input[name="accommodation"]');
        allRadios.forEach(radio => {
            if (radio.id !== "accommodation_other") {
                radio.addEventListener("change", () => {
                    otherSpecifyInput.disabled = true;
                    otherSpecifyInput.value = "";
                });
            }
        });
    });

        confirmCompanionsButton.addEventListener("click", () => {
            alert(`Número de acompañantes confirmado: ${numberOfCompanionsInput.value}`);
        });
    });

    // Question 11
    document.addEventListener("DOMContentLoaded", () => {
    const originUsa = document.getElementById("origin_usa");
    const originOther = document.getElementById("origin_other");
    const usaStatesContainer = document.getElementById("usaStatesContainer");
    const countryDropdownContainer = document.getElementById("countryDropdownContainer");

    // Function to toggle dropdown visibility
    const updateDropdownVisibility = () => {
        if (originUsa.checked) {
            usaStatesContainer.style.display = "block";
            countryDropdownContainer.style.display = "none";
            document.getElementById("countrySelection").value = ""; // Reset country dropdown
        } else if (originOther.checked) {
            countryDropdownContainer.style.display = "block";
            usaStatesContainer.style.display = "none";
            document.getElementById("usaStates").value = ""; // Reset states dropdown
        } else {
            usaStatesContainer.style.display = "none";
            countryDropdownContainer.style.display = "none";
        }
    };

    // Attach event listeners to the radio buttons
    originUsa.addEventListener("change", updateDropdownVisibility);
    originOther.addEventListener("change", updateDropdownVisibility);

    // Ensure the correct state on page load
    updateDropdownVisibility();
});

    // Question 12
    document.addEventListener("DOMContentLoaded", () => {
        const visitPurposeOther = document.getElementById("visit_purpose_other");
        const visitPurposeOtherSpecify = document.getElementById("visit_purpose_other_specify");

        // Enable/disable the "Otro" input field
        visitPurposeOther.addEventListener("change", () => {
            if (visitPurposeOther.checked) {
                visitPurposeOtherSpecify.disabled = false;
                visitPurposeOtherSpecify.focus();
            } else {
                visitPurposeOtherSpecify.disabled = true;
                visitPurposeOtherSpecify.value = ""; // Clear the input field
            }
        });
    });

    // Question 13
    document.addEventListener("DOMContentLoaded", () => {
        const activityOtherCheckbox = document.getElementById("activity_other");
        const activityOtherSpecify = document.getElementById("activity_other_specify");

        activityOtherCheckbox.addEventListener("change", () => {
            if (activityOtherCheckbox.checked) {
                activityOtherSpecify.disabled = false;
                activityOtherSpecify.focus();
            } else {
                activityOtherSpecify.disabled = true;
                activityOtherSpecify.value = ""; // Clear the input field
            }
        });
    });

    //Question 14
    document.addEventListener("DOMContentLoaded", () => {
        const discoveryOtherCheckbox = document.getElementById("discovery_other");
        const discoveryOtherSpecify = document.getElementById("discovery_other_specify");

        discoveryOtherCheckbox.addEventListener("change", () => {
            if (discoveryOtherCheckbox.checked) {
                discoveryOtherSpecify.disabled = false;
                discoveryOtherSpecify.focus();
            } else {
                discoveryOtherSpecify.disabled = true;
                discoveryOtherSpecify.value = ""; // Clear the input field
            }
        });
    });

    // Question 20
    document.addEventListener("DOMContentLoaded", () => {
        const selects = document.querySelectorAll("#categoryPriorityContainer select");
        const selectedValues = new Set();

        selects.forEach(select => {
            select.addEventListener("change", () => {
                const currentValue = select.value;

                // Check for duplicate priorities
                if (selectedValues.has(currentValue)) {
                    alert("Este número ya ha sido seleccionado para otra categoría. Por favor, elija un número diferente.");
                    select.value = ""; // Reset the select
                } else {
                    // Remove the old value if it exists
                    selectedValues.forEach(val => {
                        if (!Array.from(selects).some(sel => sel.value === val)) {
                            selectedValues.delete(val);
                        }
                    });
                    // Add the new value
                    selectedValues.add(currentValue);
                }
            });
        });
    });

    // Question 21
    document.addEventListener("DOMContentLoaded", () => {
        const usaRadio = document.getElementById("destination_usa");
        const otherRadio = document.getElementById("destination_other");
        const usaStatesContainer = document.getElementById("usaStatesContainer");
        const countriesContainer = document.getElementById("countriesContainer");

        // Show or hide dropdowns based on radio selection
        function updateDropdownVisibility() {
            if (usaRadio.checked) {
                usaStatesContainer.style.display = "block";
                countriesContainer.style.display = "none";
            } else if (otherRadio.checked) {
                countriesContainer.style.display = "block";
                usaStatesContainer.style.display = "none";
            } else {
                usaStatesContainer.style.display = "none";
                countriesContainer.style.display = "none";
            }
        }

        // Attach event listeners
        usaRadio.addEventListener("change", updateDropdownVisibility);
        otherRadio.addEventListener("change", updateDropdownVisibility);

        // Initial state check
        updateDropdownVisibility();
    });

    


// Utility function to show the next question
function showQuestion(questionId) {
    const questionElement = document.getElementById(questionId);
    if (questionElement) {
        questionElement.classList.remove("hidden");
    }
}
