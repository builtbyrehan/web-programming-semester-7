
  // 1. One element
  document.body.style.backgroundColor = "#f4f6f8";

  // 2. First match of a selector
  const title = document.querySelector("h1");
  title.style.color = "navy";
  title.style.textAlign = "center";

  // 3. All matches need a loop
  document.querySelectorAll(".gallery img").forEach(function (img) {
    img.style.width = "200px";
    img.style.height = "150px";
    img.style.margin = "10px";

    // 4. Hover effect using events
    img.addEventListener("mouseover", function () {
      img.style.transform = "scale(1.1)";
    });
    img.addEventListener("mouseout", function () {
      img.style.transform = "scale(1)";
    });
  });





const card = document.getElementById("card");
card.style.color = "blue";
card.style.backgroundColor = "red";
card.style.textAlign = "center";


document.querySelectorAll("div img").forEach(function(img) {
    img.style.width="120px";
    img.style.height="100px";
});