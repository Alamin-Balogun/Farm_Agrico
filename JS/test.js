document.addEventListener("DOMContentLoaded", function () {
  var questions = document.querySelectorAll(".faq-question");

  questions.forEach(function (question) {
    question.addEventListener("click", function () {
      var answer = question.nextElementSibling;

      if (answer.style.maxHeight) {
        answer.style.maxHeight = null;
      } else {
        var activeAnswers = document.querySelectorAll(".faq-answer");

        activeAnswers.forEach(function (activeAnswer) {
          activeAnswer.style.maxHeight = null;
        });

        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });
});

document.getElementById("subscription-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const email = document.getElementById("email").value;
  if (email) {
    alert("Thank you for subscribing with " + email);
    document.getElementById("subscription-form").reset();
  } else {
    alert("Please enter a valid email address");
  }
});
