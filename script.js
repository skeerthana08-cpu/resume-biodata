/* =========================================================
   Keerthana S - Personal Portfolio, Resume & Bio-data
   External Script: js/script.js
   1. Plain JavaScript (footer year, validation, print)
   2. jQuery interactions (menu toggle, accordions, copy email, form draft)
   ========================================================= */

/* ---------------------------------------------------------
   PART 1: PLAIN JAVASCRIPT
   --------------------------------------------------------- */

// Keeps the footer copyright year current
function updateFooterYear() {
    var yearEl = document.getElementById("current-year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

// Validates contact form fields and displays inline error text
function validateContactForm() {
    var nameInput = document.getElementById("sender-name");
    var emailInput = document.getElementById("sender-email");
    var messageInput = document.getElementById("sender-message");

    var nameError = document.getElementById("name-error");
    var emailError = document.getElementById("email-error");
    var messageError = document.getElementById("message-error");

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";

    var isValid = true;
    var nameValue = nameInput.value.trim();
    var emailValue = emailInput.value.trim();
    var messageValue = messageInput.value.trim();
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nameValue.length < 2) {
        nameError.textContent = "Please enter your full name (at least 2 characters).";
        isValid = false;
    }

    if (!emailPattern.test(emailValue)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    if (messageValue.length < 10) {
        messageError.textContent = "Please enter a message (at least 10 characters).";
        isValid = false;
    }

    return isValid;
}

// Connects Print buttons on Resume and Bio-data pages
function setupPrintButton() {
    var printBtn = document.getElementById("print-page-btn");
    if (printBtn) {
        printBtn.addEventListener("click", function () {
            window.focus();
            window.print();
        });
    }
}

document.addEventListener("DOMContentLoaded", function () {
    updateFooterYear();
    setupPrintButton();
});

/* ---------------------------------------------------------
   PART 2: jQUERY INTERACTIONS
   --------------------------------------------------------- */

if (typeof jQuery !== "undefined") {
    $(document).ready(function () {

        // 1. Mobile navigation toggle across all pages
        $("#menu-toggle").on("click", function () {
            var $nav = $("#main-nav");
            var isExpanded = $(this).attr("aria-expanded") === "true";

            $nav.slideToggle(200, function () {
                if ($nav.is(":visible")) {
                    $nav.addClass("open").css("display", "");
                } else {
                    $nav.removeClass("open").css("display", "");
                }
            });

            $(this).attr("aria-expanded", String(!isExpanded));
        });

        // 2. Ensure active navigation link matches the current page
        var currentPage = window.location.pathname.split("/").pop();
        if (currentPage === "") {
            currentPage = "index.html";
        }
        $(".nav-links a").each(function () {
            if ($(this).attr("href") === currentPage) {
                $(".nav-links a").removeClass("active");
                $(this).addClass("active");
            }
        });

        // 3. Home page: toggle Career Focus note
        $("#toggle-focus-btn").on("click", function () {
            var $btn = $(this);
            $("#focus-note").slideToggle(200, function () {
                if ($(this).is(":visible")) {
                    $btn.text("Hide Career Focus");
                } else {
                    $btn.text("Show Career Focus");
                }
            });
        });

        // 4. Resume page: toggle project details panel
        $(".project-toggle-btn").on("click", function () {
            var $btn = $(this);
            var $extra = $btn.next(".project-extra");

            $extra.slideToggle(200, function () {
                if ($extra.is(":visible")) {
                    $btn.text("Hide Details");
                } else {
                    $btn.text("Show Details");
                }
            });
        });

        // 5. Bio-data page: toggle Institution & Technical Details table
        $("#toggle-details-btn").on("click", function () {
            var $btn = $(this);
            $("#additional-details-section").slideToggle(200, function () {
                if ($(this).is(":visible")) {
                    $btn.text("Hide Additional Details");
                } else {
                    $btn.text("Show Additional Details");
                }
            });
        });

        // 6. Contact page: toggle availability note
        $("#show-contact-note-btn").on("click", function () {
            var $btn = $(this);
            $("#contact-note-box").slideToggle(220, function () {
                if ($(this).is(":visible")) {
                    $btn.text("Hide Availability Note");
                } else {
                    $btn.text("Show Availability Note");
                }
            });
        });

        // 7. Contact page: copy email address with status feedback
        $("#copy-email-btn").on("click", function () {
            var emailText = $("#email-address").text().trim();
            var $status = $("#copy-status");

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(emailText).then(function () {
                    $status.stop(true, true).text("Email copied!").fadeIn(150).delay(2000).fadeOut(300);
                }).catch(function () {
                    $status.stop(true, true).text("Please copy manually.").fadeIn(150).delay(2500).fadeOut(300);
                });
            } else {
                var tempInput = document.createElement("textarea");
                tempInput.value = emailText;
                document.body.appendChild(tempInput);
                tempInput.select();
                try {
                    document.execCommand("copy");
                    $status.stop(true, true).text("Email copied!").fadeIn(150).delay(2000).fadeOut(300);
                } catch (err) {
                    $status.stop(true, true).text("Please copy manually.").fadeIn(150).delay(2500).fadeOut(300);
                }
                document.body.removeChild(tempInput);
            }
        });

        // 8. Contact page: validate inputs and prepare Gmail Compose + mailto fallback (no fake delivery)
        $("#contact-form").on("submit", function (event) {
            event.preventDefault();

            var $notice = $("#form-result-notice");
            $notice.hide().empty();

            if (validateContactForm()) {
                var targetEmail = $("#email-address").text().trim();
                var senderName = $("#sender-name").val().trim();
                var senderEmail = $("#sender-email").val().trim();
                var subjectText = $("#sender-subject").val().trim() || "Portfolio Inquiry from " + senderName;
                var messageText = $("#sender-message").val().trim();

                var emailBody =
                    "Name: " + senderName + "\n" +
                    "Email: " + senderEmail + "\n\n" +
                    messageText;

                // Gmail Compose URL (opens in a new tab with pre-filled fields)
                var gmailHref =
                    "https://mail.google.com/mail/?view=cm&fs=1" +
                    "&to=" + encodeURIComponent(targetEmail) +
                    "&su=" + encodeURIComponent(subjectText) +
                    "&body=" + encodeURIComponent(emailBody);

                // Standard mailto fallback if Gmail cannot be opened
                var mailtoHref =
                    "mailto:" + targetEmail +
                    "?subject=" + encodeURIComponent(subjectText) +
                    "&body=" + encodeURIComponent(emailBody);

                var $actions = $("<div>", { "class": "btn-row" })
                    .append(
                        $("<a>", {
                            href: gmailHref,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            id: "open-gmail-btn",
                            "class": "btn btn-primary btn-small",
                            text: "Open in Email App"
                        })
                    )
                    .append(
                        $("<a>", {
                            href: mailtoHref,
                            id: "mailto-fallback-link",
                            "class": "btn btn-outline btn-small",
                            text: "Use Default Mail App (mailto)"
                        })
                    );

                $notice
                    .append(
                        $("<p>").append(
                            $("<strong>").text("Validation complete. "),
                            document.createTextNode(
                                "Your email has NOT been sent yet. Click below to open a pre-filled draft in Gmail (new tab), review it, and click Send. If Gmail does not open, use the mailto fallback button or email " + targetEmail + " directly."
                            )
                        )
                    )
                    .append($actions)
                    .fadeIn(220);
            }
        });

        // Clear inline errors and draft notice when resetting the form
        $("#reset-form-btn").on("click", function () {
            $(".error-text").text("");
            $("#form-result-notice").fadeOut(150).empty();
        });
    });
}
