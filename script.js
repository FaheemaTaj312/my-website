
function showMessage() {
    document.getElementById("message").innerHTML =
        "Thank you for visiting my Resume Website!";
}

// jQuery functionality
$(document).ready(function() {

    $("h2").click(function() {
        $(this).css("color", "#2563eb");
    });

});
