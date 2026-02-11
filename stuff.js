let totalSteps = 3;
let currentStep = 1;

const form = $("#multiStepForm");
const nextBtn = $("#nextBtn");

function validateStep(stepNumber) {

    let isValid = true;
    let stepSelector = "#step" + stepNumber;

    $(stepSelector)
        .find("input, select, textarea")
        .each(function () {

            if ($(this).is(":disabled") || $(this).is(":hidden")) {
                return;
            }

            if (!form.validate().element(this)) {
                isValid = false;
            }
        });

    return isValid;
}

function updateNextButtonState() {

    let isValid = validateStep(currentStep);
    nextBtn.prop("disabled", !isValid);
}

function monitorStepInputs(stepNumber) {

    let stepSelector = "#step" + stepNumber;

    $(stepSelector).on("keyup change", "input, select, textarea", function () {
        updateNextButtonState();
    });
}

function goToStep(stepNumber) {

    $(".form-step").addClass("d-none");
    $("#step" + stepNumber).removeClass("d-none");

    currentStep = stepNumber;

    updateProgressBar();
    updateNextButtonState();

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateProgressBar() {

    let percent = (currentStep / totalSteps) * 100;

    $("#formProgress")
        .css("width", percent + "%")
        .text("Step " + currentStep + " of " + totalSteps);
}

function nextStep() {

    if (!validateStep(currentStep)) {
        return;
    }

    if (currentStep < totalSteps) {
        goToStep(currentStep + 1);
    }
}

function previousStep() {

    if (currentStep > 1) {
        goToStep(currentStep - 1);
    }
}

function setSubmitAction() {
    $("#actionType").val("Submit");
}

function toggleSubmitButton() {

    const isChecked = document.getElementById("agreementCheckbox").checked;
    const submitBtn = document.getElementById("saveBtn");

    submitBtn.disabled = !isChecked;

    const tooltip = document.querySelector(".tooltip");
    if (tooltip) {
        tooltip.style.display = isChecked ? "none" : "block";
    }
}

$(document).ready(function () {

    monitorStepInputs(currentStep);
    updateNextButtonState(); // Set initial state
});