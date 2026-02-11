function nextStep(step) {

    var currentStepId = '#step' + (step - 1);
    var isValid = true;
    
    $(currentStepId + " :input").each(function () {
        if ($(this).length > 0 && !$(this).valid()) {
            isValid = false;
        }
    });


    $('.form-step').addClass('d-none');
    $('#step' + step).removeClass('d-none');

    // Update Progress Bar
    let percent = (step / 3) * 100;
    $('#formProgress').css('width', percent + '%').text('Step ' + step + ' of 3');

    window.scrollTo(0, 0);
}

function setSubmitAction() {
    $('#actionType').val('Submit');
}


function toggleSubmitButton() {
    const isChecked = document.getElementById('agreementCheckbox').checked;
    const submitBtn = document.getElementById('saveBtn');

    // Enable/Disable the button based on the checkbox
    submitBtn.disabled = !isChecked;

    // Logic to show/hide the tooltip message
    const tooltip = document.querySelector('.tooltip');
    if (tooltip) {
        tooltip.style.display = isChecked ? 'none' : 'block';
    }
}
