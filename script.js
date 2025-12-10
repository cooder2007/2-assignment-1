
function getRandomColor() {
      const letters = "0123456789ABCDEF";
      let color = "#";
      for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
      }
      return color;
    }

    document.getElementById("colorBtn").addEventListener("click", function() 
    {
      document.body.style.backgroundColor = getRandomColor();
    });

const img = document.getElementById("myImage");

    img.addEventListener("dblclick", function() {
      if (img.src.includes("image1.png")) {
        img.src = "image2.png";
      } else {
        img.src = "image1.png";
      }
    });